/**
 * OS-2: modul Import Media & Progress. Lihat README.md di folder ini untuk tugas lengkap.
 */
import { apiGet } from "../../shared/api.js";
import {
  renderHeader,
  renderEmptyState,
} from "../../shared/ui.js";
import { mountProgress, startImport, isBusy, clearCompletedSummary } from "./progress.js";

export async function mount(container) {
  renderHeader(
    container,
    "Import Media",
    "Pilih aktivitas dan masukkan foto atau video."
  );

  // Activity selection
  const label = document.createElement("label");
  label.textContent = "Pilih Aktivitas";

  const activitySelect = document.createElement("select");
  const placeholder = new Option("Memuat aktivitas...", "");

  activitySelect.add(placeholder);
  activitySelect.disabled = true;

  container.append(label, document.createElement("br"), activitySelect);

  activitySelect.style.cssText = `
    width: 100%;
    padding: 12px;
    margin: 10px 0 20px;
  `;

  // File picker
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.multiple = true;
  fileInput.accept = "image/*,video/*";
  fileInput.hidden = true;

  container.appendChild(fileInput);

  // Drop zone
  const dropZone = renderEmptyState(container, {
    icon: "📥",
    title: "Drag & Drop Media",
    message: "Masukkan beberapa foto atau video sekaligus.",
    actionLabel: "Pilih File",
    onAction: () => fileInput.click(),
  });

  // File list
  const counter = document.createElement("p");
  let selectedFiles = [];

  const importButton = document.createElement("button");
  importButton.className = "btn-primary";
  importButton.textContent = "Mulai Import";

  container.append(counter, importButton);
  const updateButton = () => {
    importButton.disabled = isBusy() || !activitySelect.value || selectedFiles.length === 0;
  };
  mountProgress(container, updateButton);

  updateButton();

  activitySelect.addEventListener("change", updateButton);
  importButton.addEventListener("click", () => startImport(activitySelect.value, selectedFiles));

  function handleFiles(files) {
    clearCompletedSummary();

    selectedFiles = files;

    counter.textContent =
      `${selectedFiles.length} file dipilih`;

    updateButton();
  }

  // Handle file picker
  fileInput.addEventListener("change", () => {
    handleFiles([...fileInput.files]);
  });

  // Handle drag and drop
  dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
  });

  dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    handleFiles([...event.dataTransfer.files]);
  });

  // Fetch activities from BFF
  try {
    const result = await apiGet("/activities");

    const activities = Array.isArray(result)
      ? result
      : result.items || [];

    activitySelect.replaceChildren(
      new Option(
        result.notImplemented
          ? "Endpoint aktivitas belum tersedia"
          : activities.length
            ? "-- Pilih Aktivitas --"
            : "Belum ada aktivitas",
        ""
      )
    );

    activities.forEach((activity) => {
      activitySelect.add(
        new Option(activity.title, activity.id)
      );
    });

    activitySelect.disabled = activities.length === 0;
  } catch (error) {
    activitySelect.replaceChildren(
      new Option("Gagal memuat aktivitas", "")
    );
    console.error(error);
  }
}