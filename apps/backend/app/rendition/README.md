# PDC-3 — Rendition Pipeline

Generate `thumbnail`/`preview`/`print` dari tiap `Media` original, paralel. Rendition harus
selalu bisa dibangun ulang dari original kapan saja. **Teknik wajib: process pool** (sama
seperti PDC-2, SPEC.md §8).

## Langkah implementasi

### 1. Tabel `renditions`
```sql
CREATE TABLE IF NOT EXISTS renditions (
    id TEXT PRIMARY KEY,
    media_id TEXT NOT NULL REFERENCES media(id),
    tier TEXT NOT NULL,          -- 'thumbnail' | 'preview' | 'print'
    path TEXT NOT NULL,
    generated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

### 2. Generator (`generator.py`)
```python
from PIL import Image

RENDITION_SPECS = {"thumbnail": 256, "preview": 1920, "print": 1920}

def generate_renditions(media_path: str, media_id: str) -> dict:
    out_paths = {}
    img = Image.open(media_path).convert("RGB")
    for tier, max_dim in RENDITION_SPECS.items():
        copy = img.copy()
        copy.thumbnail((max_dim, max_dim))
        dest = DATA_DIR / "media" / "renditions" / tier / f"{media_id}.jpg"
        dest.parent.mkdir(parents=True, exist_ok=True)
        copy.save(dest, "JPEG", quality=85)
        out_paths[tier] = str(dest)
    return out_paths
```
Untuk video: ambil 1 frame representatif (contoh pakai `ffmpeg` lewat `subprocess`, atau
library Python seperti `opencv-python` kalau tim lebih familiar itu) untuk dijadikan
thumbnail/preview, jelaskan pilihannya di sini kalau diganti dari contoh ini.

### 3. Jalankan paralel untuk banyak Media sekaligus
```python
from multiprocessing import Pool

def generate_batch(media_rows: list[dict], workers: int = 4):
    with Pool(workers) as pool:
        pool.starmap(generate_renditions, [(m["original_path"], m["id"]) for m in media_rows])
    # setelah selesai, INSERT semua baris ke tabel renditions
```

### 4. Rebuild massal (`rebuild.py`)
```python
def rebuild_all_renditions(conn):
    media_rows = conn.execute("SELECT * FROM media").fetchall()
    generate_batch([dict(r) for r in media_rows])
```
Berguna kalau target resolusi rendition berubah, atau sebagian file rendition hilang/korup.

## Definition of Done
- [ ] Tabel `renditions` dibuat, 1 baris per tier per media.
- [ ] 1 foto menghasilkan 3 file rendition fisik di `data/media/renditions/<tier>/`.
- [ ] Ukuran rendition sesuai target: thumbnail ≤256px, preview/print ≤1920px, JPEG quality 85.
- [ ] Generate rendition 100+ foto berjalan paralel (`multiprocessing.Pool`), bukan satu-satu.
- [ ] Progress job terlihat (terintegrasi dengan Job PDC-7) saat generate batch besar.
- [ ] `rebuild_all_renditions` berhasil membangun ulang semua rendition dari nol tanpa
      menyentuh file original sama sekali.
- [ ] Video minimal menghasilkan 1 thumbnail frame yang representatif (bukan placeholder/ikon
      generik untuk semua video).
- [ ] Ada laporan benchmark speedup 1/2/4 core untuk generate rendition batch besar (kerja sama
      PDC-11), konsisten formatnya dengan laporan PDC-2.
