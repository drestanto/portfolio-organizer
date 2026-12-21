# OS-3 — Galeri & Story

Grid thumbnail per Activity + editor Story. BFF cache (LRU) bagian kamu juga, di
`apps/bff/src/cache/`. Kerja bareng **PDC-3** (rendition pipeline) dan **PDC-5** (Story API).

## Langkah implementasi

### 1. Pilih Activity, muat media-nya
```js
import { apiGet } from "../../shared/api.js";
const activities = (await apiGet("/activities")).items;
// render <select>, lalu saat dipilih:
const media = await apiGet(`/activities/${activityId}/media`); // endpoint ini punya PDC-2/3
```

### 2. Grid thumbnail dengan lazy-load
Jangan render 1000+ `<img>` sekaligus. Pakai `IntersectionObserver` supaya gambar di luar layar
baru di-load saat discroll ke dekat:
```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.src = entry.target.dataset.src;
      observer.unobserve(entry.target);
    }
  });
});
// tiap <img data-src="..."> yang dibuat, panggil observer.observe(img)
```

### 3. LRU cache di BFF (`apps/bff/src/cache/lruCache.js`)
Isi `get`/`set` pakai `Map` (urutan insert JS Map terjaga, cocok untuk LRU):
```js
get(key) {
  if (!this.map.has(key)) return undefined;
  const value = this.map.get(key);
  this.map.delete(key);
  this.map.set(key, value); // pindah ke "paling baru"
  return value;
}
set(key, value) {
  if (this.map.has(key)) this.map.delete(key);
  else if (this.map.size >= this.maxSize) this.map.delete(this.map.keys().next().value);
  this.map.set(key, value);
}
```
Pasang di route galeri (buat `apps/bff/src/routes/gallery.js` kalau belum ada, daftarkan di
`apps/bff/src/index.js`): cache response thumbnail by `media_id`, key harus berubah kalau
rendition-nya diregenerasi ulang (misal sertakan `updated_at` di key).

### 4. Story editor
Textarea di bawah/samping grid, terhubung ke 1 `activity_id`. Simpan lewat
`apiPost(`/stories/${activityId}`, { text })` (endpoint dari PDC-5) — debounce (tunggu user
berhenti mengetik ~1 detik) sebelum auto-save, supaya tidak kirim request tiap ketikan.

## Definition of Done
- [ ] Pilih Activity menampilkan grid thumbnail media aktivitas itu saja (bukan semua media).
- [ ] Scroll galeri 100+ foto tetap smooth (lazy-load terbukti bekerja — foto di luar layar
      belum ter-load sampai discroll ke dekat).
- [ ] Klik thumbnail membuka preview ukuran lebih besar (rendition `preview`, bukan `thumbnail`
      yang dibesarkan paksa — akan buram).
- [ ] LRU cache terbukti bekerja: buka ulang album yang sama 2x, request kedua ke backend untuk
      thumbnail yang sama tidak terjadi lagi (bisa ditunjukkan lewat log/counter).
- [ ] Cache ter-invalidasi otomatis kalau rendition media itu diregenerasi ulang (tidak
      menampilkan thumbnail basi).
- [ ] Story bisa diketik, tersimpan otomatis (debounced), dan muncul lagi dengan benar saat
      Activity dibuka ulang di sesi lain.
- [ ] Ada indikator "tersimpan"/"menyimpan..." supaya user tahu Story-nya sudah masuk atau belum.
