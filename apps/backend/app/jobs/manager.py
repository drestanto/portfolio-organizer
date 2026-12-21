"""PDC-7: job manager generik dipakai modul lain. Lihat README.md untuk kode lengkapnya."""


def create_job(job_type: str) -> str:
    """TODO (PDC-7): insert ke tabel jobs, status 'queued', return job_id (uuid4)."""
    raise NotImplementedError


def update_progress(job_id: str, percent: int, message: str | None = None) -> None:
    """TODO (PDC-7): update kolom progress + status jadi 'running' kalau belum."""
    raise NotImplementedError


def mark_completed(job_id: str, result: dict) -> None:
    """TODO (PDC-7)."""
    raise NotImplementedError


def mark_failed(job_id: str, error: dict) -> None:
    """TODO (PDC-7). error pakai format standar SPEC.md §6: {code, message, details}."""
    raise NotImplementedError


def mark_cancelled(job_id: str) -> None:
    """TODO (PDC-7)."""
    raise NotImplementedError


def get_job(job_id: str) -> dict:
    """TODO (PDC-7): SELECT job by id, raise KeyError kalau tidak ada (mapping ke 404)."""
    raise NotImplementedError


def request_cancel(job_id: str) -> None:
    """TODO (PDC-7): set flag cancel_requested=1 -- worker yang sedang proses job ini harus
    mengecek is_cancel_requested() secara berkala dan berhenti sendiri (lihat README.md)."""
    raise NotImplementedError


def is_cancel_requested(job_id: str) -> bool:
    """TODO (PDC-7): dipanggil dari dalam loop modul lain (PDC-2, PDC-6, ...) untuk tahu kapan
    harus berhenti."""
    raise NotImplementedError
