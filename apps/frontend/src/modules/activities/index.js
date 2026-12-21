/**
 * OS-1: modul Manajemen Aktivitas. Lihat README.md di folder ini untuk tugas lengkap.
 *
 * Bagian ini (list + empty state) sudah jalan sebagai contoh pola yang harus diikuti modul
 * lain: fetch dari BFF, tangani kasus "belum diimplementasikan" dengan baik, baru render.
 * Form tambah/edit Activity masih TODO -- itu tugas kelompok ini.
 */
import { apiGet } from "../../shared/api.js";
import { renderHeader, renderEmptyState, renderNotImplementedBanner } from "../../shared/ui.js";

export async function mount(container) {
  renderHeader(container, "Aktivitas", "Daftar training, internship, dan kompetisi yang sudah dicatat.");

  let result;
  try {
    result = await apiGet("/activities");
  } catch (err) {
    renderEmptyState(container, {
      icon: "⚠️",
      title: "Tidak bisa menghubungi backend",
      message: err.message,
    });
    return;
  }

  if (result.notImplemented) {
    renderNotImplementedBanner(container, "OS-1 / PDC-1");
    renderEmptyState(container, {
      icon: "🗒️",
      title: "Belum ada aktivitas",
      message: "Endpoint untuk list & tambah aktivitas masih TODO.",
      actionLabel: "Tambah Aktivitas (TODO)",
      onAction: () => alert("TODO (OS-1): buka form tambah Activity di sini."),
    });
    return;
  }

  const activities = result.items || result || [];
  if (activities.length === 0) {
    renderEmptyState(container, {
      icon: "🗒️",
      title: "Belum ada aktivitas",
      message: "Mulai dengan menambahkan training, internship, atau kompetisi pertama.",
      actionLabel: "Tambah Aktivitas",
      onAction: () => {
        // TODO (OS-1): tampilkan form tambah Activity (type, title, date, description),
        // submit lewat apiPost("/activities", payload), lalu refresh list ini.
        alert("TODO (OS-1): implementasikan form tambah Activity.");
      },
    });
    return;
  }

  // TODO (OS-1): render tabel/kartu activities di sini kalau list sudah tidak kosong.
  const list = document.createElement("pre");
  list.textContent = JSON.stringify(activities, null, 2);
  container.appendChild(list);
}
