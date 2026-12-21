"""PDC-2: hashing & deteksi duplikat. Lihat README.md di folder ini untuk tugas lengkap."""
import hashlib
import sqlite3


def hash_file(path: str) -> str:
    """TODO (PDC-2): baca file secara chunked (jangan load semua ke memory sekaligus untuk
    video besar) dan kembalikan hex digest sha256."""
    raise NotImplementedError


def is_duplicate(file_hash: str, conn: sqlite3.Connection) -> bool:
    """TODO (PDC-2): SELECT 1 FROM media WHERE sha256 = ? -- tabel media dibuat PDC-1/PDC-2,
    koordinasikan kolomnya dengan app/models/schema.sql."""
    raise NotImplementedError
