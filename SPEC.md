# SPEC — Portfolio Organizer

Master requirement resmi untuk project **Portfolio Organizer**. Ini rujukan tunggal untuk semua 17
kelompok (6 kelompok OS, 11 kelompok PDC). Kalau ada bagian spec ini yang mau diubah, diskusikan
dulu lewat issue GitHub — jangan diubah sepihak, karena semua kelompok bergantung pada dokumen ini.

<div class="deadline-banner">Deadline: Rabu, 7 Januari 2027, 23:59 WIB — PR tiap modul (bukti DoD di Issue) dan refleksi individu tiap anggota (lihat <a href="#refleksi-individu">§12</a>) harus sudah masuk sebelum jam itu.</div>

## 1. Produk

Desktop app untuk divisi kalkulator **CASIO** menyimpan dan menyajikan portfolio kegiatan:
training kalkulator, program internship, dan kompetisi matematika/kalkulator. Tiap kegiatan
menghasilkan foto, video, daftar peserta, hasil, dan cerita.

**Masalah yang diselesaikan:** materi portfolio CASIO saat ini berantakan dan tidak tersusun,
sehingga tiap kali harus presentasi ke partner/sekolah/klien/calon intern, seseorang harus
mengumpulkan file dan menyusun slide manual.

**Yang diinginkan CASIO:**

- Aplikasi desktop (bukan web yang butuh server hosted). Dikirim kosong, diisi sendiri oleh staff
  CASIO kapan saja, bertahun-tahun, tanpa bantuan developer.
