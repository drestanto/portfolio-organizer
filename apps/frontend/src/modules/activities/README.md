# OS-1 — Manajemen Aktivitas

**Tugas kelompok ini:** layar list, tambah, dan edit `Activity` (+ Participant/Result di
dalamnya). Ini layar pertama yang dibuka staff CASIO setelah app kosong — harus jelas dan
simpel.

Bagian BFF-nya ada di `apps/bff/src/routes/activities.js` (kelompok yang sama mengerjakan
keduanya).

## Yang harus diisi
- `index.js` — `mount(container)` yang render: daftar Activity (tabel/kartu), tombol "Tambah
  Aktivitas" (form: type, title, date, description), tombol edit per baris.
- Daftarkan modul ini di `apps/frontend/src/router.js` (`modules["activities"]`).
- Isi `# TODO` di `apps/bff/src/routes/activities.js`.

## Definition of done
- Dari layar kosong, bisa tambah Activity baru, muncul di list, bisa diedit.
- Loading state terlihat saat menunggu BFF (tidak freeze UI — SPEC.md §7 poin 1).
