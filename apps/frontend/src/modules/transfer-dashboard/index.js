/**
 * OS-6: modul Transfer Data & Dashboard. Lihat README.md di folder ini untuk tugas lengkap.
 */
import { renderHeader, renderEmptyState } from "../../shared/ui.js";

export function mount(container) {
  renderHeader(container, "Dashboard & Transfer", "Ringkasan isi portfolio, pencarian, dan pindah data ke komputer lain.");

  renderEmptyState(container, {
    icon: "📊",
    title: "Belum ada data untuk diringkas",
    message: "Dashboard akan menampilkan jumlah Aktivitas & Media begitu data mulai ditambahkan.",
    actionLabel: "Export Package (TODO)",
    onAction: () => {
      // TODO (OS-6): render search bar (apiGet("/transfer/search?q=...")), angka ringkasan
      // (jumlah Activity/Media), dan tombol export/import package .portfolioorg dengan
      // peringatan FAT32 (lihat SPEC.md §5).
      alert("TODO (OS-6): implementasikan dashboard + transfer data.");
    },
  });
}
