"""PDC-2: pipeline import paralel. Teknik wajib: process pool (SPEC.md §8)."""
from multiprocessing import Pool


def _process_one_file(path: str) -> dict:
    """Dijalankan di tiap worker process: hash + baca EXIF dasar. TODO (PDC-2)."""
    raise NotImplementedError


def ingest_batch(file_paths: list[str], activity_id: str, workers: int = 4) -> dict:
    """TODO (PDC-2):
    1. Buat Job baru lewat app.jobs (PDC-7), status 'running'.
    2. Pool(workers).map(_process_one_file, file_paths) untuk hash+metadata semua file paralel.
    3. Untuk tiap hasil: skip kalau is_duplicate, else simpan ke data/media/originals/ + insert
       baris Media.
    4. Update progress Job tiap beberapa file selesai (lihat SPEC.md §6 pola job).
    5. Kembalikan ringkasan: jumlah sukses, duplikat, gagal (per-file error, job tetap completed).
    """
    raise NotImplementedError
