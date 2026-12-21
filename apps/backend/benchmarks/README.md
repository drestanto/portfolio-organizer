# PDC-11 — Benchmark & API Docs

Dua tugas yang mendukung semua kelompok PDC lain: harness benchmark bersama, dan menjaga
dokumentasi kontrak API (`docs/api/README.md`) tetap akurat.

## Langkah implementasi

### 1. Harness benchmark (`run_benchmark.py`)
```python
import time
from multiprocessing import Pool

def measure_speedup(target_fn, dataset: list, worker_counts=(1, 2, 4)) -> dict:
    results = {}
    baseline = None
    for n in worker_counts:
        start = time.perf_counter()
        target_fn(dataset, workers=n)
        elapsed = time.perf_counter() - start
        if baseline is None:
            baseline = elapsed
        results[n] = {"seconds": round(elapsed, 3), "speedup": round(baseline / elapsed, 2)}
    return results
```
Kelompok PDC-2/PDC-3 memanggil ini dengan fungsi `ingest_batch`/`generate_renditions` mereka
(fungsi target harus menerima parameter `workers`) dan dataset dummy yang konsisten (misal 100
foto ~2MB, disiapkan sekali, dipakai ulang untuk tiap run supaya adil).

### 2. Laporan hasil (`results.md`, buat baru di folder ini)
Format tabel per modul:
```
## PDC-2 — Ingest & Dedup (100 foto, masing-masing ~2MB)
| Workers | Waktu (detik) | Speedup |
|---|---|---|
| 1 | 12.4 | 1.0x |
| 2 | 6.8  | 1.8x |
| 4 | 4.1  | 3.0x |

Kesimpulan: speedup mendekati linear sampai 4 core karena kerja (hashing+copy file) didominasi
I/O dan CPU per file independen, overhead proses kecil dibanding waktu kerja tiap file.
```

### 3. API docs (`docs/api/README.md`)
Setelah tiap modul (PDC-1, 2, 4, 5, 6, 8, 9) menyelesaikan endpoint-nya, isi 1 baris tabel +
1 contoh request/response JSON per operasi. Contoh:
```
### POST /activities
Request: `{"type": "training", "title": "Pelatihan Guru", "date": "2026-03-01"}`
Response (201): `{"id": "uuid-...", "type": "training", "title": "Pelatihan Guru", "date": "2026-03-01"}`
```

## Definition of Done
- [ ] `measure_speedup()` bisa dipanggil modul lain tanpa mereka menulis ulang kode pengukuran
      waktu sendiri.
- [ ] `benchmarks/results.md` berisi hasil nyata (bukan dikarang) untuk minimal PDC-2 dan PDC-3,
      masing-masing dengan kesimpulan singkat kenapa speedup-nya segitu.
- [ ] `docs/api/README.md` berisi minimal 8 operasi dengan contoh JSON request & response nyata
      (hasil tes beneran, bukan tebakan), sesuai SPEC.md §8 yang mensyaratkan ini untuk kontrak
      ke front end.
- [ ] Dokumentasi API dan behavior Swagger UI (`/docs`) tidak bertentangan satu sama lain —
      cek ulang setelah modul lain selesai, karena endpoint mereka bisa berubah.
- [ ] Ada 1 bagian khusus di `docs/api/README.md` yang menjelaskan format error standar
      (`{code, message, details}`) dan pola job panjang (`202 {job_id}` + polling), supaya
      kelompok OS tidak perlu baca kode Python untuk paham pola ini.
