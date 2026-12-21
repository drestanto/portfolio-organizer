"""PDC-4: index FTS5. Lihat README.md untuk tugas lengkap."""
import sqlite3


def ensure_fts_index(conn: sqlite3.Connection) -> None:
    """TODO (PDC-4): CREATE VIRTUAL TABLE IF NOT EXISTS activities_fts USING fts5(title,
    description, content='activities', content_rowid='rowid'); + trigger sinkronisasi, ATAU
    rebuild manual -- jelaskan pilihan di README."""
    raise NotImplementedError


def search(conn: sqlite3.Connection, query: str) -> list[dict]:
    """TODO (PDC-4): query FTS5, gabungkan hasil Activity/Story/Participant, urutkan by
    relevance (bm25() dari FTS5)."""
    raise NotImplementedError
