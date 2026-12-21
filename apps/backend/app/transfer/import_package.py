"""PDC-9 — Import Package (Transfer Masuk)

Terima `.portfolioorg` dari PDC-8, staging ke folder sementara, verifikasi checksum 100% cocok
dengan manifest.json, baru swap atomik menggantikan data/ yang lama. Kalau verifikasi gagal di
titik manapun, data lama TIDAK BOLEH ikut rusak/tertimpa (SPEC.md §5).

Contoh implementasi (ganti NotImplementedError di bawah dengan versi serupa ini):

    import hashlib, json, shutil, zipfile
    from pathlib import Path

    def stage_package(package_path: str, staging_dir: str) -> None:
        with zipfile.ZipFile(package_path) as zf:
            zf.extractall(staging_dir)

    def verify_package(staging_dir: str) -> list[str]:
        manifest = json.loads((Path(staging_dir) / "manifest.json").read_text())
        bad_files = []
        for entry in manifest["files"]:
            file_path = Path(staging_dir) / entry["path"]
            if not file_path.exists():
                bad_files.append(entry["path"])
                continue
            actual_hash = hashlib.sha256(file_path.read_bytes()).hexdigest()
            if actual_hash != entry["sha256"]:
                bad_files.append(entry["path"])
        return bad_files

    def swap_in(staging_dir: str, data_dir: str) -> None:
        backup_dir = f"{data_dir}.bak"
        if Path(data_dir).exists():
            shutil.move(data_dir, backup_dir)   # jangan hapus langsung, pindah dulu
        try:
            shutil.move(staging_dir, data_dir)
        except Exception:
            if Path(backup_dir).exists():
                shutil.move(backup_dir, data_dir)  # rollback kalau swap gagal
            raise
        if Path(backup_dir).exists():
            shutil.rmtree(backup_dir)  # baru hapus backup setelah swap benar-benar sukses

Alur endpoint: stage_package -> verify_package (kalau ada bad_files, HAPUS staging_dir, jangan
lanjut ke swap_in, kembalikan error ke user) -> swap_in hanya kalau verify_package() == [].

Definition of Done untuk modul ini ada di GitHub Issue PDC-9, bukan di file ini.
"""


def stage_package(package_path: str, staging_dir: str) -> None:
    raise NotImplementedError  # TODO (PDC-9): lihat contoh kode di atas


def verify_package(staging_dir: str) -> list[str]:
    raise NotImplementedError  # TODO (PDC-9): lihat contoh kode di atas


def swap_in(staging_dir: str, data_dir: str) -> None:
    raise NotImplementedError  # TODO (PDC-9): lihat contoh kode di atas
