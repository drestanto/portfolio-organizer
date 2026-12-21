# PDC-5 — Portfolio & Story API

**Tugas kelompok ini:** isi `portfolios.py` (endpoint CRUD Portfolio + PortfolioItem) dan buat
`story.py` di folder ini untuk CRUD `Story` (narasi per Activity). Lihat SPEC.md §4 untuk model
data `Portfolio`, `PortfolioItem`, `Story`.

Kuncinya: `PortfolioItem` **mereferensikan** Activity/Media/Story yang sudah ada, bukan
menduplikasi datanya. Jadi kalau Activity aslinya diedit (modul PDC-1), portfolio yang
mereferensikannya otomatis ikut ter-update tanpa sinkronisasi manual.

## Yang harus diisi
- Tabel `portfolios`, `portfolio_items`, `stories` di `app/models/schema.sql` (koordinasi
  dengan PDC-1, jangan ubah tabel activities/participants).
- Semua `# TODO` di `portfolios.py`.
- `story.py` baru: endpoint CRUD `/stories` terhubung ke `activity_id`.

## Definition of done
- Bisa bikin 1 Portfolio, tambah beberapa item campuran (activity+media+story), lalu
  `GET /portfolios/{id}` mengembalikan semua item sudah ter-resolve isinya, berurutan sesuai
  `order`.
