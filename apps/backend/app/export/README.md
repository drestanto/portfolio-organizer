# PDC-6 — PDF Export Engine

Render 1 `Portfolio` terkurasi jadi 1 file PDF, dipicu lewat Job (PDC-7) karena bisa lama.

## Langkah implementasi

### 1. Tambahkan dependency
```
# apps/backend/requirements.txt
reportlab
```

### 2. Renderer (`renderer.py`)
```python
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

def render_portfolio_to_pdf(portfolio_id: str, output_path: str, on_progress=None) -> None:
    portfolio = get_portfolio(portfolio_id)  # dari app.routers.portfolios (PDC-5)
    c = canvas.Canvas(output_path, pagesize=A4)
    total = len(portfolio["items"])
    for i, item in enumerate(portfolio["items"]):
        if item["ref_type"] == "story":
            c.drawString(50, 750, item["data"]["text"][:500])
        elif item["ref_type"] == "media":
            rendition_path = get_preview_path(item["ref_id"])  # dari PDC-3
            c.drawImage(rendition_path, 50, 300, width=500, preserveAspectRatio=True)
        c.showPage()
        if on_progress:
            on_progress(int((i + 1) / total * 100))
    c.save()
```

### 3. Endpoint async (`router.py`, daftarkan di `app/main.py`)
```python
@router.post("/pdf")
def export_pdf(payload: ExportIn):
    job_id = create_job("pdf_export")
    output_path = str(DATA_DIR / "exports" / f"{job_id}.pdf")
    # jalankan render_portfolio_to_pdf di thread/process terpisah, update_progress(job_id, ...)
    # lewat callback on_progress, mark_completed(job_id, {"path": output_path}) setelah selesai
    return {"job_id": job_id}
```

## Definition of Done
- [ ] Export Portfolio 10+ item (campuran foto + story) menghasilkan 1 file PDF yang valid dan
      bisa dibuka di PDF reader biasa.
- [ ] Endpoint `/export/pdf` membalas `202 {job_id}` segera, tidak menunggu render selesai.
- [ ] Progress job naik bertahap seiring halaman yang selesai dirender (bukan loncat 0%→100%).
- [ ] Render PDF tidak memblokir request lain ke backend selagi berjalan (tes: panggil
      `GET /activities` selagi export jalan, harus tetap cepat merespons).
- [ ] Portfolio kosong (0 item) ditolak dengan error jelas sebelum job dibuat, bukan
      menghasilkan PDF kosong tanpa penjelasan.
- [ ] Foto yang dipakai di PDF adalah rendition `print`/`preview` (resolusi cukup untuk print),
      bukan `thumbnail` yang pecah kalau diperbesar.
- [ ] File PDF hasil export disimpan di folder yang jelas (`data/exports/`) dan pathnya
      dikembalikan lewat `GET /jobs/{id}` setelah selesai.
