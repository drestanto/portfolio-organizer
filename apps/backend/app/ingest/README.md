# PDC-2 — Ingest & Dedup Media

Proses file media yang baru diimport: hitung `sha256`, deteksi duplikat, baca metadata dasar,
simpan original. Dipakai modul OS-2 (Import Media) lewat Job (PDC-7). **Teknik wajib: process
pool / data parallelism** (SPEC.md §8), dengan benchmark nyata.

## Langkah implementasi

### 1. Tabel `media` (tambahkan ke `app/models/schema.sql`, koordinasi dengan PDC-1)
```sql
CREATE TABLE IF NOT EXISTS media (
    id TEXT PRIMARY KEY,
    activity_id TEXT NOT NULL REFERENCES activities(id),
    sha256 TEXT NOT NULL UNIQUE,
    original_path TEXT NOT NULL,
    mime_type TEXT,
    taken_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

### 2. Hashing (`hasher.py`)
```python
def hash_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

def is_duplicate(file_hash: str, conn: sqlite3.Connection) -> bool:
    row = conn.execute("SELECT 1 FROM media WHERE sha256 = ?", (file_hash,)).fetchone()
    return row is not None
```

### 3. Pipeline paralel (`pipeline.py`)
```python
from multiprocessing import Pool
import shutil, uuid
from pathlib import Path

def _process_one_file(path: str) -> dict:
    file_hash = hash_file(path)
    return {"path": path, "hash": file_hash}

def ingest_batch(file_paths: list[str], activity_id: str, workers: int = 4) -> dict:
    with Pool(workers) as pool:
        results = pool.map(_process_one_file, file_paths)

    conn = get_connection()
    success, duplicate, failed = 0, 0, []
    for r in results:
        if is_duplicate(r["hash"], conn):
            duplicate += 1
            continue
        media_id = str(uuid.uuid4())
        dest_dir = DATA_DIR / "media" / "originals" / r["hash"][:2]
        dest_dir.mkdir(parents=True, exist_ok=True)
        dest_path = dest_dir / Path(r["path"]).name
        shutil.copy2(r["path"], dest_path)
        conn.execute(
            "INSERT INTO media (id, activity_id, sha256, original_path) VALUES (?, ?, ?, ?)",
            (media_id, activity_id, r["hash"], str(dest_path)),
        )
        success += 1
    conn.commit()
    return {"success": success, "duplicate": duplicate, "failed": failed}
```
Hubungkan dengan Job (PDC-7): panggil `create_job(...)` di awal, `update_progress(...)` tiap
beberapa file (bagi `file_paths` jadi chunk kecil kalau mau progress lebih granular daripada
"semua atau tidak sama sekali" dari `pool.map`), `mark_completed(...)` di akhir.

### 4. Endpoint (buat `router.py` baru, daftarkan di `app/main.py`)
```python
@router.post("/import")
def import_media(payload: ImportIn):
    job_id = create_job("media_import")
    # jalankan ingest_batch di background thread/process terpisah supaya request ini
    # langsung balas 202, tidak menunggu proses selesai (lihat SPEC.md §6)
    return {"job_id": job_id}
```

### 5. Benchmark (kerja sama PDC-11)
Pakai `apps/backend/benchmarks/run_benchmark.py` punya PDC-11 untuk mengukur `ingest_batch`
pada 1, 2, 4 worker dengan dataset dummy yang sama (misal 100 foto ~2MB masing-masing). Catat
hasilnya di `benchmarks/results.md`.

## Definition of Done
- [ ] Tabel `media` dibuat dengan constraint `UNIQUE` di `sha256`.
- [ ] Import 200 file yang mengandung beberapa file identik → file duplikat terdeteksi dan
      tidak disimpan ulang (dibuktikan: jumlah baris `media` lebih sedikit dari jumlah file).
- [ ] Hashing memakai `multiprocessing.Pool`, bukan loop sekuensial satu-satu.
- [ ] Original tidak pernah ditimpa/diubah setelah masuk ke `media/originals/`.
- [ ] Endpoint `/media/import` membalas `202 {job_id}` dalam waktu singkat, tidak menunggu
      proses ingest selesai.
- [ ] Progress job terlihat naik bertahap (bukan loncat dari 0% ke 100%) lewat `GET /jobs/{id}`.
- [ ] 1 file korup di tengah batch tidak menggagalkan seluruh batch — dicatat sebagai error
      per-file, job tetap `completed`.
- [ ] Ada laporan benchmark nyata (bukan cuma rumus Amdahl) speedup 1 vs 2 vs 4 core, disimpan
      di `benchmarks/results.md`, dengan kesimpulan singkat kenapa speedup-nya segitu (atau
      kenapa tidak linear).
