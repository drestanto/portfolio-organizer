# CLAUDE.md

Context untuk siapa pun yang lanjut kerja di repo ini. Update kalau ada perubahan besar
(modul baru, keputusan desain).

## Project
Desktop app (Electron frontend+BFF, Python/FastAPI backend) untuk menyimpan & menyajikan
portfolio kegiatan. Dikerjakan 17 kelompok (6 OS, 11 PDC). Baca `SPEC.md` dulu — itu kontrak
tunggal data model, API, dan teknik wajib. Jangan improvisasi di luar itu tanpa diskusi lewat
issue.

## Deadline
Rabu, 7 Januari 2027, 23:59 WIB — PR tiap modul harus sudah dibuka & DoD dibuktikan di Issue
masing-masing, dan tiap anggota sudah post refleksi individu di Issue modulnya (SPEC.md §12),
sebelum jam itu.

## Keputusan stack & scope
- Frontend+BFF: Electron + Node/Express. Backend: Python + FastAPI + SQLite.
- Monorepo. Kelompok tidak punya akses push ke repo utama — fork dulu, kerja di branch sendiri
  di fork itu (nama = kode modul huruf kecil, misal `pdc-2`), lalu PR dari fork ke `main` repo
  utama (dosen me-review PR) — lihat `CONTRIBUTING.md`.
- Tanpa login/password.
- Skala acuan NFR: ~300 aktivitas/5 tahun, ~30.000 media.
- Target platform: lintas platform (Windows, macOS, Linux).
- App final ke CASIO harus 1-klik offline: backend Python di-bundle jadi executable
  (PyInstaller), BFF jalan di dalam proses Electron, `main.js` auto-spawn backend saat start
  (lihat `README.md` bagian "Cara app ini dijalankan"). Belum dikerjakan di tahap 17 modul ini.

## Struktur repo
```
SPEC.md              kontrak tunggal, jangan diubah sepihak
CONTRIBUTING.md       cara kerja harian tiap kelompok
docs/api/             kontrak API detail, dijaga PDC-11
apps/frontend/        Electron, modul OS-1..OS-6 di src/modules/<nama-modul>/
apps/bff/             Node/Express, route per modul OS di src/routes/
apps/backend/         FastAPI, modul PDC-1..PDC-11 masing-masing 1 folder di app/
```

## Progress & diskusi
Status progress per modul dan pertanyaan/perubahan kontrak dilacak lewat GitHub Issues, bukan
di file ini.

## Aturan main
1. Jangan edit file modul kelompok lain. Jangan edit `SPEC.md` tanpa diskusi eksplisit.
2. Commit message diawali kode modul, contoh `[OS-2] tambah progress bar import`.
