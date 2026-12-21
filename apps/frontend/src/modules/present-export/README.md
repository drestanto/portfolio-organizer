# OS-5 — Presentasi & Export PDF

Mode "Present" full-screen (untuk screen-share ke audiens eksternal) + export Portfolio ke PDF
dengan progress. Teknik wajib di modul ini: **Aging** (SPEC.md §7 poin 4). Kerja bareng
**PDC-6** (PDF export engine).

## Langkah implementasi

### 1. Pilih Portfolio, mode presentasi
```js
const portfolio = await apiGet(`/portfolios/${portfolioId}`);
// render full-screen view (misal pakai Fullscreen API: container.requestFullscreen())
// tampilkan item satu-satu dengan tombol next/prev, TANPA elemen UI editing apapun
```
Mode presentasi harus bersih: sembunyikan nav/tombol edit, user harus bisa keluar dengan
tombol Escape atau tombol "Keluar Presentasi" yang jelas.

### 2. Export PDF (job panjang)
```js
const job = await apiPost("/export/pdf", { portfolio_id: portfolioId }); // 202 { job_id }
pollJob(job.job_id, (data) => updateProgressBar(data.progress));
```
Pola polling sama seperti OS-2 — kalau sudah dibuat helper `pollJob` reusable di
`apps/frontend/src/shared/`, pakai itu (koordinasikan dengan OS-2, jangan bikin 2 versi beda).

### 3. Aging di BFF (`apps/bff/src/routes/export.js`)
Export PDF biasanya job besar yang bisa "kalah" terus-menerus oleh job-job kecil (thumbnail,
dsb) kalau BFF pakai SJF murni. Implementasikan aging: tiap job yang menunggu lebih dari N
detik, naikkan skor prioritasnya, supaya akhirnya tetap diproses meski ada job kecil baru terus
datang. Simpan `queued_at` tiap job, hitung `priority_score = base_priority - (now - queued_at)`
(skor makin kecil/makin prioritas seiring menunggu — sesuaikan rumus dengan cara kamu
menentukan urutan antrean).

### 4. Buka file hasil export
Setelah job `completed`, tampilkan tombol "Buka PDF" — di Electron bisa pakai
`shell.openPath(filePath)` (lewat `preload.js`, expose fungsi ini via `contextBridge`, jangan
akses Node API langsung dari renderer).

Definition of Done untuk modul ini ada di GitHub Issue-nya masing-masing (lihat SPEC.md §11 untuk link issue tiap modul), bukan di file ini.
