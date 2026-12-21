# API Contract — Portfolio Organizer

Dijaga oleh kelompok **PDC-11**. Ringkasan kontrak API backend (kelas PDC) yang dipanggil BFF
(kelas OS). Detail teknis lengkap (tipe field, validasi) ada di Swagger UI backend: jalankan
backend lalu buka `http://127.0.0.1:8000/docs`.

Lihat `SPEC.md` §6 untuk pola umum job panjang & format error yang berlaku di SEMUA endpoint.

## Daftar operasi utama (isi oleh PDC-11 setelah modul lain selesai, minimal 8 operasi)

| Operasi | Method & Path | Modul pemilik | Status |
|---|---|---|---|
| Buat activity | `POST /activities` | PDC-1 | TODO: contoh JSON |
| List activity | `GET /activities` | PDC-1 | TODO: contoh JSON |
| Import media (async) | `POST /media/import` | PDC-2 | TODO: contoh JSON |
| Cek status job | `GET /jobs/{id}` | PDC-7 | TODO: contoh JSON |
| Search | `GET /search?q=` | PDC-4 | TODO: contoh JSON |
| Buat & isi portfolio | `POST /portfolios`, `POST /portfolios/{id}/items` | PDC-5 | TODO: contoh JSON |
| Export PDF (async) | `POST /export/pdf` | PDC-6 | TODO: contoh JSON |
| Export package (async) | `POST /transfer/export` | PDC-8 | TODO: contoh JSON |
| Import package (async) | `POST /transfer/import` | PDC-9 | TODO: contoh JSON |

**TODO (PDC-11):** lengkapi tiap baris dengan 1 contoh request JSON + response JSON, setelah
modul terkait (PDC-1, 2, 4, 5, 6, 8, 9) selesai mengimplementasikan endpoint-nya.
