/**
 * OS-3: modul Galeri & Story. Lihat README.md di folder ini untuk tugas lengkap.
 */
import { renderHeader, renderEmptyState } from "../../shared/ui.js";

export function mount(container) {
  renderHeader(container, "Galeri & Story", "Lihat thumbnail media per Aktivitas dan tulis ceritanya.");

  renderEmptyState(container, {
    icon: "🖼️",
    title: "Belum ada media untuk ditampilkan",
    message: "Pilih Aktivitas dulu di menu Aktivitas, lalu import media (TODO: selector Aktivitas belum dibuat).",
  });

  // TODO (OS-3): tambahkan dropdown pilih Activity, lalu fetch media-nya, render grid
  // thumbnail (lazy-load) + textarea Story di bawahnya. Pasang LRU cache di BFF (lihat
  // apps/bff/src/cache/) supaya buka ulang album yang sama terasa lebih cepat.
}
