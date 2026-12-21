# PDC-3 — Rendition Pipeline

**Tugas kelompok ini:** generate `thumbnail`/`preview`/`print` dari tiap `Media` original, secara
paralel. Rendition harus selalu bisa dibangun ulang dari original kapan saja (jangan pernah jadi
satu-satunya sumber data).

**Teknik wajib (SPEC.md §8):** process pool / data parallelism, sama seperti PDC-2. Boleh berbagi
pool worker yang sama dengan PDC-2 kalau mau (diskusikan), atau pool terpisah.

## Yang harus diisi
- `generator.py` — fungsi `generate_renditions(media_path) -> dict` (pakai Pillow untuk foto;
  untuk video cukup ambil 1 frame jadi thumbnail, tidak perlu transcode penuh).
- `rebuild.py` — fungsi `rebuild_all_renditions(conn)` untuk regenerasi massal (dipakai kalau
  target rendition berubah, atau file rendition korup/hilang).

## Definition of done
- 1 foto original menghasilkan 3 file rendition (thumbnail/preview/print) di
  `data/media/renditions/<tier>/`.
- Proses rendition 100+ foto berjalan paralel (bukan satu-satu), dengan progress job (PDC-7).
- Resolusi target terstandar sesuai SPEC.md: foto max 1920px JPEG q85 untuk preview/print,
  thumbnail jauh lebih kecil (misal 256px).
