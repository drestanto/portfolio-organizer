# PDC-1 — Data Model & Core CRUD

**Tugas kelompok ini:** definisikan skema SQLite untuk `Activity`, `Participant`, `Result`
(lihat `SPEC.md` §4), bikin migrasi awal (tabel + `schema_version`), dan isi endpoint CRUD di
`app/routers/activities.py`.

## Yang harus diisi (`// TODO` / `# TODO`)
- `schema.sql` — definisi tabel `activities`, `participants`, `results`, kolom `schema_version`
  di tabel meta.
- `migrate.py` — fungsi `init_schema(conn)` yang membuat tabel kalau belum ada.
- `app/routers/activities.py` — isi semua endpoint CRUD (lihat `# TODO` di file itu).

## Definition of done
- `uvicorn app.main:app --reload` jalan tanpa error, tabel otomatis terbuat saat pertama kali run.
- Endpoint `/activities` bisa create/list/get/update/delete lewat `curl` atau Swagger UI
  (`/docs`).
- UUID dipakai sebagai primary key semua tabel (lihat SPEC.md §4 kenapa).
- Peserta (`Participant`) dengan `consent_minor = false` namanya di-mask jadi inisial saat
  dikembalikan lewat API.

Lihat juga `SPEC.md` §11 baris PDC-1.
