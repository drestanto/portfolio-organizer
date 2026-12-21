# OS-5 — Presentasi & Export PDF

**Tugas kelompok ini:** mode "Present" (tampilan bersih full-screen untuk screen-share ke
audiens eksternal) + tombol export Portfolio ke PDF dengan progress (job panjang, bisa lama
untuk Portfolio besar — SPEC.md §6).

Bagian BFF-nya ada di `apps/bff/src/routes/export.js` (termasuk aging untuk job export).

## Yang harus diisi
- `index.js` — `mount(container)`: pilih Portfolio, tombol "Presentasikan" (full-screen
  slideshow item demi item) dan tombol "Export PDF" (progress bar + link download/buka file
  setelah selesai).
- Isi `# TODO` di `apps/bff/src/routes/export.js`, termasuk mekanisme aging-nya.

## Definition of done
- Mode presentasi menampilkan Portfolio apa adanya (tanpa elemen UI editing yang mengganggu),
  cocok untuk screen-share.
- Export PDF Portfolio 10+ item berhasil, progress terlihat, file bisa dibuka setelah selesai.
