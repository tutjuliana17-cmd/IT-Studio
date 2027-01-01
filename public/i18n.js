(() => {
  const STORAGE_KEY = 'itstudio_lang';
  const ID_TO_EN = {
  "IT Studio — Masuk": "IT Studio — Sign In",
  "Masuk": "Sign In",
  "Daftar akun baru": "Create new account",
  "Lupa password?": "Forgot password?",
  "← Kembali ke Login": "← Back to Sign In",
  "Masuk untuk mendapatkan pengalaman terbaik": "Sign in to get the best experience",
  "Daftar untuk akses IT Studio (menunggu persetujuan admin)": "Register for IT Studio access (requires admin approval)",
  "Minimal 6 karakter": "Minimum 6 characters",
  "nama@email.com": "name@email.com",
  "📲 Pasang di HP": "📲 Install App",
  "IT Studio — Server Room Log & Suhu": "IT Studio — Server Room Log & Temperature",
  "Server Room Log & Suhu": "Server Room Log & Temperature",
  "Buku tamu ruang server, pantau suhu/AC/UPS, dan poster QR pintu": "Server room visitor log, temperature/AC/UPS monitoring, and door QR posters",
  "Server Room Utama": "Main Server Room",
  "Scan QR untuk Buku Tamu & Cek Suhu": "Scan QR for Visitor Log & Temperature Check",
  "Batas aman: 16–24°C • Kelembapan maks 65%": "Safe range: 16–24°C • Max humidity 65%",
  "Tamu Masih di Dalam": "Visitors Inside",
  "Status check-in aktif": "Active check-in status",
  "Kunjungan Bulan Ini": "Visits This Month",
  "Suhu Terakhir": "Latest Temperature",
  "Belum ada log": "No logs yet",
  "Alert Bulan Ini": "Alerts This Month",
  "Suhu / kelembapan / AC / UPS": "Temp / humidity / AC / UPS",
  "Buku Tamu": "Visitor Log",
  "Suhu & AC/UPS": "Temp & AC/UPS",
  "Cek Suhu & AC": "Temp & AC Check",
  "Ruang & QR": "Rooms & QR",
  "Tambah Kunjungan Manual": "Add Manual Visit",
  "Ruang": "Room",
  "Nama Pengunjung *": "Visitor Name *",
  "Nama Lengkap *": "Full Name *",
  "Nama lengkap": "Full name",
  "Instansi / Dept": "Company / Dept",
  "No. HP": "Phone",
  "No. HP (Opsional)": "Phone (Optional)",
  "Keperluan": "Purpose",
  "Keperluan *": "Purpose *",
  "Cek kabel / maintenance": "Cable check / maintenance",
  "Contoh: Cek kabel ISP / Maintenance AC / Backup": "e.g. ISP cable check / AC maintenance / Backup",
  "Pendamping IT": "IT Escort",
  "Nama staf IT pendamping": "Escorting IT staff name",
  "Catat Check-In": "Record Check-In",
  "Simpan Check-In": "Save Check-In",
  "Semua Ruang": "All Rooms",
  "Semua Status": "All Status",
  "Di Dalam": "Inside",
  "Sudah Keluar": "Checked Out",
  "Keluar": "Out",
  "Pengunjung": "Visitor",
  "Status": "Status",
  "Aksi": "Action",
  "Hapus": "Delete",
  "Check-Out": "Check Out",
  "Catat Suhu & Kondisi Ruang": "Log Temperature & Room Status",
  "Suhu": "Temp",
  "Suhu (°C) *": "Temperature (°C) *",
  "Kelembapan (%)": "Humidity (%)",
  "Status AC": "AC Status",
  "Status UPS": "UPS Status",
  "Kurang Dingin": "Weak Cooling",
  "Mati / Error": "Off / Error",
  "Warning / Bunyi": "Warning / Beeping",
  "Fault / Mati": "Fault / Off",
  "Dicatat oleh *": "Recorded by *",
  "Nama Anda": "Your name",
  "Catatan": "Notes",
  "Catatan (Opsional)": "Notes (Optional)",
  "Opsional": "Optional",
  "Kondisi pintu, lampu, alarm, atau bau aneh": "Door, lights, alarm, or unusual odor notes",
  "Simpan Log Suhu": "Save Temp Log",
  "Waktu": "Time",
  "Oleh": "By",
  "Grafik suhu akan tampil setelah ada log.": "Temperature chart will appear once logs are recorded.",
  "Butuh minimal 2 log suhu untuk menampilkan grafik tren.": "At least 2 temperature logs are needed to display the trend chart.",
  "Tambah / Ubah Ruang Server": "Add / Edit Server Room",
  "ID Ruang (slug) *": "Room ID (slug) *",
  "Nama Ruang *": "Room Name *",
  "Suhu Min (°C)": "Min Temp (°C)",
  "Suhu Maks (°C)": "Max Temp (°C)",
  "RH Maks (%)": "Max RH (%)",
  "Simpan Ruang": "Save Room",
  "Cetak QR Pintu": "Print Door QR",
  "Buka Form QR": "Open QR Form",
  "Tersimpan!": "Saved!",
  "Data berhasil dicatat ke Server Room Log.": "Data has been saved to the Server Room Log.",
  "Catat Data Lain": "Log Another Entry",
  "Belum ada data kunjungan sesuai filter.": "No visit records match the current filter.",
  "Belum ada log suhu sesuai filter.": "No temperature logs match the current filter.",
  "Check-In Berhasil!": "Check-In Saved!",
  "IT Daily Checklist": "IT Daily Checklist",
  "Ruangan": "Room",
  "Pilih nama kamu & masukkan PIN 4 angka.": "Select your name & enter your 4-digit PIN.",
  "Nama Karyawan": "Staff Name",
  "PIN (4 Angka)": "PIN (4 Digits)",
  "PIN 4 angka": "4-digit PIN",
  "Lanjut ke Checklist →": "Continue to Checklist →",
  "Checklist Terkirim!": "Checklist Submitted!",
  "Isi Lagi": "Submit Another",
  "Catatan / Issue": "Notes / Issue",
  "Catatan Tambahan (opsional)": "Additional Notes (optional)",
  "Ada Issue": "Issue Found",
  "Semua OK": "All OK",
  "Hasil": "Result",
  "💾 Kirim Checklist": "💾 Submit Checklist",
  "📋 Riwayat Harian": "📋 Daily History",
  "📊 Nilai Bulanan (KPI)": "📊 Monthly KPI",
  "📍 Ruangan & QR": "📍 Rooms & QR",
  "👤 Staf & PIN": "👤 Staff & PIN",
  "+ Tambah Item": "+ Add Item",
  "+ Tambah Ruangan": "+ Add Room",
  "+ Tambah Staf": "+ Add Staff",
  "Tambah Ruangan": "Add Room",
  "Batas Jam Checklist (On-Time)": "On-Time Checklist Cutoff",
  "Daftar Item Checklist": "Checklist Items",
  "Issue Dilaporkan": "Issues Reported",
  "Tepat Waktu": "On Time",
  "Skor Kepatuhan": "Compliance Score",
  "Nama Ruangan / Area": "Room / Area Name",
  "Petugas": "Staff",
  "Karyawan": "Employee",
  "Target checklist/bulan:": "Monthly checklist target:",
  "Scan untuk mengisi Daily IT Checklist": "Scan to submit Daily IT Checklist",
  "Memuat ruangan checklist...": "Loading checklist rooms...",
  "Memuat ruangan...": "Loading rooms...",
  "Memuat...": "Loading...",
  "💾 Simpan Ruangan": "💾 Save Room",
  "⬇ Download QR": "⬇ Download QR",
  "⬇ Export KPI CSV": "⬇ Export KPI CSV",
  "+ Input Komplain": "+ Log Complaint",
  "Input Komplain Tamu": "Log Guest Complaint",
  "Deskripsi Komplain": "Complaint Description",
  "Kategori": "Category",
  "Kategori Masalah": "Issue Category",
  "Masalah & Tindakan": "Issue & Action",
  "Masalah Utama": "Main Issue",
  "Tindakan / Solusi": "Action / Resolution",
  "Top Kamar / Area Bermasalah": "Top Rooms / Areas with Issues",
  "Persentase Kategori Masalah": "Issue Category Breakdown",
  "Total Komplain": "Total Complaints",
  "Sumber Laporan": "Report Source",
  "Prioritas": "Priority",
  "Kamar / Area": "Room / Area",
  "Nomor Kamar / Area": "Room / Area Number",
  "Tanggal & Jam": "Date & Time",
  "Jumlah": "Count",
  "Lihat": "View",
  "Selesai": "Resolved",
  "Listrik / Charging": "Power / Charging",
  "Lainnya": "Other",
  "Telepon Kamar": "Room Phone",
  "Walk-in / Langsung": "Walk-in / Direct",
  "Wi-Fi Lambat / Putus": "Slow / Dropping Wi-Fi",
  "Cari kamar, area, atau masalah...": "Search room, area, or issue...",
  "Contoh: 308 atau BALLROOM": "e.g. 308 or BALLROOM",
  "Contoh: Reset AP lantai 3": "e.g. Reset AP on Floor 3",
  "Contoh: Tamu tidak bisa connect Wi-Fi di dekat jendela kamar 308...": "e.g. Guest unable to connect to Wi-Fi near window in room 308...",
  "💾 Simpan Komplain": "💾 Save Complaint",
  "📋 Daftar Komplain": "📋 Complaint List",
  "🔥 Hotspot Akhir Bulan": "🔥 Monthly Hotspots",
  "Ganti Nama": "Rename",
  "Print": "Print",
  "Sesi berakhir. Silahkan login kembali.": "Session expired. Please sign in again.",
};
  const EN_TO_ID = {};
  Object.entries(ID_TO_EN).forEach(([id, en]) => {
    if (!(en in EN_TO_ID)) EN_TO_ID[en] = id;
  });

  // Also add clean EN -> ID pairs for pages already written in English
  const EXTRA_EN_TO_ID = {
    "Managed Countdowns": "Kelola Countdown",
    "Create countdowns, customize themes, preview live TV, and copy each display URL.": "Buat countdown, atur tema, preview TV live, dan salin URL display.",
    "+ Add New Countdown": "+ Tambah Countdown",
    "New Countdown": "Countdown Baru",
    "Samsung TV Screens": "Layar TV Samsung",
    "+ Add TV Screen": "+ Tambah Layar TV",
    "Daily IT Checklist & KPI": "Checklist IT Harian & KPI",
    "Meeting & Banquet Displays": "Display Meeting & Banquet",
    "+ Add Meeting Room": "+ Tambah Ruang Meeting",
    "Guest IT Complaints & Hotspots": "Komplain IT Tamu & Hotspot",
    "Registered Users": "Daftar Pengguna",
    "Total Users": "Total Pengguna",
    "Pending Approval": "Menunggu Persetujuan",
    "Active": "Aktif",
    "Inactive": "Nonaktif",
    "Export CSV": "Export CSV",
    "Logout": "Keluar",
    "Sign Out": "Keluar",
    "Loading countdowns...": "Memuat countdown...",
    "Loading meeting rooms...": "Memuat ruang meeting...",
    "Loading screens...": "Memuat layar...",
    "Loading users...": "Memuat pengguna...",
    "Loading wishes...": "Memuat ucapan...",
    "Open Display": "Buka Display",
    "↗ Open Display": "↗ Buka Display",
    "↗ Open TV Tab": "↗ Buka Tab TV",
    "📋 Copy Display URL": "📋 Salin URL Display",
    "📋 Copy URL": "📋 Salin URL",
    "📋 Copy Wish Link": "📋 Salin Link Ucapan",
    "💾 Save Changes": "💾 Simpan Perubahan",
    "💾 Save & Update TV": "💾 Simpan & Update TV",
    "💾 Save Screen Settings": "💾 Simpan Pengaturan Layar",
    "Upload Logo": "Upload Logo",
    "Remove Logo": "Hapus Logo",
    "Upload Background": "Upload Background",
    "Remove": "Hapus",
    "Search email...": "Cari email...",
    "All": "Semua",
    "Approved": "Disetujui",
    "Actions": "Aksi",
    "Avg Resolution": "Rata-rata Selesai",
    "In Progress": "Diproses",
    "Open": "Terbuka",
    "Resolved": "Selesai",
    "Close ✕": "Tutup ✕",
    "← Back to Countdown": "← Kembali ke Countdown",
    "Manage TV Screen": "Kelola Layar TV",
    "Display Theme": "Tema Display",
    "Display Status": "Status Display",
    "Event / Group Name": "Nama Acara / Grup",
    "Organizer / Host": "Penyelenggara / Host",
    "Event Date": "Tanggal Acara",
    "Time Window": "Jam Acara",
    "Meeting Room Name": "Nama Ruang Meeting",
    "Standby (No Event)": "Standby (Tidak Ada Acara)",
    "Show Event": "Tampilkan Acara",
    "Screen Name": "Nama Layar",
    "Screen Status": "Status Layar",
    "Slideshow Images": "Gambar Slideshow",
    "+ Upload Slide(s)": "+ Upload Slide",
    "Default Slide Duration (seconds)": "Durasi Slide Default (detik)",
    "User Control": "Kontrol Pengguna",
    "Digital Signage": "Digital Signage",
    "IT Checklist": "Checklist IT",
    "Meeting Room": "Ruang Meeting",
    "Guest Complaint": "Komplain Tamu",
    "Server Room": "Ruang Server",
    "IT Studio — Countdown": "IT Studio — Countdown",
    "IT Studio — Customize Countdown": "IT Studio — Kustomisasi Countdown",
    "IT Studio — Digital Signage": "IT Studio — Digital Signage",
    "IT Studio — Guest Complaint Tracker": "IT Studio — Komplain IT Tamu",
    "IT Studio — IT Checklist": "IT Studio — Checklist IT",
    "IT Studio — Meeting Room Signage": "IT Studio — Signage Ruang Meeting",
    "IT Studio — User Control": "IT Studio — Kontrol Pengguna"
  };
  Object.entries(EXTRA_EN_TO_ID).forEach(([en, id]) => {
    if (!(en in EN_TO_ID)) EN_TO_ID[en] = id;
    if (!(id in ID_TO_EN)) ID_TO_EN[id] = en;
  });

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return (saved === 'id' || saved === 'en') ? saved : 'en';
  }

  let currentLang = getLang();
  let observer = null;
  let applying = false;

  function translateText(raw, lang) {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.includes('@2026 - IT Aloft Kebonjer')) return null;
    const dict = lang === 'en' ? ID_TO_EN : EN_TO_ID;
    if (Object.prototype.hasOwnProperty.call(dict, trimmed)) {
      const target = dict[trimmed];
      if (target === trimmed) return null;
      const lead = raw.slice(0, raw.indexOf(trimmed));
      const trail = raw.slice(raw.indexOf(trimmed) + trimmed.length);
      return lead + target + trail;
    }
    return null;
  }

  function applyTranslations(lang) {
    if (applying) return;
    applying = true;
    try {
      document.documentElement.lang = lang;
      // Title
      const tTrans = translateText(document.title, lang);
      if (tTrans) document.title = tTrans;

      // Text nodes
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          const tag = p.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
          if (p.closest('#itStudioLangToggle')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) nodes.push(n);
      for (const node of nodes) {
        const res = translateText(node.nodeValue, lang);
        if (res !== null) node.nodeValue = res;
      }

      // Placeholders
      document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
        const res = translateText(el.getAttribute('placeholder') || '', lang);
        if (res !== null) el.setAttribute('placeholder', res.trim());
      });

      // Toggle active button state
      document.querySelectorAll('#itStudioLangToggle button').forEach(btn => {
        const active = btn.dataset.lang === lang;
        btn.style.background = active ? '#0284c7' : 'transparent';
        btn.style.color = active ? '#ffffff' : '#94a3b8';
      });
    } finally {
      applying = false;
    }
  }

  function setLang(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    localStorage.setItem(STORAGE_KEY, currentLang);
    applyTranslations(currentLang);
  }

  function isLoginPage() {
    const p = location.pathname;
    return p === '/' || p === '/index.html';
  }

  function mountToggle() {
    if (!isLoginPage()) return;
    if (document.getElementById('itStudioLangToggle')) return;
    const wrap = document.createElement('div');
    wrap.id = 'itStudioLangToggle';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language');
    wrap.style.cssText = 'display:inline-flex;align-items:center;gap:2px;background:rgba(15,23,42,0.88);border:1px solid rgba(148,163,184,0.28);border-radius:999px;padding:3px;font-family:system-ui,-apple-system,sans-serif;font-size:11.5px;font-weight:700;z-index:60;';

    ['en', 'id'].forEach(code => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.lang = code;
      b.textContent = code.toUpperCase();
      b.style.cssText = 'border:0;border-radius:999px;padding:4px 9px;cursor:pointer;font-size:11px;font-weight:800;letter-spacing:.04em;transition:.15s;line-height:1;';
      b.addEventListener('click', () => setLang(code));
      wrap.appendChild(b);
    });

    wrap.style.position = 'fixed';
    wrap.style.top = '14px';
    wrap.style.right = '16px';
    wrap.style.boxShadow = '0 6px 20px rgba(0,0,0,0.35)';
    wrap.style.backdropFilter = 'blur(8px)';
    document.body.appendChild(wrap);
  }

  function init() {
    mountToggle();
    applyTranslations(currentLang);
    let timer = null;
    observer = new MutationObserver(() => {
      if (applying) return;
      clearTimeout(timer);
      timer = setTimeout(() => applyTranslations(currentLang), 60);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.ITStudioLang = { get: () => currentLang, set: setLang };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
