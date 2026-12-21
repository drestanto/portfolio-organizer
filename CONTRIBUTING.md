# Cara Kerja — Portfolio Organizer

Panduan ini untuk semua 17 kelompok (6 OS, 11 PDC). Dibuat sesederhana mungkin — kalau ada
langkah yang membingungkan, tanyakan, jangan dikira-kira.

## 0. Sebelum mulai
1. Baca `SPEC.md` — ini kontrak yang mengikat semua kelompok, termasuk tabel pembagian modul
   di §11 (link ke folder & GitHub Issue tiap kelompok ada di situ).
2. Buka Issue modulmu di GitHub, lalu folder modulnya. Di situ ada `README.md` khusus modulmu
   yang menjelaskan: tugas apa yang harus diisi, contoh kode, dan definition of done-nya.
3. Diskusi, pertanyaan, dan update progress modulmu ditulis sebagai komentar di Issue itu —
   bukan di chat terpisah, supaya semua orang bisa lihat.

## 1. Setup pertama kali
```bash
git clone <url-repo>
cd portfolio-organizer

# Backend (kelompok PDC)
cd apps/backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload

# BFF + Frontend (kelompok OS)
cd apps/bff && npm install && npm run dev     # jalan di terminal 1
cd apps/frontend && npm install && npm start  # jalan di terminal 2
```

## 2. Kerja harian
1. **Pull dulu** sebelum mulai kerja setiap sesi: `git pull`. Ini wajib karena kita kerja di
   `main` tanpa branch — kalau tidak pull dulu, pekerjaanmu bisa bentrok dengan kelompok lain.
2. Edit **hanya file di folder modulmu sendiri**. Jangan sentuh folder modul kelompok lain —
   kalau butuh sesuatu dari modul lain, itu harus lewat kontrak API/fungsi yang sudah didefinisikan
   di `SPEC.md` atau `docs/api/`, bukan dengan mengubah kodenya langsung.
3. Commit sesering mungkin dengan pesan jelas, diawali kode modulmu:
   ```bash
   git add apps/backend/app/ingest/
   git commit -m "[PDC-2] tambah deteksi duplikat pakai sha256"
   git push
   ```
4. Kalau `git push` ditolak karena ada perubahan baru dari kelompok lain: `git pull --rebase`
   lalu `git push` lagi. Kalau ada conflict dan bingung, tanya dulu sebelum asal pilih salah satu
   sisi conflict.

## 3. Kalau butuh ubah kontrak bersama (`SPEC.md`, `docs/api/`)
Jangan langsung edit. Buka issue di GitHub dulu, jelaskan kenapa, tunggu didiskusikan — karena
perubahan di situ berdampak ke semua 17 kelompok, bukan cuma kelompokmu.

## 4. Definition of done per modul
Modulmu dianggap selesai kalau:
- Semua `// TODO` di folder modulmu sudah diisi (lihat README modul masing-masing untuk daftarnya).
- Bisa dijalankan tanpa error mengikuti langkah di §1.
- Menerapkan teknik OS/PDC wajib yang ditugaskan ke modulmu (lihat `SPEC.md` §7/§8).
- Tandai issue modulmu di GitHub sebagai selesai.

## 5. Kalau stuck
Baca dulu `SPEC.md` dan README modulmu sekali lagi — kemungkinan jawabannya sudah ada di situ.
Kalau benar-benar belum terjawab, itu baru jadi pertanyaan untuk didiskusikan ke pengajar/mentor.
