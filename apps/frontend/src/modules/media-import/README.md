# OS-2 — Import Media & Progress

Drag-drop banyak file foto/video sekaligus ke 1 Activity, dengan progress bar, status per-file,
dan cancel. Modul ini paling jelas menunjukkan teknik OS wajib: **non-blocking UI, SJF, Round
Robin/chunking, Aging** (SPEC.md §7). Kerja bareng **PDC-2** (ingest & dedup di backend).

## Langkah implementasi

### 1. Drop zone & pemilihan Activity (frontend)
Di `index.js`, ganti empty state statis dengan:
- Dropdown/select untuk memilih `Activity` tujuan (fetch dari `apiGet("/activities")`, sudah
  ada contoh polanya di modul OS-1).
- Elemen drop zone HTML standar:
  ```js
  const dropZone = document.createElement("div");
  dropZone.ondragover = (e) => e.preventDefault();
  dropZone.ondrop = (e) => {
    e.preventDefault();
    handleFiles([...e.dataTransfer.files]);
  };
  ```

### 2. Kirim batch & chunking (BFF, `apps/bff/src/routes/media.js`)
Jangan kirim 200 file sebagai 1 request HTTP raksasa. Pecah jadi chunk (misal 20 file per
request — ini penerapan **Round Robin**), kirim berurutan ke backend:
```js
router.post("/import", async (req, res) => {
  const { activity_id, files } = req.body; // files: base64 atau path sementara, putuskan kontraknya
  const job = await callBackend("POST", "/media/import", { activity_id, files });
  res.status(202).json(job); // { job_id }
});
```
Diskusikan dengan PDC-2: apakah file dikirim sekali sebagai path lokal (Electron tahu path asli
drag-drop), atau di-upload sebagai multipart. Path lokal lebih sederhana untuk desktop app —
rekomendasikan ini dulu sebelum pindah ke upload multipart.

### 3. Prioritas SJF di BFF
Kalau ada request thumbnail kecil & request video besar datang bersamaan, antre-kan request
kecil duluan. Implementasi sederhana: 2 antrean (`smallQueue`, `bigQueue`), proses `smallQueue`
habis dulu baru `bigQueue`, atau beri `bigQueue` slot lebih sedikit per siklus.

### 4. Progress polling (frontend)
```js
async function pollJob(jobId, onUpdate) {
  const data = await apiGet(`/media/jobs/${jobId}`);
  onUpdate(data);
  if (data.status === "running" || data.status === "queued") {
    setTimeout(() => pollJob(jobId, onUpdate), 800);
  }
}
```
Render progress bar dari `data.progress` (0-100), dan daftar error per-file dari
`data.result.errors` setelah job `completed`.

### 5. Cancel
Tombol cancel memanggil `apiPost(`/media/jobs/${jobId}/cancel`)` (perlu endpoint baru di BFF +
proxy ke backend PDC-7). Setelah cancel, hentikan polling dan tampilkan status "Dibatalkan".

## Definition of Done
- [ ] Bisa pilih Activity tujuan sebelum import dimulai.
- [ ] Drag-drop 50+ file sekaligus tidak membuat UI freeze (bisa klik tab lain selagi import
      jalan — bukti non-blocking UI, SPEC.md §7 poin 1).
- [ ] File dikirim dalam chunk (Round Robin), bukan 1 request raksasa; jelaskan ukuran chunk
      yang dipilih dan alasannya di komentar kode.
- [ ] Progress bar bergerak sesuai `progress` dari job, update tiap 500ms-1 detik.
- [ ] Setelah job selesai, ditampilkan ringkasan: berapa berhasil, berapa duplikat, berapa
      gagal — bukan cuma "selesai" tanpa detail.
- [ ] Tombol cancel benar-benar menghentikan progress (progress berhenti naik maksimal beberapa
      detik setelah diklik).
- [ ] Ada bukti penerapan SJF: tunjukkan (lewat log/komentar/demo) request thumbnail kecil
      diproses lebih dulu dari request video besar yang datang bersamaan.
- [ ] Ada bukti penerapan Aging: kalau user melakukan 1 import besar lalu beberapa import kecil
      berturut-turut, import besar tidak starvation selamanya.
- [ ] Error 1 file (misal file korup) tidak menggagalkan seluruh batch — file lain tetap lanjut.
