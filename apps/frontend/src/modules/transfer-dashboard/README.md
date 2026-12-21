# OS-6 — Transfer Data & Dashboard

Dashboard ringkasan + search bar + layar pindah data (folder copy / package
`.portfolioorg`). Kerja bareng **PDC-4** (search), **PDC-8/PDC-9** (export/import package).

## Langkah implementasi

### 1. Dashboard
```js
const activities = (await apiGet("/activities")).items;
// tampilkan: jumlah Activity, jumlah Media (butuh endpoint statistik dari backend -- kalau
// belum ada, diskusikan dengan PDC-1/PDC-4 untuk tambah endpoint GET /stats ringkas)
```

### 2. Search bar
```js
const results = await apiGet(`/transfer/search?q=${encodeURIComponent(query)}`);
// render hasil campuran (Activity/Story/Participant), tandai masing-masing tipenya
```
Debounce input search (tunggu user berhenti mengetik ~300ms) supaya tidak kirim request tiap
huruf.

### 3. Export package
```js
const job = await apiPost("/transfer/export", {}); // 202 { job_id }
// polling job, setelah selesai tampilkan lokasi file .portfolioorg yang dihasilkan
```

### 4. Import package + peringatan FAT32
Sebelum user memilih folder tujuan import/export, cek jenis filesystem-nya. Electron bisa
akses ini lewat Node API di main process (bukan renderer) — expose fungsi
`checkDriveFilesystem(path)` lewat `preload.js`. Kalau terdeteksi FAT32, tampilkan peringatan
jelas: "Drive ini FAT32, file di atas 4GB tidak akan bisa disalin" (SPEC.md §5) sebelum user
melanjutkan.

## Definition of Done
- [ ] Dashboard menampilkan angka yang benar (jumlah Activity, jumlah Media) sesuai data asli
      di backend, bukan angka dummy/hardcode.
- [ ] Search bar mengembalikan hasil relevan dalam waktu wajar (< 1 detik untuk data dummy
      ~300 Activity).
- [ ] Hasil search menunjukkan tipe datanya (Activity/Story/Participant), bukan list polos
      tanpa konteks.
- [ ] Export package menghasilkan file `.portfolioorg` yang valid (bisa dibuka manual sebagai
      zip, isinya sesuai SPEC.md §5).
- [ ] Import package dari file itu, di folder data yang berbeda, mengembalikan data yang sama
      persis (uji manual: export, pindah file ke folder lain, import, bandingkan).
- [ ] Peringatan FAT32 muncul kalau target drive terdeteksi FAT32, sebelum proses transfer
      dimulai (bukan setelah gagal di tengah jalan).
- [ ] Progress export/import package terlihat untuk dataset besar (bukan UI diam tanpa
      indikasi apa pun selama proses berjalan).
