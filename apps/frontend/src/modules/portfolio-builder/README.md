# OS-4 — Kurasi Portfolio

**Tugas kelompok ini:** layar drag-drop untuk menyusun `Portfolio` dari Activity/Media/Story
yang sudah ada — ini jantung fitur "curate, then show" (SPEC.md §1).

Bagian BFF-nya ada di `apps/bff/src/routes/portfolios.js`.

## Yang harus diisi
- `index.js` — `mount(container)`: panel kiri (sumber: daftar Activity/Media/Story, bisa
  di-search), panel kanan (Portfolio yang sedang disusun, item bisa di-drag untuk urutan ulang
  atau dihapus).
- Isi `# TODO` di `apps/bff/src/routes/portfolios.js`.

## Definition of done
- Bisa bikin Portfolio baru, drag minimal 5 item campuran (activity+media+story) ke dalamnya,
  urutan tersimpan, dan muncul lagi dengan urutan sama saat Portfolio dibuka ulang.
