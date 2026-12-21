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

Definition of Done untuk modul ini ada di GitHub Issue-nya masing-masing (lihat SPEC.md §11 untuk link issue tiap modul), bukan di file ini.