- Data bisa dipindah ke komputer lain dengan memindahkan datanya (lihat [§5 Movable Data](#movable-data)).
- Kurasi dulu, baru tampilkan: pilih & susun konten, lalu export ke PDF atau presentasi langsung
  (termasuk lewat screen-share di meeting).
- Media (foto/video) bisa besar; kompresi tidak wajib tapi boleh kalau tidak merusak kualitas.

**Pengguna:**

| User | Tujuan |
|---|---|
| CASIO admin / content staff | Tambah & edit aktivitas, upload media, tulis cerita, kurasi portfolio |
| CASIO presenter | Presentasi portfolio terkurasi di meeting, atau export ke PDF |
| Audiens eksternal (partner, sekolah, klien, calon intern) | Melihat hasil PDF atau layar yang di-share; tidak pernah pakai app langsung |

**Tidak ada login/password.** App ini single-user, offline, di satu laptop pada satu waktu.
Cukup ada "mode kerja": **Edit** (menambah/mengubah konten) dan **Present** (tampilan bersih untuk
ditunjukkan ke audiens), yang bisa di-switch tanpa akun.

**Target platform:** desktop lintas platform — Windows, macOS, Linux (wajar karena dibangun di
atas Electron, yang memang cross-platform by default).

## 2. Skala acuan resmi

Dipakai semua kelompok untuk ukuran NFR, supaya hasil antar kelompok bisa dibandingkan.

- **~300 aktivitas** terkumpul selama 5 tahun pemakaian.
- **~30.000 file media** total (foto + video) pada titik itu.
- Semua requirement non-fungsional (NFR) dari kelompok manapun harus diukur terhadap skala ini,
  bukan angka yang dikarang sendiri-sendiri.

## 3. Arsitektur

<div class="arch-diagram">
<div class="arch-row">
<div class="arch-box"><strong>Frontend</strong><span>Electron — kelas OS</span></div>
<div class="arch-arrow"><span>HTTP REST<br>127.0.0.1</span></div>
<div class="arch-box"><strong>BFF</strong><span>Node/Express — kelas OS</span></div>
<div class="arch-arrow"><span>HTTP REST<br>localhost</span></div>
<div class="arch-box"><strong>Backend</strong><span>Python FastAPI — kelas PDC</span></div>
</div>
<div class="arch-arrow-down">&#9660;<br><span>baca/tulis</span></div>
<div class="arch-row">
<div class="arch-box arch-box-wide"><strong>Penyimpanan</strong><span>SQLite (library.db) + folder media (data/)</span></div>
</div>
</div>

- **Frontend + BFF** = tanggung jawab kelas OS. **Backend** = tanggung jawab kelas PDC.
- Semua komunikasi antar layer: HTTP REST lokal (`127.0.0.1`), JSON, tanpa server yang di-hosting
  di internet.
- Tidak ada proses yang boleh memblokir UI thread Electron — kerja berat (import, export, hashing,
  render PDF) selalu lewat BFF → Backend secara asynchronous.

## 4. Data model inti

Dikelola backend/PDC, dipakai lewat API oleh frontend/OS.

| Entity | Keterangan |
|---|---|
| `Activity` | id (UUID), type (`training` \| `internship` \| `competition`), title, date, description |
| `Participant` | nama (di-mask jadi inisial jika `consent_minor = false`), sekolah/instansi |
| `Result` | hasil/skor terkait Activity + Participant |
| `Media` | id (UUID), `sha256` (untuk dedup), path relatif, metadata (EXIF dasar), `activity_id` |
| `Rendition` | turunan Media: `thumbnail` \| `preview` \| `print`; selalu bisa dibangun ulang dari original, bukan sumber data |
| `Story` | narasi teks terkait 1 Activity |
| `Portfolio` | kumpulan kurasi untuk 1 keperluan presentasi/export |
| `PortfolioItem` | referensi ke Activity/Media/Story di dalam 1 Portfolio (referensi, bukan duplikasi) |
| `Job` | pekerjaan async: id, type, status, progress, error |

UUID dipakai sebagai primary key semua entity (bukan auto-increment integer), supaya data dari
2 laptop berbeda bisa digabung tanpa konflik ID saat import/export.

## 5. Movable data

Dua cara resmi, dipakai bersama oleh OS (UI-nya) dan PDC (mesinnya):

1. **Folder copy** — cara termudah. User cukup menyalin folder `data/` ke komputer/drive lain.
   Struktur folder (selalu path relatif, tidak pernah absolute path):
   ```
   data/
     library.db              (SQLite, WAL mode)
     media/originals/<hash-prefix>/...   (tidak pernah diubah setelah masuk)
     media/renditions/<thumb|preview|print>/...
     backups/
   ```
2. **Package terverifikasi (`.portfolioorg`)** — format zip, untuk pemindahan yang lebih aman
   (misal lewat USB). Isi wajib:
   - `manifest.json` — daftar semua file di package + hash `sha256` masing-masing.
   - Snapshot `library.db`.
   - Semua file media, mengikuti struktur path relatif yang sama seperti di atas.

   Proses import package: staging ke folder sementara → verifikasi checksum 100% cocok dengan
   manifest → baru swap atomik menggantikan `data/` yang lama. Kalau verifikasi gagal di titik
   manapun, data lama yang sudah ada **tidak boleh** ikut tertimpa atau rusak.

   Peringatan wajib ditampilkan ke user kalau target drive terdeteksi FAT32 (batas 4GB per file).

## 6. Pola job panjang & error

Kontrak API ini dipakai semua endpoint yang makan waktu.

- Request yang makan waktu lama (import banyak file, export PDF, export/import package) tidak
  menunggu sampai selesai. Pola: `POST /x` → balas `202 Accepted { "job_id": "..." }` segera →
  client polling `GET /jobs/{job_id}` tiap 500ms–1 detik.
- Status job: `queued → running → completed | failed | cancelled`. Job yang `running` harus bisa
  di-cancel; file sementara hasil kerja yang dibatalkan wajib dibersihkan.
- Kalau sebagian item gagal (misal 3 dari 200 foto gagal di-import), job tetap `completed` dengan
  daftar error per-item di dalam response-nya — tidak menghentikan seluruh job karena 1 file rusak.
- Format error standar di seluruh API:
  ```json
  { "code": "MEDIA_CORRUPT", "message": "File tidak bisa dibaca sebagai gambar/video", "details": { "file": "foto_12.jpg" } }
  ```
- Kalau proses Backend mati total (bukan cuma 1 job gagal), BFF harus mendeteksi ini dan
  menampilkan pesan jelas ke user ("backend tidak merespons, coba restart aplikasi") — tidak
  boleh membuat UI hang diam saja.

## 7. Teknik Operating Systems wajib

Untuk kelas OS. Tiap kelompok pilih & terapkan ke-4 teknik ini secara konsisten.

1. **Non-blocking UI thread** — semua kerja berat lewat BFF/Backend, tidak pernah di UI thread
   Electron.
2. **SJF (Shortest Job First)** untuk antrean request BFF→Backend — request kecil (thumbnail,
   metadata) diprioritaskan di depan request besar (video, file berat).
3. **Round Robin / chunking** untuk batch import banyak file sekaligus, supaya file kecil tidak
   menunggu di belakang file besar yang sedang diproses.
4. **Aging** — job panjang (misal export PDF) yang terus-menerus kalah prioritas oleh job pendek
   harus dinaikkan prioritasnya seiring waktu tunggu, supaya tidak starvation.

Bonus opsional (tidak wajib): LRU caching untuk thumbnail/album yang sering dibuka di BFF.

## 8. Teknik Parallel & Distributed Computing wajib

Untuk kelas PDC. Tiap kelompok pilih & terapkan ke-4 teknik ini secara konsisten.

1. **Process pool / data parallelism** untuk hashing & generate thumbnail saat import banyak file
   sekaligus.
2. **Single machine, bukan distributed** — dengan justifikasi tertulis (app ini tidak punya
   server hosted, jadi tidak ada beberapa mesin untuk dikoordinasi).
3. **FTS5 indexing untuk search** — pencarian itu sendiri sengaja **tidak diparalelkan**; jelaskan
   di dokumentasi kelompok kenapa index yang baik sudah cukup cepat untuk skala 30.000 media,
   tanpa perlu paralelisasi tambahan.
4. **Single-writer + WAL mode** di SQLite, untuk menangani import dan export yang berjalan
   bersamaan tanpa saling merusak data.

Wajib ada **benchmark nyata** (bukan cuma hitungan Amdahl's Law di atas kertas): jalankan
process pool pada 1, 2, dan 4 core, dan laporkan speedup yang benar-benar terukur.

## 9. Di luar scope

Supaya tidak melebar dari brief asli.

- Login/password/role-based authentication.
- Hosted web server atau akses remote multi-user.
- Enkripsi package `.portfolioorg` — dicatat sebagai *open question* ke CASIO di [§10 Open Questions untuk CASIO](#open-questions-untuk-casio), bukan
  requirement wajib untuk Team Task/UAS.
- Fitur baru di luar "portfolio recap" (contoh: foto booth/QR check-in) — ide kreatif tapi di luar
  brief resmi, boleh jadi ide stretch/bonus personal, tidak masuk master requirement ini.

## 10. Open questions untuk CASIO

1. Apakah package `.portfolioorg` perlu dienkripsi, mengingat kemungkinan berisi data anak di
   bawah umur (peserta kompetisi sekolah) dan bisa dibawa lewat USB yang bisa hilang/dicuri?
2. Berapa estimasi nyata jumlah aktivitas & media per tahun dari CASIO (angka 300
   aktivitas/5 tahun & 30.000 media di [§2 Skala Acuan Resmi](#skala-acuan-resmi) adalah asumsi kerja, bukan data resmi dari CASIO)?
3. Apakah staff CASIO butuh lebih dari 1 mode akses (misal 1 staff khusus hanya boleh pindah data,
   tidak boleh edit konten), atau cukup 1 mode kerja untuk semua staff seperti di [§1 Produk](#produk)?

## 11. Pembagian tugas kelompok

Tiap modul punya 1 GitHub Issue sebagai tempat kelompok itu berkoordinasi & melacak progress.

### Kelompok OS (frontend Electron + BFF Node/Express)

| # | Modul | Folder | Issue |
|---|---|---|---|
| OS-1 | Manajemen Aktivitas | • `apps/frontend/src/modules/activities/`<br>• `apps/bff/src/routes/activities.js` | [#1](https://github.com/drestanto/portfolio-organizer/issues/1) |
| OS-2 | Import Media & Progress | • `apps/frontend/src/modules/media-import/`<br>• `apps/bff/src/routes/media.js` | [#2](https://github.com/drestanto/portfolio-organizer/issues/2) |
| OS-3 | Galeri & Story | • `apps/frontend/src/modules/gallery-story/`<br>• `apps/bff/src/cache/` | [#3](https://github.com/drestanto/portfolio-organizer/issues/3) |
| OS-4 | Kurasi Portfolio | • `apps/frontend/src/modules/portfolio-builder/`<br>• `apps/bff/src/routes/portfolios.js` | [#4](https://github.com/drestanto/portfolio-organizer/issues/4) |
| OS-5 | Presentasi & Export PDF | • `apps/frontend/src/modules/present-export/`<br>• `apps/bff/src/routes/export.js` | [#5](https://github.com/drestanto/portfolio-organizer/issues/5) |
| OS-6 | Transfer Data & Dashboard | • `apps/frontend/src/modules/transfer-dashboard/`<br>• `apps/bff/src/routes/transfer.js` | [#6](https://github.com/drestanto/portfolio-organizer/issues/6) |

### Kelompok PDC (backend Python FastAPI + SQLite)

| # | Modul | Folder | Issue |
|---|---|---|---|
| PDC-1 | Data Model & Core CRUD | • `apps/backend/app/models/`<br>• `apps/backend/app/routers/activities.py` | [#7](https://github.com/drestanto/portfolio-organizer/issues/7) |
| PDC-2 | Ingest & Dedup Media | • `apps/backend/app/ingest/` | [#8](https://github.com/drestanto/portfolio-organizer/issues/8) |
| PDC-3 | Rendition Pipeline | • `apps/backend/app/rendition/` | [#9](https://github.com/drestanto/portfolio-organizer/issues/9) |
| PDC-4 | Search & Indexing | • `apps/backend/app/search/` | [#10](https://github.com/drestanto/portfolio-organizer/issues/10) |
| PDC-5 | Portfolio & Story API | • `apps/backend/app/routers/portfolios.py` | [#11](https://github.com/drestanto/portfolio-organizer/issues/11) |
| PDC-6 | PDF Export Engine | • `apps/backend/app/export/` | [#12](https://github.com/drestanto/portfolio-organizer/issues/12) |
| PDC-7 | Job & Progress Infrastruktur | • `apps/backend/app/jobs/` | [#13](https://github.com/drestanto/portfolio-organizer/issues/13) |
| PDC-8 | Export Package | • `apps/backend/app/transfer/export_package.py` | [#14](https://github.com/drestanto/portfolio-organizer/issues/14) |
| PDC-9 | Import Package | • `apps/backend/app/transfer/import_package.py` | [#15](https://github.com/drestanto/portfolio-organizer/issues/15) |
| PDC-10 | Backup & Schema Guard | • `apps/backend/app/backup/` | [#16](https://github.com/drestanto/portfolio-organizer/issues/16) |
| PDC-11 | Benchmark & API Docs | • `apps/backend/benchmarks/`<br>• `docs/api/` | [#17](https://github.com/drestanto/portfolio-organizer/issues/17) |

Tiap folder punya `README.md` dengan tugas dan definition of done modul itu.

## 12. Refleksi individu

Selain PR dan bukti DoD, **tiap anggota** (bukan cuma 1 orang per kelompok) wajib menulis
refleksi pribadi tentang project ini.

**Cara submit:** tulis sebagai komentar sendiri (bukan nebeng komentar orang lain) di GitHub
Issue modul kelompokmu (tabel link Issue ada di §11), diawali namamu. Ini supaya gampang
dicek: jumlah komentar refleksi di 1 Issue harus sama dengan jumlah anggota kelompok itu.

**Isi refleksi minimal:**
- Bagian mana dari modul ini yang kamu kerjakan sendiri.
- Teknik OS/PDC wajib (lihat [§7](#teknik-operating-systems-wajib) /
  [§8](#teknik-parallel-distributed-computing-wajib)) mana yang paling susah dipahami atau
  diterapkan, dan kenapa.
- Kalau mengulang project ini, apa yang akan kamu lakukan berbeda.

**Deadline refleksi sama dengan deadline PR: Rabu, 7 Januari 2027, 23:59 WIB.**
