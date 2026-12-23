# Cara Kerja — Portfolio Organizer

Panduan ini untuk semua 17 kelompok (6 OS, 11 PDC). Dibuat sesederhana mungkin — kalau ada
langkah yang membingungkan, tanyakan, jangan dikira-kira.

## 0. Sebelum mulai
1. Baca `SPEC.md` — ini kontrak yang mengikat semua kelompok, termasuk tabel pembagian modul
   di §11 (link ke folder & GitHub Issue tiap kelompok ada di situ).
2. Buka Issue modulmu di GitHub, lalu folder modulnya. Di situ ada `README.md` khusus modulmu
   yang menjelaskan: tugas apa yang harus diisi, contoh kode, dan Definition of Done-nya.
3. Diskusi dan pertanyaan ditulis sebagai komentar di Issue itu — bukan di chat terpisah,
   supaya semua orang (termasuk dosen) bisa lihat progresnya.

## 1. Setup pertama kali — fork dulu, bukan clone langsung
Kamu **tidak punya akses push** ke repo utama (`drestanto/portfolio-organizer`) — itu memang
disengaja, supaya histori `main` bersih dan semua masuk lewat PR yang direview. Jadi:

1. **Tidak harus tiap anggota fork sendiri-sendiri** — boleh saja kalau mau begitu, tapi juga
   boleh **1 orang per kelompok** yang fork repo ini ke akun GitHub-nya (tombol "Fork" di
   halaman repo, atau `gh repo fork drestanto/portfolio-organizer --clone`), lalu tambahkan
   anggota kelompok yang lain sebagai **collaborator** di fork itu (Settings → Collaborators
   di repo fork, bukan di repo utama) supaya semua anggota bisa kerja di fork yang sama —
   clone, push branch, dan buka PR dari fork yang sama ke repo utama.
2. Clone **fork kelompokmu**, bukan repo utama:
   ```bash
   git clone https://github.com/<username-kamu>/portfolio-organizer.git
   cd portfolio-organizer
   git remote add upstream https://github.com/drestanto/portfolio-organizer.git
   ```
3. Setup jalanin app:
   ```bash
   # Backend (kelompok PDC)
   cd apps/backend
   python -m venv .venv
   source .venv/bin/activate   # Windows: .venv\Scripts\activate
   pip install -r requirements-dev.txt
   uvicorn app.main:app --reload

   # BFF + Frontend (kelompok OS)
   cd apps/bff && npm install && npm run dev     # jalan di terminal 1
   cd apps/frontend && npm install && npm start  # jalan di terminal 2
   ```

## 2. Kerja harian — branch di fork-mu, PR ke repo utama
Tugas ini dinilai lewat Pull Request yang direview dosen. Alurnya:

1. **Sinkron dari `upstream` dulu** sebelum mulai kerja setiap sesi, baru buat branch baru dari
   situ (nama branch = kode modul huruf kecil):
   ```bash
   git checkout main
   git fetch upstream
   git merge upstream/main
   git checkout -b pdc-2        # ganti sesuai kode modulmu, contoh: os-1, pdc-7
   ```
2. Edit **hanya file di folder modulmu sendiri** (lihat tabel folder di `SPEC.md` §11). Jangan
   sentuh folder modul kelompok lain — kalau butuh sesuatu dari modul lain, itu lewat kontrak
   API/fungsi yang sudah didefinisikan di `SPEC.md`/`docs/api/`, bukan dengan mengubah kodenya
   langsung.
3. Commit sesering mungkin, pesan diawali kode modulmu:
   ```bash
   git add apps/backend/app/ingest/
   git commit -m "[PDC-2] tambah deteksi duplikat pakai sha256"
   ```
4. **Sebelum buka PR, jalankan appnya dan cek satu-satu poin Definition of Done di Issue
   modulmu.** Jangan centang DoD dari membaca kode saja — benar-benar jalankan (`uvicorn`/
   `npm start`, atau automation test di `apps/backend/tests/` dan
   `apps/frontend/tests/smoke-test.js`) dan buktikan tiap poin itu benar terjadi.
5. Push branch ke **fork-mu** (bukan `upstream`), lalu buka Pull Request ke repo utama:
   ```bash
   git push -u origin pdc-2
   gh pr create --repo drestanto/portfolio-organizer --title "[PDC-2] Ingest & Dedup Media" --body "Closes #8"
   ```
   (atau lewat GitHub web: buka fork-mu, tombol "Contribute" → "Open pull request"). Judul PR
   diawali kode modul. Isi body PR minimal 1 baris `Closes #<nomor issue modulmu>` supaya Issue
   di repo utama otomatis ter-link dan tertutup saat PR di-merge.
6. **Di Issue modulmu (di repo utama), tulis komentar bukti DoD**: untuk tiap poin DoD yang
   sudah lolos, lampirkan screenshot/GIF hasil run (drag-drop gambar langsung ke kotak komentar
   GitHub) atau output test (misal isi `timing_report.md`, atau log `npm run test:smoke`). Ini
   bukti untuk dosen bahwa DoD-nya benar dicoba, bukan cuma diklaim selesai.
7. Dosen (atau mentor) me-review PR lewat GitHub, kasih komentar kalau ada yang kurang. Perbaiki
   di branch yang sama (commit baru, push lagi ke fork-mu — PR otomatis ter-update), sampai
   disetujui dan di-merge oleh dosen.
8. **Tiap anggota** (bukan cuma 1 orang per kelompok) tulis refleksi individu sebagai komentar
   terpisah di Issue modulmu — lihat `SPEC.md` §12 untuk isinya. Dosen mengecek kelengkapan
   kelompok dari jumlah komentar refleksi di tiap Issue.
9. Kalau `git push` ke fork-mu ditolak karena `main` di `upstream` sudah berubah duluan:
   `git fetch upstream` lalu `git rebase upstream/main` di branch-mu, baru
   `git push --force-with-lease`.

## 3. Kalau butuh ubah kontrak bersama (`SPEC.md`, `docs/api/`)
Jangan langsung edit. Buka issue baru di repo utama dulu, jelaskan kenapa, tunggu didiskusikan
— karena perubahan di situ berdampak ke semua 17 kelompok, bukan cuma kelompokmu. Kalau sudah
disetujui, perubahan itu juga lewat PR dari fork seperti biasa.

## 4. Kalau stuck
Baca dulu `SPEC.md` dan README modulmu sekali lagi — kemungkinan jawabannya sudah ada di situ.
Kalau benar-benar belum terjawab, tulis sebagai komentar di Issue modulmu (di repo utama),
supaya pengajar/mentor bisa jawab di tempat yang sama.
