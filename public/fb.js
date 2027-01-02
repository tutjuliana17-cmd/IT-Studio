import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
export * from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js';
export * from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js';
import { getAuth, onAuthStateChanged, signOut as fbSignOut } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js';
import { getFirestore, doc as fsDoc, getDoc as fsGetDoc, setDoc as fsSetDoc } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js';

export const ADMIN_EMAIL = 'tutjuliana17@gmail.com';
const app = initializeApp(window.FIREBASE_CONFIG);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const isAdminUser = u => !!(u && u.email && u.email.toLowerCase() === ADMIN_EMAIL);

export function applySidebarRole(role) {
  const show = (href, ok) => {
    document.querySelectorAll('.sidebar-nav a[href="' + href + '"]').forEach(el => {
      el.style.display = ok ? 'flex' : 'none';
    });
  };
  const isIt = role === 'admin' || role === 'it';
  show('/dashboard.html', isIt);
  show('/checklist-admin.html', isIt);
  show('/complaints-admin.html', isIt);
  show('/server-room-admin.html', isIt);
  show('/network-admin.html', isIt);
  show('/signage-admin.html', true);
  show('/meeting-admin.html', true);
  show('/users.html', role === 'admin');
}

// Auto logout after 5 minutes of inactivity (admin pages only; never affects tv.html / signage.html / meeting.html)
const IDLE_LIMIT_MS = 5 * 60 * 1000;
const IDLE_KEY = 'itstudio_last_activity';
let idleStarted = false;

export function enableIdleLogout(limitMs = IDLE_LIMIT_MS) {
  if (idleStarted) return;
  idleStarted = true;
  const markActive = () => {
    try { localStorage.setItem(IDLE_KEY, String(Date.now())); } catch (e) {}
  };
  markActive();
  let lastWrite = 0;
  const onActivity = () => {
    const now = Date.now();
    if (now - lastWrite > 1000) { lastWrite = now; markActive(); }
  };
  ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'click'].forEach(ev => {
    window.addEventListener(ev, onActivity, { passive: true });
  });
  setInterval(async () => {
    try {
      const last = Number(localStorage.getItem(IDLE_KEY) || Date.now());
      if (Date.now() - last >= limitMs) {
        localStorage.removeItem(IDLE_KEY);
        await fbSignOut(auth);
        location.replace('/?status=timeout');
      }
    } catch (e) {}
  }, 15000);
}

export const getUserRole = async u => {
  if (isAdminUser(u)) return 'admin';
  const snap = await fsGetDoc(fsDoc(db, 'users', u.uid));
  if (!snap.exists()) return '';
  const r = snap.data().role;
  if (r === 'sales' || r === 'it' || r === 'admin') return r;
  return 'it';
};

export const requireLogin = () => new Promise(done => {
  const unsub = onAuthStateChanged(auth, async u => {
    unsub();
    if (!u) { location.replace('/'); return; }
    if (isAdminUser(u)) {
      try {
        const ref = fsDoc(db, 'users', u.uid);
        const snap = await fsGetDoc(ref);
        if (!snap.exists()) {
          await fsSetDoc(ref, {
            uid: u.uid, email: u.email, role: 'admin', status: 'active',
            createdAt: new Date().toISOString()
          });
        }
      } catch (e) {}
      u.studioRole = 'admin';
      applySidebarRole('admin');
      enableIdleLogout();
      done(u);
      return;
    }
    try {
      const snap = await fsGetDoc(fsDoc(db, 'users', u.uid));
      const status = snap.exists() ? snap.data().status : 'pending';
      if (status !== 'active') {
        await fbSignOut(auth);
        location.replace('/?status=' + encodeURIComponent(status));
        return;
      }
      const rawRole = snap.data().role;
      const role = (rawRole === 'sales' || rawRole === 'it') ? rawRole : 'it';
      u.studioRole = role;
      applySidebarRole(role);
      enableIdleLogout();
      done(u);
    } catch (e) {
      await fbSignOut(auth);
      location.replace('/?status=pending');
    }
  });
});

export const requireRole = async allowedRoles => {
  const u = await requireLogin();
  if (!allowedRoles.includes(u.studioRole)) {
    location.replace(u.studioRole === 'sales' ? '/meeting-admin.html' : '/dashboard.html');
    throw new Error('Unauthorized role');
  }
  return u;
};

export const requireAdmin = async () => requireRole(['admin']);

// Analytics is optional: a blocked or unsupported browser must not break the app
import('https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js')
  .then(async a => { if (await a.isSupported()) a.getAnalytics(app); })
  .catch(() => {});
