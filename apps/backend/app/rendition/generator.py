"""PDC-3: generate thumbnail/preview/print dari 1 file original. Lihat README.md."""

RENDITION_SPECS = {
    "thumbnail": 256,
    "preview": 1920,
    "print": 1920,
}


def generate_renditions(media_path: str) -> dict:
    """TODO (PDC-3): pakai Pillow (PIL.Image) untuk resize sesuai RENDITION_SPECS, simpan JPEG
    q85 ke data/media/renditions/<tier>/<nama-file>. Untuk video, ambil 1 frame representatif
    untuk thumbnail/preview (boleh pakai ffmpeg kalau tersedia, atau library lain yang dipilih
    kelompok -- jelaskan pilihannya di README modul ini kalau diganti).
    Return: {"thumbnail": path, "preview": path, "print": path}
    """
    raise NotImplementedError
