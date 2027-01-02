PANDUAN SINGKAT — IT STUDIO HOTEL MONITOR AGENT
================================================
Skrip ini berjalan ringan di 1 PC Windows hotel (Wi-Fi atau LAN),
melakukan ping ke internet & perangkat lokal hotel, lalu mengirim
status 1 arah ke Firestore agar tampil live di aloft-it.web.app.

Syarat: Node.js 18+ sudah terinstal (tidak perlu npm install).

LANGKAH SETUP:
1. Buat 1 akun khusus di IT Studio (misal: monitor@hotel.local atau email IT khusus),
   lalu set role = "it" & status = "active" di menu User Control (/users.html).
2. Di dalam folder agent/, salin "config.example.json" menjadi "config.local.json".
   (File config.local.json otomatis diabaikan Git/GitHub supaya aman.)
3. Edit "config.local.json":
   - Isi authEmail & authPassword dengan akun khusus di langkah 1.
   - Tambahkan target ping LAN hotel jika perlu, misalnya:
     { "name": "Gateway Hotel", "host": "192.168.1.1", "type": "lan" },
     { "name": "NVR CCTV",      "host": "192.168.1.50", "type": "lan" }
4. Tes manual di terminal / CMD:
     cd agent
     node hotel-monitor-agent.js
   Kalau muncul "OK (up) avg=...ms", berarti sudah masuk ke IT Studio!
5. Jalankan otomatis tiap 5 menit pakai Windows Task Scheduler:
   - Buka Task Scheduler -> Create Basic Task
   - Trigger: Daily -> Repeat task every 5 minutes indefinitely
   - Action: Start a program -> pilih file agent\run-monitor.bat
