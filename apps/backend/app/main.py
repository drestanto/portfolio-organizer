"""
Entry point FastAPI. Menggabungkan semua router modul. JANGAN taruh logic bisnis di sini --
logic masing-masing modul ada di foldernya sendiri (app/routers, app/ingest, dst).

Jalankan dengan: uvicorn app.main:app --reload
"""
from fastapi import FastAPI

from app.routers import activities, portfolios

app = FastAPI(title="Portfolio Organizer — Backend", version="0.1.0")

app.include_router(activities.router)
app.include_router(portfolios.router)
# TODO (modul lain): daftarkan router modulmu di sini kalau bikin router baru,
# contoh: dari app.search import router sebagai search_router, lalu app.include_router(search_router)


@app.get("/health")
def health():
    """Dipakai BFF untuk cek backend masih hidup (lihat SPEC.md §6 soal backend mati total)."""
    return {"status": "ok"}
