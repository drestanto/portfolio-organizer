/**
 * OS-4: modul Kurasi Portfolio. Lihat README.md di folder ini untuk tugas lengkap.
 */
import { renderHeader, renderEmptyState } from "../../shared/ui.js";

export function mount(container) {
  renderHeader(container, "Kurasi Portfolio", "Susun Activity/Media/Story jadi satu Portfolio siap presentasi.");

  renderEmptyState(container, {
    icon: "🧩",
    title: "Belum ada Portfolio",
    message: "Buat Portfolio baru, lalu drag item dari panel sumber ke dalamnya.",
    actionLabel: "Buat Portfolio (TODO)",
    onAction: () => {
      // TODO (OS-4): apiPost("/portfolios", { title }), lalu render panel kiri (sumber:
      // Activity/Media/Story) dan panel kanan (isi Portfolio, bisa di-drag urutannya).
      alert("TODO (OS-4): implementasikan pembuatan & penyusunan Portfolio.");
    },
  });
}
