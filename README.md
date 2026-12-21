# Portfolio Organizer

Desktop app untuk menyimpan dan menyajikan portfolio kegiatan (training, internship,
kompetisi): foto, video, peserta, hasil, cerita. Dikerjakan 17 kelompok: 6 kelompok
frontend+BFF (kelas Operating Systems) dan 11 kelompok backend (kelas Parallel & Distributed
Computing).

**Deadline: Rabu, 7 Januari 2027, 23:59 WIB.** Sebelum jam itu: PR tiap modul harus sudah
dibuka (dan Definition of Done-nya dibuktikan di Issue masing-masing — lihat
`CONTRIBUTING.md`), dan **tiap anggota** sudah menulis refleksi individu sebagai komentar di
Issue modulnya (lihat `SPEC.md` §12).

## Mulai dari sini
1. **`SPEC.md`** — kontrak tunggal: produk, arsitektur, data model, API, teknik wajib, dan
   pembagian tugas per kelompok. Baca ini dulu sebelum menyentuh kode apapun.
2. **`CLAUDE.md`** — status progress tiap modul.
3. **`CONTRIBUTING.md`** — cara setup & kerja harian (commit, pull, definition of done).

## Struktur
```
apps/frontend/   Electron app (kelas OS)
apps/bff/        BFF Node/Express (kelas OS)
apps/backend/    Backend FastAPI (kelas PDC)
docs/api/        Kontrak API untuk front end
```

## Cara app ini dijalankan — development vs app final

**Sekarang (development, dikerjakan 17 kelompok):** 3 proses dijalankan manual di 3 terminal
terpisah (lihat `CONTRIBUTING.md` §1) — backend Python (`uvicorn`), BFF Node
(`node src/index.js`), dan frontend Electron (`npm start`). Ini supaya tiap kelompok bisa
develop & restart modulnya sendiri-sendiri tanpa ganggu yang lain.

**App final yang dikirim ke CASIO harus beda — cuma 1 icon, 1 klik, tanpa terminal, tanpa
internet:**
1. Backend Python di-bundle jadi 1 file executable mandiri (pakai `PyInstaller`), supaya CASIO
   tidak perlu install Python sama sekali.
2. BFF tidak jalan sebagai proses Node terpisah — dia dijalankan *di dalam* proses Electron
   sendiri (Electron sudah membawa Node runtime built-in), cukup di-`require()` langsung dari
   `main.js`.
3. Electron `main.js`, begitu app dibuka, otomatis men-spawn backend executable itu sebagai
   child process di background, menunggu backend siap (lewat `GET /health`) sebelum menampilkan
   isi aplikasi, dan mematikan proses backend itu saat app ditutup (`app.on("window-all-closed")`).

Jadi dari sudut pandang staff CASIO: buka 1 aplikasi, semuanya (frontend + BFF + backend)
menyala sendiri di komputer itu juga, tidak ada server yang perlu dihubungi lewat internet.

Packaging final ini belum dikerjakan di tahap 17 modul sekarang (fokusnya masih fitur per
modul) — ini dicatat di sini supaya semua paham ke mana arahnya, dan jadi pekerjaan terpisah
menjelang UAS setelah modul-modul selesai.
