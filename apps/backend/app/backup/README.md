# PDC-10 — Backup & Schema Guard

**Tugas kelompok ini:**
1. Backup berkala folder `data/` ke `data/backups/` (misal snapshot sebelum operasi besar:
   import batch besar, import package).
2. Validasi `schema_version` tiap kali backend start: kalau versi di db lebih baru dari yang
   didukung kode saat ini, tolak dengan error jelas (`SCHEMA_TOO_NEW`) — jangan mencoba jalan
   dengan skema yang tidak dikenal (SPEC.md §9).

## Yang harus diisi
- `snapshot.py` — fungsi `create_backup(data_dir) -> str` (copy `library.db` + timestamp ke
  `data/backups/`), dan `prune_old_backups(data_dir, keep=5)` supaya backup tidak menumpuk
  tanpa batas.
- `schema_guard.py` — fungsi `check_schema_version(conn)` dipanggil saat startup
  (`app/main.py`), raise error jelas kalau versi tidak cocok.

## Definition of done
- Backend menolak start dengan pesan jelas kalau `schema_version` di db lebih besar dari yang
  didukung kode.
- Ada backup otomatis sebelum proses import package (PDC-9) dijalankan, supaya kalau ada bug
  masih bisa rollback manual.
