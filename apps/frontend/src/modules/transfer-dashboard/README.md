# OS-6 — Transfer Data & Dashboard

**Tugas kelompok ini:** layar utama dashboard (ringkasan jumlah aktivitas/media, search bar) +
layar pindah data (pilih folder tujuan / export-import package `.portfolioorg`), dengan
peringatan FAT32 (SPEC.md §5).

Bagian BFF-nya ada di `apps/bff/src/routes/transfer.js`.

## Yang harus diisi
- `index.js` — `mount(container)`: dashboard (angka ringkasan + search bar yang panggil
  `GET /transfer/search`), dan sub-layar transfer (tombol "Export Package", "Import Package",
  info lokasi folder data, peringatan kalau target FAT32).
- Isi `# TODO` di `apps/bff/src/routes/transfer.js`.

## Definition of done
- Dashboard menampilkan angka yang benar (jumlah Activity, jumlah Media) dari backend.
- Search bar di dashboard mengembalikan hasil yang relevan dari modul PDC-4.
- Export package menghasilkan file `.portfolioorg`, dan import package dari file itu balik
  mengembalikan data yang sama persis di komputer lain (uji manual pindah folder).
