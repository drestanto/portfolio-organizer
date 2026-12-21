# OS-3 — Cache Thumbnail (bagian BFF dari modul Galeri & Story)

**Tugas kelompok ini (bagian BFF):** LRU cache sederhana di BFF untuk thumbnail yang sering
diminta ulang (SPEC.md §7 bonus opsional), supaya galeri terasa instan saat scroll ulang album
yang sama. Bagian frontend-nya (grid galeri + editor story) ada di
`apps/frontend/src/modules/gallery-story/README.md`.

## Yang harus diisi
- `lruCache.js` — class `LRUCache(maxSize)` dengan `get(key)`/`set(key, value)`, generik (jangan
  spesifik ke thumbnail saja, supaya bisa dipakai modul lain juga kalau perlu).
- Dipakai di route galeri: cache response thumbnail by `media_id`, invalidasi kalau rendition-nya
  diregenerasi ulang (versi/timestamp berubah).

## Definition of done
- Buka ulang album yang sama 2x berturut-turut -- request ke backend untuk thumbnail yang sudah
  di-cache tidak terjadi lagi (bisa dibuktikan lewat log/counter sederhana).

Definition of Done untuk modul ini ada di GitHub Issue-nya masing-masing (lihat SPEC.md §11 untuk link issue tiap modul), bukan di file ini.
