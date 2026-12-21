"""PDC-1: jalankan schema.sql dan pastikan meta.schema_version terisi."""
import sqlite3
from pathlib import Path

from app.db import SCHEMA_VERSION

SCHEMA_SQL_PATH = Path(__file__).parent / "schema.sql"


def init_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(SCHEMA_SQL_PATH.read_text())
    conn.execute(
        "INSERT OR IGNORE INTO meta (key, value) VALUES ('schema_version', ?)",
        (str(SCHEMA_VERSION),),
    )
    conn.commit()
    # TODO (PDC-10): tambahkan pengecekan di sini / di app/backup -- kalau value di db
    # lebih besar dari SCHEMA_VERSION saat ini, lempar error SCHEMA_TOO_NEW (lihat SPEC.md §4/§9).
