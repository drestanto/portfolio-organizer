# PDC-7 — Job & Progress Infrastruktur

**Tugas kelompok ini:** modul generik yang dipakai SEMUA modul lain yang punya kerja panjang
(PDC-2 import, PDC-6 export PDF, PDC-8/PDC-9 transfer). Ini modul infrastruktur, bukan fitur
sendiri — kualitasnya menentukan kemudahan kerja kelompok lain.

Implementasikan pola job dari SPEC.md §6: `queued → running → completed | failed | cancelled`,
progress persen, error per-item, dan endpoint polling.

## Yang harus diisi
- `manager.py` — fungsi:
  - `create_job(job_type: str) -> str` (return job_id, status `queued`)
  - `update_progress(job_id, percent, message=None)`
  - `mark_completed(job_id, result)` / `mark_failed(job_id, error)` / `mark_cancelled(job_id)`
  - `get_job(job_id) -> dict`
  - `request_cancel(job_id)` — set flag supaya worker yang sedang jalan tahu harus berhenti
    (worker lain yang harus mengecek flag ini secara berkala, bukan manager yang membunuh paksa).
- `router.py` — endpoint `GET /jobs/{job_id}`, `POST /jobs/{job_id}/cancel`.
- Tabel `jobs` di `app/models/schema.sql` (koordinasi dengan PDC-1).

## Definition of done
- Modul lain (PDC-2, PDC-6, PDC-8, PDC-9) bisa `from app.jobs.manager import create_job, ...`
  tanpa perlu tahu detail penyimpanannya.
- Cancel job yang sedang `running` benar-benar menghentikan prosesnya dan membersihkan file
  sementara (SPEC.md §6) dalam waktu wajar (beberapa detik, tidak instan tidak apa-apa).
- 1 job yang sebagian item-nya gagal tetap berstatus `completed` dengan daftar error per-item,
  bukan `failed` total (SPEC.md §6).
