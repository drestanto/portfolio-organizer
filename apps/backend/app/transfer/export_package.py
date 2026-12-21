"""PDC-8 — Export Package (Transfer Keluar)

Tugas: bangun file `.portfolioorg` (zip) berisi manifest.json (daftar file + sha256 masing-
masing), snapshot library.db, dan semua media (path relatif) -- lihat SPEC.md §5.

Yang harus diisi:
- build_manifest(data_dir) -> dict      : daftar semua file + sha256
- build_package(data_dir, output_path)  : tulis snapshot db + media + manifest.json ke 1 file
  zip, dijalankan sebagai Job (PDC-7) karena bisa lama untuk 30.000 media.

Definition of done:
- Package yang dihasilkan, kalau dibuka manual (unzip), manifest.json-nya match persis dengan
  isi foldernya (semua hash cocok).
- Proses build package tidak memblokir import/export lain yang sedang berjalan (SPEC.md §8:
  single-writer + WAL).
"""


def build_manifest(data_dir: str) -> dict:
    raise NotImplementedError  # TODO (PDC-8)


def build_package(data_dir: str, output_path: str) -> None:
    raise NotImplementedError  # TODO (PDC-8)
