# OS-3 — Galeri & Story

**Tugas kelompok ini:** layar galeri thumbnail per Activity (grid foto/video) + editor teks
Story terkait Activity tersebut. Bagian BFF cache-nya (LRU) ada di `apps/bff/src/cache/` —
kelompok yang sama mengerjakan keduanya.

## Yang harus diisi
- `index.js` — `mount(container)`: grid thumbnail (lazy-load saat scroll, jangan load semua
  30.000 media sekaligus — SPEC.md §2), klik thumbnail buka preview besar, textarea untuk
  Story di bawah/samping grid.
- Isi `# TODO` di `apps/bff/src/cache/lruCache.js` dan pasang cache-nya di route galeri (kalau
  route galeri belum ada, tambahkan `apps/bff/src/routes/gallery.js` + daftarkan di
  `apps/bff/src/index.js`).

## Definition of done
- Buka galeri Activity dengan 100+ foto, scroll smooth, tidak nge-lag.
- Buka ulang album yang sama 2x — thumbnail kedua kali terasa lebih cepat (cache bekerja).
- Story bisa diedit dan tersimpan (lewat endpoint Story milik PDC-5).
