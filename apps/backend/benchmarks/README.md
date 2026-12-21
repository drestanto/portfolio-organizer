# PDC-11 — Benchmark & API Docs

**Tugas kelompok ini:** dua hal yang mendukung semua kelompok PDC lain.

## 1. Benchmark nyata
Semua kelompok PDC yang pakai process pool (PDC-2, PDC-3) wajib punya benchmark nyata
(SPEC.md §8). Tugas kelompok ini: siapkan harness benchmark yang dipakai bersama, supaya
hasilnya konsisten dan bisa dibandingkan lintas modul.

- `run_benchmark.py` — jalankan satu fungsi target (misal `ingest.pipeline.ingest_batch`) pada
  1, 2, dan 4 worker, dengan dataset dummy yang sama (jumlah file tetap, misal 200 foto dummy),
  ukur waktu, hitung speedup = waktu(1 core) / waktu(n core).
- Output: tabel/markdown di `benchmarks/results.md` yang diisi oleh masing-masing kelompok
  (PDC-2, PDC-3) setelah mereka selesai, pakai harness dari kelompok ini.

## 2. API docs
Jaga `docs/api/` tetap akurat — FastAPI sudah otomatis generate docs di `/docs` (Swagger UI),
tapi kelompok ini bertugas menulis ringkasan kontrak API (endpoint utama + contoh JSON request/
response) di `docs/api/README.md`, supaya kelas OS tidak perlu baca kode Python untuk tahu
kontraknya.

## Definition of done
- `run_benchmark.py` bisa dipanggil kelompok lain tanpa mereka perlu menulis ulang kode
  pengukuran waktu sendiri.
- `docs/api/README.md` berisi minimal 8 operasi utama dengan contoh JSON (SPEC.md mensyaratkan
  ini untuk kontrak ke front end).
