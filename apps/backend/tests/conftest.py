"""
Setup bersama untuk test backend. Mengarahkan app ke folder data sementara (bukan data/ asli)
lewat env var PORTFOLIO_DATA_DIR, supaya test tidak pernah menyentuh/merusak data beneran.
"""
import os
import tempfile

import pytest

_tmp_dir_handle = tempfile.TemporaryDirectory()
os.environ["PORTFOLIO_DATA_DIR"] = _tmp_dir_handle.name


@pytest.fixture(scope="session")
def client():
    from fastapi.testclient import TestClient
    from app.main import app

    with TestClient(app) as c:
        yield c
