# 🌍 LiveMap — Peta Lokasi Realtime

Aplikasi web full-stack: pengguna **mendaftarkan nama dulu**, lalu **lokasinya dilacak realtime** dan muncul di **satu peta bersama** yang bisa dilihat semua orang yang sedang online.

- **Frontend:** HTML + Leaflet (peta OpenStreetMap, gratis, tanpa API key)
- **Backend:** Node.js + Express + Socket.IO (realtime via WebSocket)
- **Penyimpanan:** in-memory (data hilang saat server restart — cocok untuk demo)

## Cara kerja

1. Buka website → muncul layar pendaftaran nama (wajib isi sebelum lanjut).
2. Setelah submit, browser meminta izin lokasi.
3. Begitu diizinkan, lokasi dikirim realtime ke server dan disiarkan ke semua pengguna lain.
4. Semua pengguna online tampil sebagai pin di peta, bergerak realtime.

Privasi: lokasi hanya dibagikan selama tab terbuka dan langsung dihapus dari server saat pengguna menutup tab / disconnect.

---

## Jalankan di komputer (lokal)

```bash
cd livemap
npm install
npm start
```

Buka http://localhost:3000 . Untuk menguji "peta bersama", buka di beberapa tab / perangkat.

> Catatan: Geolokasi browser hanya aktif di `localhost` atau `https://`. Saat sudah dideploy (HTTPS), lokasi berfungsi penuh di semua perangkat.

---

## Deploy GRATIS — Render (cara termudah, ~3 menit)

Aku tidak bisa membuat akun atau klik deploy atas namamu, jadi ini langkah yang kamu jalankan sendiri. Semua file config (`render.yaml`) sudah disiapkan.

1. **Buat repo GitHub** dan upload isi folder `livemap` ini.
   ```bash
   cd livemap
   git init
   git add .
   git commit -m "LiveMap"
   git branch -M main
   git remote add origin https://github.com/USERNAME/livemap.git
   git push -u origin main
   ```
2. Buka **https://render.com** → daftar gratis (bisa login pakai GitHub).
3. Klik **New +** → **Web Service** → pilih repo `livemap`.
4. Render otomatis membaca `render.yaml`. Pastikan:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Plan: **Free**
5. Klik **Create Web Service**. Tunggu build selesai.
6. Kamu dapat URL publik seperti `https://livemap-xxxx.onrender.com` — sudah HTTPS, bisa dibagikan ke siapa saja. ✅

> Free plan Render "tidur" setelah ~15 menit tanpa aktivitas; akses pertama setelah tidur butuh ~30 detik untuk bangun. Ini normal.

### Alternatif: Railway
1. Buka **https://railway.app** → New Project → Deploy from GitHub repo.
2. Railway mendeteksi Node otomatis (`npm start`). Tidak perlu config tambahan.
3. Buka tab **Settings → Networking → Generate Domain** untuk dapat URL publik.

### Alternatif: Glitch (tanpa GitHub)
1. Buka **https://glitch.com** → New Project → Import from folder / GitHub.
2. Glitch menjalankan `npm start` otomatis dan langsung memberi URL publik.

---

## Struktur file

```
livemap/
├── server.js          # backend Express + Socket.IO
├── package.json       # dependensi & script
├── render.yaml        # config 1-klik deploy Render
├── .gitignore
├── README.md
└── public/
    └── index.html     # frontend: registrasi + peta realtime
```
