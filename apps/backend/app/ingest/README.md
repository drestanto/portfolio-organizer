# PDC-2 — Ingest & Dedup Media

**Tugas kelompok ini:** proses file media yang baru diimport — hitung `sha256` untuk deteksi
duplikat, baca metadata EXIF dasar (tanggal, dimensi), simpan original ke
`data/media/originals/<hash-prefix>/`, catat baris `Media` baru. Ini yang dipakai modul OS-2
(Import Media & Progress) lewat Job (PDC-7).

**Teknik wajib (SPEC.md §8):** gunakan **process pool / data parallelism** — hitung hash &
baca metadata banyak file sekaligus secara paralel, bukan satu-satu berurutan. Wajib ada
benchmark nyata (kerja sama dengan PDC-11): jalankan di 1, 2, 4 core, laporkan speedup terukur.

## Yang harus diisi
- `hasher.py` — fungsi `hash_file(path) -> str` (sha256) dan `is_duplicate(hash, conn) -> bool`.
- `pipeline.py` — fungsi `ingest_batch(file_paths, activity_id) -> JobResult` yang memakai
  `multiprocessing.Pool` untuk memproses banyak file sekaligus, lalu melapor progress ke modul
  Job (PDC-7).

## Definition of done
- Import 200 file sekaligus tidak menduplikasi file yang sama (hash sama) — file kedua ditandai
  duplikat, bukan disimpan ulang.
- Ada laporan benchmark (file markdown/CSV) speedup 1 vs 2 vs 4 core untuk batch 100+ file.
- Original tidak pernah ditimpa/diubah setelah masuk (lihat SPEC.md §5).
