/**
 * OS-5: modul Presentasi & Export PDF. Lihat README.md di folder ini untuk tugas lengkap.
 */
import { renderHeader, renderEmptyState } from "../../shared/ui.js";

export function mount(container) {
  renderHeader(container, "Presentasi & Export", "Tampilkan Portfolio full-screen, atau export jadi PDF.");

  renderEmptyState(container, {
    icon: "🖥️",
    title: "Belum ada Portfolio untuk dipresentasikan",
    message: "Susun Portfolio dulu di menu Kurasi Portfolio.",
    actionLabel: "Export PDF (TODO)",
    onAction: () => {
      // TODO (OS-5): apiPost("/export/pdf", { portfolio_id }) -> balas 202 {job_id},
      // lalu polling apiGet(`/export/jobs/${jobId}`) untuk progress, dengan aging supaya
      // job export lama tidak terus kalah prioritas (lihat SPEC.md §7 poin 4).
      alert("TODO (OS-5): implementasikan export PDF + progress.");
    },
  });
}
