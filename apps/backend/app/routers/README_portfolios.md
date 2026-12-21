# PDC-5 — Portfolio & Story API

CRUD `Portfolio`, `PortfolioItem` (sudah ada file `portfolios.py`), dan `Story` (buat file
baru `story.py`). `PortfolioItem` **mereferensikan** Activity/Media/Story, bukan menduplikasi
datanya (SPEC.md §4).

## Langkah implementasi

### 1. Tabel (tambahkan ke `schema.sql`, koordinasi PDC-1)
```sql
CREATE TABLE IF NOT EXISTS stories (
    id TEXT PRIMARY KEY,
    activity_id TEXT NOT NULL REFERENCES activities(id),
    text TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS portfolios (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS portfolio_items (
    id TEXT PRIMARY KEY,
    portfolio_id TEXT NOT NULL REFERENCES portfolios(id),
    ref_type TEXT NOT NULL,   -- 'activity' | 'media' | 'story'
    ref_id TEXT NOT NULL,
    item_order INTEGER NOT NULL
);
```

### 2. Isi `portfolios.py`
```python
@router.post("")
def create_portfolio(payload: PortfolioIn):
    portfolio_id = str(uuid.uuid4())
    conn = get_connection()
    conn.execute("INSERT INTO portfolios (id, title) VALUES (?, ?)", (portfolio_id, payload.title))
    conn.commit()
    return {"id": portfolio_id, "title": payload.title}

@router.get("/{portfolio_id}")
def get_portfolio(portfolio_id: str):
    conn = get_connection()
    items = conn.execute(
        "SELECT * FROM portfolio_items WHERE portfolio_id = ? ORDER BY item_order", (portfolio_id,)
    ).fetchall()
    resolved = [resolve_item(dict(i), conn) for i in items]  # lihat helper di bawah
    return {"id": portfolio_id, "items": resolved}

def resolve_item(item: dict, conn) -> dict:
    table = {"activity": "activities", "media": "media", "story": "stories"}[item["ref_type"]]
    row = conn.execute(f"SELECT * FROM {table} WHERE id = ?", (item["ref_id"],)).fetchone()
    return {**item, "data": dict(row) if row else None}
```

### 3. `story.py` baru (daftarkan router-nya di `app/main.py`)
```python
@router.put("/stories/{activity_id}")
def upsert_story(activity_id: str, payload: StoryIn):
    conn = get_connection()
    existing = conn.execute("SELECT id FROM stories WHERE activity_id = ?", (activity_id,)).fetchone()
    if existing:
        conn.execute("UPDATE stories SET text = ?, updated_at = datetime('now') WHERE activity_id = ?",
                      (payload.text, activity_id))
    else:
        conn.execute("INSERT INTO stories (id, activity_id, text) VALUES (?, ?, ?)",
                      (str(uuid.uuid4()), activity_id, payload.text))
    conn.commit()
    return {"activity_id": activity_id, "text": payload.text}
```

## Definition of Done
- [ ] Tabel `stories`, `portfolios`, `portfolio_items` dibuat dengan relasi yang benar.
- [ ] `POST /portfolios` membuat Portfolio baru dengan judul.
- [ ] `POST /portfolios/{id}/items` menambah item, `DELETE .../items/{itemId}` menghapusnya.
- [ ] `GET /portfolios/{id}` mengembalikan semua item SUDAH ter-resolve isinya (data Activity/
      Media/Story penuh, bukan cuma `ref_id` mentah).
- [ ] Mengedit Activity yang direferensikan sebuah Portfolio otomatis membuat
      `GET /portfolios/{id}` menampilkan data terbaru (karena referensi, bukan copy — buktikan
      dengan tes manual: edit title Activity, lihat Portfolio ikut berubah).
- [ ] Menghapus item dari Portfolio tidak menghapus Activity/Media/Story aslinya.
- [ ] `PUT /stories/{activity_id}` berhasil create maupun update (upsert) tanpa duplikat baris.
- [ ] Urutan item (`item_order`) tersimpan dan konsisten saat Portfolio dibuka ulang.
