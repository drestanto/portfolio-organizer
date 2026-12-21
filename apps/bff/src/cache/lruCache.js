/**
 * OS-3: LRU cache generik. Lihat README.md di folder ini.
 * TODO (OS-3): implementasikan get/set dengan eviction LRU saat melebihi maxSize.
 */
class LRUCache {
  constructor(maxSize = 100) {
    this.maxSize = maxSize;
    // TODO (OS-3): pilih struktur data (Map mempertahankan urutan insert, bisa dipakai).
  }

  get(key) {
    throw new Error("TODO (OS-3): implementasikan get()");
  }

  set(key, value) {
    throw new Error("TODO (OS-3): implementasikan set() + eviction kalau penuh");
  }
}

module.exports = { LRUCache };
