# Countdown TV — Multi-User (Gratis di Firebase Spark)

Fitur:
- **Login & Daftar Akun (Multi-User):** siapa saja bisa register dan mengelola countdown miliknya sendiri (`ownerId` + aturan keamanan `firestore.rules`).
- **Dashboard Modern + Review TV:** kartu dengan countdown berjalan, statistik (Total/Aktif/Selesai), dan tombol **Review TV** langsung di popup 16:9.
- **Editor Split-Screen + Live Review:** pratinjau langsung layar TV saat mengetik judul, memilih warna, atau mengganti background & logo (termasuk tombol *Lihat Saat Selesai*).
- **Tanpa Firebase Storage / Tanpa Kartu Kredit:** gambar background dan logo otomatis dikompres di browser dan disimpan ke Firestore (batas aman ~900 KB per countdown).

## Setup (console.firebase.google.com)
1. Project `aloft-it` sudah terpasang di `public/config.js` dan `.firebaserc`.
2. **Authentication:** aktifkan **Email/Password** (user baru bisa langsung daftar sendiri dari web).
3. **Firestore Database:** buat database `(default)`.

## Deploy
    firebase deploy

Buka `https://aloft-it.web.app`.

## Catatan Penting untuk Countdown Lama
Countdown lama (jika ada) yang dibuat sebelum versi multi-user belum memiliki field `ownerId`, sehingga tidak akan muncul di dashboard user baru sampai ditambahkan `ownerId` secara manual di Firestore atau dibuat ulang.
