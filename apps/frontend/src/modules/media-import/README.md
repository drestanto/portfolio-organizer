# OS-2 — Import Media & Progress

**Tugas kelompok ini:** layar import media (drag-drop banyak file foto/video sekaligus ke 1
Activity), dengan progress bar, per-file status, dan tombol cancel. Ini modul yang paling
jelas menunjukkan teknik OS wajib: non-blocking UI, SJF, Round Robin/chunking, Aging
(SPEC.md §7).

Bagian BFF-nya ada di `apps/bff/src/routes/media.js`.

## Yang harus diisi
- `index.js` — `mount(container)`: drag-drop zone, pilih Activity tujuan, tombol mulai import,
  progress bar yang update dari polling `GET /media/jobs/{id}` tiap 500ms-1s (SPEC.md §6).
- Tampilkan status per-file (berhasil/gagal/duplikat) setelah job selesai, bukan cuma persen
  total.
- Tombol cancel yang memanggil endpoint cancel job.
- Isi `# TODO` di `apps/bff/src/routes/media.js`.

## Definition of done
- Import 50+ file sekaligus, progress bar bergerak smooth, UI tetap responsif (bisa klik menu
  lain selagi import jalan).
- Cancel benar-benar menghentikan progress (dibuktikan: progress berhenti naik setelah cancel).
