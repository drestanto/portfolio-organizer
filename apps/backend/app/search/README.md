# PDC-4 — Search & Indexing

**Tugas kelompok ini:** index `Activity`/`Story`/`Participant` pakai SQLite FTS5, dan sediakan
endpoint `/search`.

**Teknik wajib (SPEC.md §8):** gunakan FTS5 indexing. Pencarian itu sendiri **sengaja tidak
diparalelkan** — tulis di README/laporan kelompok kenapa index yang baik sudah cukup cepat untuk
skala 30.000 media (SPEC.md §2), tanpa perlu paralelisasi tambahan. Ini bagian dari nilai analisis
kalian, bukan cuma kode.

## Yang harus diisi
- `index.py` — buat virtual table FTS5 (`activities_fts`, dst) dan fungsi untuk sinkronisasi saat
  Activity/Story berubah (trigger SQL atau update manual setelah tiap write — pilih salah satu
  dan jelaskan alasannya).
- `router.py` — endpoint `GET /search?q=...` yang query FTS5 dan kembalikan hasil gabungan lintas
  Activity/Story/Participant dengan tipe masing-masing hasil.

## Definition of done
- Search sebuah kata kunci (misal nama sekolah) mengembalikan Activity yang relevan dalam < 200ms
  untuk data dummy ~300 Activity / ~1000 Participant.
- ada laporan singkat alasan kenapa search tidak diparalelkan (SPEC.md §8).
