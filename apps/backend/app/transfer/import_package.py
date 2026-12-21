"""PDC-9 — Import Package (Transfer Masuk)

Tugas: terima file `.portfolioorg` dari PDC-8, staging ke folder sementara, verifikasi checksum
100% cocok dengan manifest.json, baru swap atomik menggantikan data/ yang lama. Kalau verifikasi
gagal di titik manapun, data lama TIDAK BOLEH ikut rusak/tertimpa (SPEC.md §5).

Yang harus diisi:
- stage_package(package_path, staging_dir) -> None   : extract ke folder sementara
- verify_package(staging_dir) -> list[str]           : return daftar file yang checksum-nya
  TIDAK cocok (kosong kalau semua valid)
- swap_in(staging_dir, data_dir) -> None             : hanya dipanggil kalau verify_package
  kosong; ganti data_dir lama dengan staging_dir secara atomik (misal os.rename folder, bukan
  copy file satu-satu yang bisa gagal di tengah jalan)

Definition of done:
- Import package yang sengaja dirusak salah satu filenya -> ditolak, data lama tetap utuh.
- Import package valid -> data lama tergantikan sepenuhnya, aplikasi bisa langsung jalan dengan
  data baru tanpa restart manual proses lain.
"""


def stage_package(package_path: str, staging_dir: str) -> None:
    raise NotImplementedError  # TODO (PDC-9)


def verify_package(staging_dir: str) -> list[str]:
    raise NotImplementedError  # TODO (PDC-9)


def swap_in(staging_dir: str, data_dir: str) -> None:
    raise NotImplementedError  # TODO (PDC-9)
