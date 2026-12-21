# PDC-10 — Backup & Schema Guard

1. Backup berkala folder `data/` sebelum operasi besar (import batch besar, import package).
2. Validasi `schema_version` tiap backend start: tolak dengan error jelas (`SCHEMA_TOO_NEW`)
   kalau versi di db lebih baru dari yang didukung kode (SPEC.md §9).

## Langkah implementasi

### 1. Backup (`snapshot.py`)
```python
import shutil, time
from pathlib import Path
from app.db import DATA_DIR, DB_PATH

def create_backup(data_dir: str = str(DATA_DIR)) -> str:
    backups_dir = Path(data_dir) / "backups"
    backups_dir.mkdir(parents=True, exist_ok=True)
    timestamp = time.strftime("%Y%m%d-%H%M%S")
    dest = backups_dir / f"library-{timestamp}.db"
    shutil.copy2(DB_PATH, dest)
    return str(dest)

def prune_old_backups(data_dir: str = str(DATA_DIR), keep: int = 5) -> None:
    backups_dir = Path(data_dir) / "backups"
    files = sorted(backups_dir.glob("library-*.db"), key=lambda p: p.stat().st_mtime, reverse=True)
    for old_file in files[keep:]:
        old_file.unlink()
```
Panggil `create_backup()` di awal `swap_in` (PDC-9) dan sebelum `ingest_batch` besar (PDC-2)
kalau jumlah file di atas suatu ambang (misal >100 file).

### 2. Schema guard (`schema_guard.py`)
```python
class SchemaTooNewError(Exception):
    pass

def check_schema_version(conn) -> None:
    row = conn.execute("SELECT value FROM meta WHERE key = 'schema_version'").fetchone()
    db_version = int(row[0]) if row else 0
    from app.db import SCHEMA_VERSION
    if db_version > SCHEMA_VERSION:
        raise SchemaTooNewError(
            f"Database ini dibuat oleh versi aplikasi yang lebih baru (schema {db_version}), "
            f"versi backend ini cuma mendukung sampai schema {SCHEMA_VERSION}."
        )
```
Panggil `check_schema_version(get_connection())` di `app/main.py` saat startup (sebelum
`init_schema` dari PDC-1), dan tangkap `SchemaTooNewError` di exception handler supaya
backend berhenti dengan pesan jelas, bukan error random.

## Definition of Done
- [ ] `create_backup()` menghasilkan file snapshot `library.db` di `data/backups/` dengan nama
      bertimestamp.
- [ ] `prune_old_backups()` menjaga maksimal 5 backup terakhir, yang lama otomatis dihapus.
- [ ] Backup otomatis terjadi sebelum `swap_in` (PDC-9) dijalankan.
- [ ] Backend yang dijalankan dengan db bikinan versi lebih baru (simulasikan: ubah
      `schema_version` di `meta` jadi angka besar manual) menolak start dengan pesan
      `SCHEMA_TOO_NEW` yang jelas, bukan crash traceback yang membingungkan.
- [ ] Backend dengan db versi sama/lebih lama tetap start normal seperti biasa.
- [ ] Dokumentasikan (komentar/README) cara manual restore dari backup kalau terjadi masalah,
      untuk dipakai staff CASIO atau mentor kalau ada insiden data.
