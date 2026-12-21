"""
Koneksi SQLite bersama untuk semua modul backend. Dipakai (dibaca saja, tidak diubah
skemanya) oleh PDC-2..PDC-11 lewat get_connection(). Skema tabel ada di app/models/
(tanggung jawab PDC-1) dan app/backup/ (tanggung jawab PDC-10 untuk schema_version check).

JANGAN hardcode path absolute di sini -- data/ selalu relatif terhadap root repo, supaya
folder data bisa dipindah ke komputer lain (lihat SPEC.md bagian 5).
"""
import os
import sqlite3
from pathlib import Path

# Override lewat env var PORTFOLIO_DATA_DIR dipakai test (tests/conftest.py) supaya test tidak
# menulis ke data/ asli. Jangan pakai env var ini di luar testing.
DATA_DIR = Path(os.environ.get("PORTFOLIO_DATA_DIR") or Path(__file__).resolve().parents[3] / "data")
DB_PATH = DATA_DIR / "library.db"

SCHEMA_VERSION = 1  # dinaikkan PDC-1/PDC-10 tiap kali skema berubah


def get_connection() -> sqlite3.Connection:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.execute("PRAGMA journal_mode=WAL;")  # wajib: single-writer + WAL, lihat SPEC.md §8
    conn.row_factory = sqlite3.Row
    return conn
