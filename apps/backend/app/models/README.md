# PDC-1 — Data Model & Core CRUD

Skema SQLite untuk `Activity`, `Participant`, `Result`, dan endpoint CRUD-nya. Modul paling
fundamental — hampir semua modul lain bergantung ke tabel `activities`.

## Yang sudah jalan (contoh, JANGAN dihapus)
- `app/db.py` — koneksi SQLite + WAL mode.
- `app/models/schema.sql` — tabel `meta`, `activities` sudah dibuat.
- `app/models/migrate.py` — `init_schema()` jalan otomatis saat backend start.
- `GET /activities` di `app/routers/activities.py` sudah query database asli (list kosong kalau
  belum ada data) — **ikuti pola ini** untuk endpoint lain.

## Langkah implementasi

### 1. Lengkapi schema (`schema.sql`)
```sql
CREATE TABLE IF NOT EXISTS participants (
    id TEXT PRIMARY KEY,
    activity_id TEXT NOT NULL REFERENCES activities(id),
    name TEXT NOT NULL,
    school TEXT,
    consent_minor INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS results (
    id TEXT PRIMARY KEY,
    participant_id TEXT NOT NULL REFERENCES participants(id),
    label TEXT NOT NULL,
    value TEXT
);
```

### 2. Isi endpoint CRUD di `app/routers/activities.py`
Ganti tiap `raise NotImplementedError(...)` — contoh untuk `create_activity`:
```python
@router.post("")
def create_activity(payload: ActivityIn):
    activity_id = str(uuid.uuid4())
    conn = get_connection()
    conn.execute(
        "INSERT INTO activities (id, type, title, date, description) VALUES (?, ?, ?, ?, ?)",
        (activity_id, payload.type, payload.title, payload.date, payload.description),
    )
    conn.commit()
    return {"id": activity_id, **payload.model_dump()}
```
Untuk `get_activity`/`update_activity`/`delete_activity`, pola serupa (SELECT/UPDATE/DELETE
by id). Pakai `fastapi.HTTPException(status_code=404, detail=...)` kalau id tidak ketemu.

### 3. Endpoint Participant/Result (baru, tambahkan di file yang sama atau `participants.py`)
```python
@router.post("/{activity_id}/participants")
def add_participant(activity_id: str, payload: ParticipantIn):
    # insert ke tabel participants, lalu kalau consent_minor == 0, mask nama di RESPONSE
    # (bukan di database -- data asli tetap disimpan utuh)
    ...

def mask_name(name: str) -> str:
    parts = name.split()
    return " ".join(f"{p[0]}." for p in parts if p)
```

### 4. Endpoint statistik ringkas (dibutuhkan OS-6 Dashboard)
```python
@router.get("/stats")
def get_stats():
    conn = get_connection()
    activity_count = conn.execute("SELECT COUNT(*) FROM activities").fetchone()[0]
    return {"activity_count": activity_count}  # tambahkan media_count setelah PDC-2 siap
```

## Definition of Done
- [ ] Tabel `participants` dan `results` dibuat dengan foreign key yang benar ke `activities`.
- [ ] `POST /activities`, `GET /activities/{id}`, `PUT /activities/{id}`,
      `DELETE /activities/{id}` semuanya berfungsi dan sudah dites manual (curl/Swagger UI).
- [ ] 404 yang jelas (bukan 500) kalau mengakses id yang tidak ada.
- [ ] `POST /activities/{id}/participants` menyimpan data lengkap di database, tapi response
      API mask nama jadi inisial kalau `consent_minor = false`.
- [ ] UUID dipakai konsisten sebagai primary key semua tabel baru (SPEC.md §4) — tidak ada
      auto-increment integer id.
- [ ] `GET /stats` mengembalikan angka yang benar sesuai isi database.
- [ ] Swagger UI (`/docs`) menampilkan semua endpoint di atas dengan contoh request/response
      yang bisa dicoba langsung dari browser.
- [ ] Sudah dites: delete 1 Activity yang punya Participant — didiskusikan & diputuskan dengan
      jelas (dokumentasikan keputusannya): participant ikut terhapus, atau activity tidak
      boleh dihapus kalau masih ada participant/media terkait.
