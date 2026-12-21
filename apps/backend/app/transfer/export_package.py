"""PDC-8 — Export Package (Transfer Keluar)

Bangun file `.portfolioorg` (zip) berisi manifest.json (daftar file + sha256 masing-masing),
snapshot library.db, dan semua media (path relatif) -- lihat SPEC.md §5.

Contoh implementasi (ganti NotImplementedError di bawah dengan versi serupa ini):

    import hashlib, json, shutil, zipfile
    from pathlib import Path

    def build_manifest(data_dir: str) -> dict:
        manifest = {"files": []}
        for path in Path(data_dir).rglob("*"):
            if path.is_file():
                h = hashlib.sha256(path.read_bytes()).hexdigest()
                manifest["files"].append({
                    "path": str(path.relative_to(data_dir)),
                    "sha256": h,
                })
        return manifest

    def build_package(data_dir: str, output_path: str, on_progress=None) -> None:
        manifest = build_manifest(data_dir)
        with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.writestr("manifest.json", json.dumps(manifest))
            total = len(manifest["files"])
            for i, entry in enumerate(manifest["files"]):
                zf.write(Path(data_dir) / entry["path"], entry["path"])
                if on_progress:
                    on_progress(int((i + 1) / total * 100))

Jalankan build_package sebagai Job (PDC-7): create_job -> jalankan di thread/process terpisah
dengan callback on_progress -> update_progress -> mark_completed({"path": output_path}).

Definition of done:
- [ ] Package yang dihasilkan, kalau diperiksa manual (unzip), manifest.json-nya match persis
      dengan isi foldernya (semua hash cocok 100%).
- [ ] Proses build package jalan sebagai Job async (202 + job_id), tidak memblokir request lain.
- [ ] Progress job terlihat naik seiring file yang sudah dimasukkan ke zip.
- [ ] Build package untuk dataset besar (ribuan file dummy) tidak membuat backend hang untuk
      request lain yang masuk bersamaan (SPEC.md §8: single-writer + WAL tetap terjaga).
- [ ] File `.portfolioorg` yang dihasilkan bisa langsung dipakai PDC-9 (import_package.py) di
      komputer "lain" (folder data berbeda) tanpa modifikasi manual.
"""


def build_manifest(data_dir: str) -> dict:
    raise NotImplementedError  # TODO (PDC-8): lihat contoh kode di atas


def build_package(data_dir: str, output_path: str) -> None:
    raise NotImplementedError  # TODO (PDC-8): lihat contoh kode di atas
