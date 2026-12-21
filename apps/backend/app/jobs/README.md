# PDC-7 — Job & Progress Infrastruktur

Modul generik dipakai SEMUA modul lain yang punya kerja panjang (PDC-2, PDC-6, PDC-8, PDC-9).
Ini modul infrastruktur — kualitasnya menentukan kemudahan kerja kelompok lain, jadi utamakan
API yang simpel dan jelas dulu daripada fitur canggih.

## Langkah implementasi

### 1. Tabel `jobs`
```sql
CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'queued',  -- queued|running|completed|failed|cancelled
    progress INTEGER NOT NULL DEFAULT 0,
    result TEXT,            -- JSON string
    error TEXT,              -- JSON string {code, message, details}
    cancel_requested INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

### 2. `manager.py`
```python
import json, uuid
from app.db import get_connection

def create_job(job_type: str) -> str:
    job_id = str(uuid.uuid4())
    conn = get_connection()
    conn.execute("INSERT INTO jobs (id, type) VALUES (?, ?)", (job_id, job_type))
    conn.commit()
    return job_id

def update_progress(job_id: str, percent: int, message: str | None = None) -> None:
    conn = get_connection()
    conn.execute("UPDATE jobs SET status = 'running', progress = ? WHERE id = ?", (percent, job_id))
    conn.commit()

def mark_completed(job_id: str, result: dict) -> None:
    conn = get_connection()
    conn.execute("UPDATE jobs SET status = 'completed', progress = 100, result = ? WHERE id = ?",
                  (json.dumps(result), job_id))
    conn.commit()

def mark_failed(job_id: str, error: dict) -> None:
    conn = get_connection()
    conn.execute("UPDATE jobs SET status = 'failed', error = ? WHERE id = ?", (json.dumps(error), job_id))
    conn.commit()

def get_job(job_id: str) -> dict:
    conn = get_connection()
    row = conn.execute("SELECT * FROM jobs WHERE id = ?", (job_id,)).fetchone()
    if not row:
        raise KeyError(job_id)  # mapping ke 404 di router.py
    data = dict(row)
    if data["result"]:
        data["result"] = json.loads(data["result"])
    if data["error"]:
        data["error"] = json.loads(data["error"])
    return data

def request_cancel(job_id: str) -> None:
    conn = get_connection()
    conn.execute("UPDATE jobs SET cancel_requested = 1 WHERE id = ?", (job_id,))
    conn.commit()

def is_cancel_requested(job_id: str) -> bool:
    conn = get_connection()
    row = conn.execute("SELECT cancel_requested FROM jobs WHERE id = ?", (job_id,)).fetchone()
    return bool(row and row[0])
```
Modul lain (PDC-2, PDC-6, dst) yang menjalankan loop proses banyak item wajib mengecek
`is_cancel_requested(job_id)` secara berkala di dalam loop mereka, dan berhenti + panggil
`mark_cancelled` kalau `True` — manager ini tidak bisa "membunuh paksa" proses yang jalan.

### 3. Endpoint (`router.py`, daftarkan di `app/main.py`)
```python
@router.get("/jobs/{job_id}")
def get_job_endpoint(job_id: str):
    try:
        return get_job(job_id)
    except KeyError:
        raise HTTPException(status_code=404, detail="Job tidak ditemukan")

@router.post("/jobs/{job_id}/cancel")
def cancel_job_endpoint(job_id: str):
    request_cancel(job_id)
    return {"status": "cancel_requested"}
```

Definition of Done untuk modul ini ada di GitHub Issue-nya masing-masing (lihat SPEC.md §11 untuk link issue tiap modul), bukan di file ini.
