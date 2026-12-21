/**
 * OS-2: modul Import Media & Progress. Lihat README.md di folder ini untuk tugas lengkap.
 */
import { renderHeader, renderEmptyState } from "../../shared/ui.js";

export function mount(container) {
  renderHeader(container, "Import Media", "Drag & drop foto/video ke sebuah Aktivitas, lalu pantau progress import.");

  renderEmptyState(container, {
    icon: "📥",
    title: "Belum ada import berjalan",
    message: "Pilih Aktivitas tujuan, lalu drag & drop file ke sini (TODO: drop zone belum dibuat).",
    actionLabel: "Pilih File (TODO)",
    onAction: () => {
      // TODO (OS-2): buka file picker / drop zone, kumpulkan file, panggil
      // apiPost("/media/import", { activity_id, files }), lalu polling job_id yang balik
      // lewat apiGet(`/media/jobs/${jobId}`) tiap 500ms-1s untuk update progress bar.
      alert("TODO (OS-2): implementasikan drag-drop import + progress bar.");
    },
  });
}
