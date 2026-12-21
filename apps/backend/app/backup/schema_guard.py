"""PDC-10: cek schema_version saat startup. Lihat README.md."""
import sqlite3

from app.db import SCHEMA_VERSION


class SchemaTooNewError(Exception):
    pass


def check_schema_version(conn: sqlite3.Connection) -> None:
    """TODO (PDC-10): baca meta.schema_version, bandingkan ke SCHEMA_VERSION. Kalau db punya
    versi lebih baru dari yang didukung kode ini, raise SchemaTooNewError dengan pesan jelas
    (kode error 'SCHEMA_TOO_NEW', lihat format error SPEC.md §6)."""
    raise NotImplementedError
