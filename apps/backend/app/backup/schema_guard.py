"""PDC-10: cek schema_version saat startup. Contoh kode lengkap ada di README.md."""
import sqlite3


class SchemaTooNewError(Exception):
    pass


def check_schema_version(conn: sqlite3.Connection) -> None:
    """TODO (PDC-10): baca meta.schema_version, bandingkan ke app.db.SCHEMA_VERSION. Raise
    SchemaTooNewError kalau db lebih baru dari yang didukung kode ini -- lihat contoh lengkap
    di README.md folder ini."""
    raise NotImplementedError
