# PDC-4 — Search & Indexing

Index `Activity`/`Story`/`Participant` pakai SQLite FTS5, sediakan `GET /search`. **Teknik
wajib: FTS5 indexing — search itu sendiri sengaja TIDAK diparalelkan** (SPEC.md §8). Jelaskan
di laporan kelompok kenapa index yang baik sudah cukup, tanpa perlu paralelisasi tambahan.

## Langkah implementasi

### 1. Virtual table FTS5 (`index.py`)
```python
def ensure_fts_index(conn):
    conn.executescript("""
        CREATE VIRTUAL TABLE IF NOT EXISTS activities_fts USING fts5(
            title, description, content='activities', content_rowid='rowid'
        );
        CREATE TRIGGER IF NOT EXISTS activities_ai AFTER INSERT ON activities BEGIN
            INSERT INTO activities_fts(rowid, title, description)
            VALUES (new.rowid, new.title, new.description);
        END;
        CREATE TRIGGER IF NOT EXISTS activities_au AFTER UPDATE ON activities BEGIN
            UPDATE activities_fts SET title = new.title, description = new.description
            WHERE rowid = new.rowid;
        END;
    """)
```
Trigger sinkronisasi otomatis dipilih di sini karena lebih sederhana daripada rebuild manual
tiap kali ada perubahan — kalau tim ini memilih pendekatan beda, jelaskan alasannya.

Lakukan pola serupa untuk `stories_fts` (setelah PDC-5 bikin tabel `stories`) dan
`participants_fts`.

### 2. Query search
```python
def search(conn, query: str) -> list[dict]:
    rows = conn.execute("""
        SELECT a.id, a.title, 'activity' AS type, bm25(activities_fts) AS rank
        FROM activities_fts
        JOIN activities a ON a.rowid = activities_fts.rowid
        WHERE activities_fts MATCH ?
        ORDER BY rank
        LIMIT 20
    """, (query,)).fetchall()
    # TODO: UNION dengan hasil dari stories_fts & participants_fts, urutkan gabungan by rank
    return [dict(r) for r in rows]
```

### 3. Endpoint (`router.py`, daftarkan di `app/main.py`)
```python
@router.get("/search")
def search_endpoint(q: str):
    return {"results": search(get_connection(), q)}
```

Definition of Done untuk modul ini ada di GitHub Issue-nya masing-masing (lihat SPEC.md §11 untuk link issue tiap modul), bukan di file ini.
