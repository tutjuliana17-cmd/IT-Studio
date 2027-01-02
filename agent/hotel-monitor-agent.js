#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile } = require('child_process');

const cfgPath = path.join(__dirname, 'config.local.json');
if (!fs.existsSync(cfgPath)) {
  console.error('[IT Studio Agent] File agent/config.local.json belum ada.');
  console.error('Salin config.example.json menjadi config.local.json lalu isi email, password, dan daftar target.');
  process.exit(1);
}
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));

const isWin = process.platform === 'win32';
const pingCount = Number(cfg.pingCount || 3);
const pingTimeoutMs = Number(cfg.pingTimeoutMs || 1500);
const slowMs = Number(cfg.slowThresholdMs || 120);

function pingTarget(target) {
  return new Promise(resolve => {
    const args = isWin
      ? ['-n', String(pingCount), '-w', String(pingTimeoutMs), target.host]
      : ['-c', String(pingCount), '-W', String(Math.max(1, Math.round(pingTimeoutMs / 1000))), target.host];
    execFile('ping', args, { timeout: pingCount * (pingTimeoutMs + 1500) }, (err, stdout, stderr) => {
      const out = String(stdout || '') + '\n' + String(stderr || '');
      let lossPct = 100;
      let avgMs = null;

      // Windows: "(0% loss)" or "(0% hilang)" | Linux/macOS: "0% packet loss"
      const mLoss = out.match(/(\d+(?:\.\d+)?)%\s*(?:packet\s*)?(?:loss|hilang)/i);
      if (mLoss) lossPct = Number(mLoss[1]);

      // Windows: "Average = 18ms" or "Rata-rata = 18ms"
      const mWinAvg = out.match(/(?:Average|Rata-rata)\s*=\s*(\d+(?:\.\d+)?)\s*ms/i);
      // Linux/macOS: "rtt min/avg/max/mdev = 10.1/14.2/19.3/2.1 ms"
      const mNixAvg = out.match(/=\s*[\d.]+\/([\d.]+)\/[\d.]+\/[\d.]+\s*ms/i);
      if (mWinAvg) avgMs = Math.round(Number(mWinAvg[1]));
      else if (mNixAvg) avgMs = Math.round(Number(mNixAvg[1]));

      // Fallback: grab first reply time
      if (avgMs === null && lossPct < 100) {
        const mSingle = out.match(/time[=<]\s*(\d+(?:\.\d+)?)\s*ms/i);
        if (mSingle) avgMs = Math.round(Number(mSingle[1]));
      }

      let status = 'up';
      if (lossPct >= 100 || (err && lossPct >= 100)) status = 'down';
      else if (lossPct > 0 || (avgMs !== null && avgMs >= slowMs)) status = 'warn';

      resolve({
        name: String(target.name || target.host),
        host: String(target.host),
        type: String(target.type || 'lan'),
        status,
        avgMs,
        lossPct
      });
    });
  });
}

function toFsValue(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') {
    return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  }
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toFsValue) } };
  if (typeof v === 'object') {
    const fields = {};
    for (const [k, val] of Object.entries(v)) fields[k] = toFsValue(val);
    return { mapValue: { fields } };
  }
  return { stringValue: String(v) };
}

async function getIdToken() {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(cfg.apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: cfg.authEmail,
      password: cfg.authPassword,
      returnSecureToken: true
    })
  });
  const data = await res.json();
  if (!res.ok || !data.idToken) {
    throw new Error('Auth gagal: ' + (data.error?.message || res.status));
  }
  return data.idToken;
}

async function writeFirestore(idToken, docPath, payload) {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/${docPath}`;
  const fields = {};
  for (const [k, v] of Object.entries(payload)) fields[k] = toFsValue(v);
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + idToken
    },
    body: JSON.stringify({ fields })
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Firestore PATCH ${docPath} gagal (${res.status}): ${txt}`);
  }
}

async function main() {
  const targets = Array.isArray(cfg.targets) ? cfg.targets : [];
  if (!targets.length) throw new Error('Daftar targets kosong di config.local.json');

  const results = await Promise.all(targets.map(pingTarget));
  const nowIso = new Date().toISOString();
  const internetResults = results.filter(r => r.type === 'internet');
  const pool = internetResults.length ? internetResults : results;
  const upMs = pool.filter(r => r.avgMs !== null).map(r => r.avgMs);
  const internetAvgMs = upMs.length ? Math.round(upMs.reduce((a, b) => a + b, 0) / upMs.length) : null;
  const anyDown = pool.every(r => r.status === 'down');
  const anyWarn = results.some(r => r.status !== 'up');
  const overallStatus = anyDown ? 'down' : (anyWarn ? 'warn' : 'up');
  const agentId = String(cfg.agentId || 'main').replace(/[^a-zA-Z0-9_-]/g, '');

  const summary = {
    agentId,
    label: String(cfg.agentLabel || 'Hotel Monitoring PC'),
    hostname: os.hostname(),
    overallStatus,
    internetAvgMs,
    upCount: results.filter(r => r.status === 'up').length,
    warnCount: results.filter(r => r.status === 'warn').length,
    downCount: results.filter(r => r.status === 'down').length,
    totalCount: results.length,
    targets: results,
    updatedAt: nowIso
  };

  const token = await getIdToken();
  await writeFirestore(token, `network_health/${agentId}`, summary);

  // History point (use YYYYMMDDHHMM key so history stays compact & sortable)
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  const histId = `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}_${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}`;
  await writeFirestore(token, `network_health/${agentId}/history/${histId}`, {
    ts: nowIso,
    overallStatus,
    internetAvgMs,
    upCount: summary.upCount,
    downCount: summary.downCount
  });

  console.log(`[${nowIso}] OK (${overallStatus}) avg=${internetAvgMs ?? '—'}ms up=${summary.upCount}/${summary.totalCount}`);
}

main().catch(err => {
  console.error('[IT Studio Agent] ERROR:', err.message || err);
  process.exit(1);
});
