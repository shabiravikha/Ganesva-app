# Ganesva – Gamified Fitness (Prototipe Web)

Prototipe aplikasi Ganesva versi web. Bisa dibuka di HP lewat browser dan dicoba langsung oleh calon pengguna.

## Isi folder

```
ganesva/
├── index.html      → kerangka halaman
├── style.css       → semua tampilan (warna, ukuran, animasi)
├── app.js          → logika aplikasi (layar, XP, level, timer, lencana)
├── assets/         → ilustrasi dari desain Figma (atlet, dumbel, barbel)
└── README.md       → panduan ini
```

Tidak butuh instalasi, server, atau database. Progres pengguna disimpan di browser masing-masing (localStorage).

## Layar dan fitur

| No | Layar | Isi |
|---|---|---|
| 1 | Onboarding | Layar pembuka, tombol Mulai Sekarang / Masuk (akun demo) |
| 2 | **Setup profil** *(baru)* | Nama, kapan terakhir rutin ke gym, tujuan kebugaran, target per minggu, waktu favorit |
| 3 | Beranda | Rencana hari ini, level & XP, ringkasan aktivitas, **Mode Comeback**, **Coach Ganesva**, pengingat |
| 4 | Tantangan | Kalender minggu ini, 4 tantangan harian, bonus harian, **Streak Freeze** |
| 5 | Sesi Latihan | Set 1–3 dengan **timer istirahat yang benar-benar berjalan**, tips gerakan |
| 6 | Lencana & Hadiah | XP yang didapat, 9 lencana (bisa diklik untuk lihat cara membuka), hadiah virtual |
| 7 | Progres | Grafik Minggu/Bulan/Tahun, statistik, riwayat latihan, status langganan |
| 8 | **Ganesva Premium** *(baru)* | Tabel Gratis vs Premium, paket Bulanan Rp30.000 / Tahunan Rp300.000, tombol Coba Gratis 7 Hari (simulasi, tanpa pembayaran) |

### Gratis vs Premium

| Fitur | Gratis | Premium |
|---|---|---|
| Tantangan harian, XP, level, lencana, sesi latihan | ✓ | ✓ |
| Progres mingguan | ✓ | ✓ |
| Streak Freeze | 1x/bulan | Tanpa batas |
| Program latihan personal 4 minggu | 🔒 | ✓ |
| Tantangan personal sesuai tujuan (+80 XP) | 🔒 | ✓ |
| Statistik bulanan & tahunan | 🔒 | ✓ |
| Coach Ganesva personal | – | ✓ |
| Avatar & hadiah eksklusif | 🔒 | ✓ |
| Iklan | Ada | Bebas iklan |

Fitur terkunci ditandai label **PRO**. Kalau diklik, pengguna gratis diarahkan ke halaman Premium. Untuk kembali ke versi gratis: **Progres → Langganan → Kembali ke versi Gratis (demo)**.

### Fitur tambahan dan masalah yang dijawab

| Masalah pengguna | Fitur |
|---|---|
| Motivasi cepat turun | XP, level, lencana, hadiah virtual, bonus harian |
| Tidak ada pendamping | **Coach Ganesva** (tips harian) + panduan set, timer, dan tips gerakan di Sesi Latihan |
| Jadwal berubah-ubah | Target **Fleksibel** + **Streak Freeze** (hari sibuk tidak memutus streak) |
| Merasa gagal & menunda mulai lagi | **Mode Comeback**: latihan ringan 20 menit, +50 XP bonus, lencana *Bangkit Lagi* |

Coba alur comeback: pada Setup, pilih "1–4 minggu lalu" atau "Lebih dari sebulan lalu".

---

## Langkah 1 – Buka di VS Code

1. Ekstrak file ZIP, misalnya ke `Documents/ganesva`.
2. Buka VS Code → **File → Open Folder…** → pilih folder `ganesva`.
3. Pasang ekstensi **Live Server** (Ritwick Dey): klik ikon Extensions (Ctrl+Shift+X), cari "Live Server", klik **Install**.
4. Klik kanan `index.html` → **Open with Live Server**. Browser terbuka di `http://127.0.0.1:5500`.
5. Supaya tampil seperti di HP: tekan **F12** → klik ikon HP/tablet (Ctrl+Shift+M) → pilih "iPhone 12 Pro" atau sejenisnya.

Setiap kali file disimpan (Ctrl+S), halaman di browser otomatis ter-refresh.

## Langkah 2 – Online-kan supaya bisa dibuka di HP siapa pun (GitHub Pages, gratis)

1. Masuk ke github.com → klik **+** (kanan atas) → **New repository**.
2. Nama repository: `ganesva`, pilih **Public**, klik **Create repository**.
3. Klik **uploading an existing file** → seret **isi** folder `ganesva` (index.html, style.css, app.js, folder assets) → **Commit changes**.
4. Buka **Settings → Pages**. Di bagian *Branch*, pilih **main** dan folder **/(root)** → **Save**.
5. Tunggu 1–2 menit, lalu refresh. Link aplikasi muncul di atas, formatnya:
   `https://NAMA-AKUN-GITHUB.github.io/ganesva/`

Link itu yang dibagikan ke responden. Kalau ada perubahan, upload ulang file yang diubah ke repository yang sama, dan link otomatis ikut ter-update.

> Cara cepat menguji di HP tanpa upload: pastikan HP dan laptop memakai Wi-Fi yang sama, cari IP laptop (`ipconfig` di Command Prompt, lihat *IPv4 Address*), lalu buka `http://IP-LAPTOP:5500` di browser HP.

## Mengubah isi aplikasi

| Mau mengubah… | Buka | Cari |
|---|---|---|
| Warna & ukuran | `style.css` | bagian `:root` paling atas |
| Daftar tantangan & XP | `app.js` | `const CHALLENGES` |
| Latihan (menit, set, istirahat) | `app.js` | `const WORKOUTS` |
| Lencana | `app.js` | `const BADGES` |
| Tips Coach Ganesva | `app.js` | `const COACH_TIPS` |
| Nama level | `app.js` | `const LEVELS` |

Untuk mengulang dari awal saat uji coba: halaman **Progres → Ulangi dari awal**.
