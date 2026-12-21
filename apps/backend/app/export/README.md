# PDC-6 — PDF Export Engine

**Tugas kelompok ini:** render 1 `Portfolio` terkurasi (dari PDC-5) jadi 1 file PDF, dipicu lewat
Job (PDC-7) karena bisa lama untuk portfolio besar.

Ide: generate PDF per halaman bisa dipecah (mirip map-reduce) kalau mau dipercepat untuk
portfolio besar — opsional, jelaskan di laporan kalau diterapkan.

## Yang harus diisi
- `renderer.py` — fungsi `render_portfolio_to_pdf(portfolio_id, output_path) -> None`, pakai
  library PDF pilihan kelompok (misal `reportlab` atau `weasyprint` — tambahkan ke
  `requirements.txt` kalau belum ada).
- `router.py` — endpoint `POST /export/pdf` (`{portfolio_id}`) yang membuat Job dan memanggil
  renderer secara async, balas `202 {job_id}` (pola job panjang, SPEC.md §6).

## Definition of done
- Export Portfolio berisi 10+ item (campuran foto + teks cerita) jadi 1 PDF yang bisa dibuka
  normal, tanpa membekukan backend untuk request lain selama proses render berjalan.
- Progress job terlihat lewat `/jobs/{id}` selama render berlangsung.
