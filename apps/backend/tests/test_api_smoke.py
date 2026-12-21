"""
Automation test untuk backend: panggil tiap endpoint yang disebutkan di SPEC.md, catat status
code dan waktu respons, dan laporkan ke tests/timing_report.md.

Endpoint yang modulnya belum diimplementasikan (masih TODO) boleh balas 501 (format error
standar SPEC.md §6) atau 404 (router-nya belum didaftarkan di app/main.py) -- itu wajar di
tahap awal dan TIDAK dianggap gagal oleh test ini. Yang dianggap GAGAL cuma crash murni (500)
atau endpoint yang hang/timeout, karena itu artinya ada bug nyata, bukan "belum selesai".

Jalankan: cd apps/backend && pytest tests/ -v
Laporan waktu: apps/backend/tests/timing_report.md (dibuat ulang tiap kali test dijalankan).
"""
import time
from pathlib import Path

import pytest

TIMING_LOG: list[dict] = []

# (nama modul, method, path, json body) -- daftar ini mengikuti kontrak endpoint di SPEC.md.
# Tambahkan baris baru di sini begitu modul lain mendaftarkan endpoint baru di app/main.py.
ENDPOINTS = [
    ("infra", "GET", "/health", None),
    ("PDC-1", "GET", "/activities", None),
    ("PDC-1", "POST", "/activities", {"type": "training", "title": "Tes Otomatis", "date": "2026-01-01"}),
    ("PDC-1", "GET", "/activities/00000000-0000-0000-0000-000000000000", None),
    ("PDC-1", "PUT", "/activities/00000000-0000-0000-0000-000000000000", {"type": "training", "title": "x", "date": "2026-01-01"}),
    ("PDC-1", "DELETE", "/activities/00000000-0000-0000-0000-000000000000", None),
    ("PDC-5", "POST", "/portfolios", {"title": "Tes Otomatis"}),
    ("PDC-5", "GET", "/portfolios/00000000-0000-0000-0000-000000000000", None),
    ("PDC-5", "POST", "/portfolios/00000000-0000-0000-0000-000000000000/items", {"ref_type": "activity", "ref_id": "x", "order": 1}),
    ("PDC-5", "DELETE", "/portfolios/00000000-0000-0000-0000-000000000000/items/00000000-0000-0000-0000-000000000000", None),
    ("PDC-7", "GET", "/jobs/00000000-0000-0000-0000-000000000000", None),
    ("PDC-7", "POST", "/jobs/00000000-0000-0000-0000-000000000000/cancel", None),
    ("PDC-2", "POST", "/media/import", {"activity_id": "x", "files": []}),
    ("PDC-4", "GET", "/search?q=test", None),
    ("PDC-6", "POST", "/export/pdf", {"portfolio_id": "x"}),
    ("PDC-8", "POST", "/transfer/export", {}),
    ("PDC-9", "POST", "/transfer/import", {}),
]

# Status yang dianggap "belum selesai tapi sehat", bukan kegagalan test.
ACCEPTABLE_NOT_DONE = {404, 501}


@pytest.mark.parametrize("module,method,path,body", ENDPOINTS, ids=[f"{m}:{meth} {p}" for m, meth, p, _ in ENDPOINTS])
def test_endpoint_does_not_crash(client, module, method, path, body):
    start = time.perf_counter()
    response = client.request(method, path, json=body)
    elapsed_ms = (time.perf_counter() - start) * 1000

    TIMING_LOG.append(
        {
            "module": module,
            "method": method,
            "path": path,
            "status": response.status_code,
            "elapsed_ms": round(elapsed_ms, 2),
        }
    )

    assert response.status_code < 500 or response.status_code in ACCEPTABLE_NOT_DONE, (
        f"{method} {path} crash dengan status {response.status_code}: {response.text[:300]}"
    )


def test_write_timing_report():
    """Selalu jalan terakhir (nama test setelah huruf 'e' secara alfabet... lihat catatan di
    bawah) supaya TIMING_LOG sudah terisi semua endpoint di atas. Pytest default menjalankan
    test satu file sesuai urutan definisi, jadi fungsi ini memang diletakkan paling bawah."""
    report_path = Path(__file__).parent / "timing_report.md"
    lines = [
        "# Laporan Waktu Respons Backend",
        "",
        "Digenerate otomatis oleh `pytest tests/test_api_smoke.py`. Status 404/501 wajar untuk",
        "endpoint yang modulnya belum selesai -- bukan kegagalan.",
        "",
        "| Modul | Method | Path | Status | Waktu (ms) |",
        "|---|---|---|---|---|",
    ]
    for row in TIMING_LOG:
        lines.append(
            f"| {row['module']} | {row['method']} | {row['path']} | {row['status']} | {row['elapsed_ms']} |"
        )
    report_path.write_text("\n".join(lines) + "\n")
    assert report_path.exists()
