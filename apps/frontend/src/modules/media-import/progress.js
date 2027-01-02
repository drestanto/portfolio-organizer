/**
 * OS-2 (progress bar & cancel/summary): kirim import, polling status job secara async,
 * serta mendukung pembatalan, ringkasan hasil, dan penanganan partial failure.
 * State disimpan di level modul, jadi tetap ada walaupun user pindah tab.
 */
import { apiGet, apiPost } from "../../shared/api.js";

const POLL_MS = 800;
const FINISHED = ["completed", "failed", "cancelled"];

const LABELS = {
  queued: "Menunggu antrean",
  running: "Sedang diimpor",
  completed: "Selesai",
  failed: "Gagal",
  cancelled: "Dibatalkan",
};

let state = {
  jobId: null,
  job: null,
  percent: 0,
  text: "",
  busy: false,
  cancelRequested: false,
  connectionLost: false,
  files: [],
};

let view = null;
let pollTimer = null;
let requestVersion = 0;

export const getState = () => ({ ...state });
export const isBusy = () => state.busy;
export function clearCompletedSummary() {

  if (state.busy) return;

  update({
    jobId: null,
    job: null,
    percent: 0,
    text: "",
    cancelRequested: false,
    connectionLost: false,
    retryCount: 0,
  });
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const listeners = new Set();

function update(changes) {
  state = { ...state, ...changes };
  render();
  listeners.forEach((listener) => listener(getState()));
}

export function toPercent(progress) {
  let value = progress;

  if (typeof progress !== "number") {
    value = progress?.total
      ? (progress.done / progress.total) * 100
      : 0;
  }

  if (!Number.isFinite(value)) return 0;

  return Math.min(100, Math.max(0, Math.round(value)));
}


function renderSummary() {
  if (!view) return;

  view.summary.replaceChildren();

  if (!state.job || !FINISHED.includes(state.job.status)) {
    view.summary.hidden = true;
    return;
  }

  const result = state.job.result;

  if (!result) {
    view.summary.hidden = true;
    return;
  }

  view.summary.hidden = false;

  // Judul Summary
  const heading = document.createElement("h3");
  heading.textContent = "Ringkasan Import";
  view.summary.appendChild(heading);

  const progress = state.job.progress || {};
  const total = Number(progress.total) || 0;
  const done = Number(progress.done) || 0;

  const failed = Array.isArray(result.failed)
    ? result.failed
    : [];

  const duplicates = Array.isArray(result.duplicate_files)
    ? result.duplicate_files
    : [];

  const successfulFiles = Array.isArray(result.successful_files)
    ? result.successful_files
    : [];

  // Ringkasan jumlah file
  const metrics = document.createElement("dl");

  function addMetric(label, value) {
    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    description.textContent = `${value} file`;

    metrics.append(term, description);
  }

  addMetric("Berhasil", result.success ?? successfulFiles.length);
  addMetric("Duplikat", result.duplicate ?? duplicates.length);
  addMetric("Gagal", failed.length);
  addMetric("Belum diproses", Math.max(0, total - done));

  view.summary.appendChild(metrics);

  // Mengambil nama file saja tanpa direktori
  function getFileName(path) {
    return String(path || "")
      .split(/[\\/]/)
      .pop() || "File tidak diketahui";
  }

  // Membuat bagian kategori file
  function addFileSection(title, files, emptyMessage, errorMode = false) {
    const section = document.createElement("section");

    const sectionHeading = document.createElement("h4");
    sectionHeading.textContent = `${title} (${files.length})`;
    section.appendChild(sectionHeading);

    if (files.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = emptyMessage;
      section.appendChild(empty);
    } else {
      const list = document.createElement("ul");

      files.forEach((file) => {
        const item = document.createElement("li");

        if (errorMode) {
          const path = getFileName(
            file.path || file.file || file.filename
          );

          const message =
            file.message || file.error || "Gagal diimpor";

          item.textContent = `${path}: ${message}`;
        } else {
          const path =
            typeof file === "string"
              ? file
              : file.path || file.filename;

          item.textContent = getFileName(path);
        }

        list.appendChild(item);
      });

      section.appendChild(list);
    }

    view.summary.appendChild(section);
  }

  // Urutan kategori Summary
  addFileSection(
    "File berhasil",
    successfulFiles,
    "Tidak ada file yang berhasil diproses."
  );

  addFileSection(
    "File gagal",
    failed,
    "Tidak ada file yang gagal diimpor.",
    true
  );

  addFileSection(
    "File duplikat",
    duplicates,
    "Tidak ada file duplikat."
  );
}

function render() {
  if (!view) return;

  view.retry.hidden = !state.connectionLost;
  view.bar.hidden = !state.jobId;
  view.bar.value = state.percent;
  view.text.textContent = state.text;

  view.cancel.hidden = !state.jobId || !state.busy;
  view.cancel.disabled = state.cancelRequested;

  renderSummary();
  view.onChange();
}

function schedulePoll(jobId, version) {
  clearTimeout(pollTimer);

  pollTimer = setTimeout(() => {
    poll(jobId, version);
  }, POLL_MS);
}

async function poll(jobId, version = requestVersion) {
  if (version !== requestVersion) return;

  try {
    const job = await apiGet(`/media/jobs/${encodeURIComponent(jobId)}`);

    if (version !== requestVersion) return;

    if (job.notImplemented) {
      throw new Error("Endpoint status job belum tersedia");
    }

    const percent = toPercent(job.progress);
    const total = job.progress?.total;
    const done = job.progress?.done;

    const count = total
      ? ` (${done}/${total} file)`
      : "";

    const finished = FINISHED.includes(job.status);

    update({
      job,
      percent,
      busy: !finished,
      connectionLost: false,
      text: `${LABELS[job.status] || job.status}: ${percent}%${count}`,
    });

    if (!finished) {
      schedulePoll(jobId, version);
    }
  } catch (error) {
    if (version !== requestVersion) return;

    const attempts = state.retryCount || 0;

    if (attempts < 3) {
      update({ retryCount: attempts + 1 });
      schedulePoll(jobId, version);
    } else {
      update({
        connectionLost: true,
        text: `Koneksi bermasalah, status belum bisa diambil: ${error.message}`,
      });
    }
  }
}

export function retryPolling() {
  if (!state.connectionLost || !state.jobId) return;

  update({
    connectionLost: false,
    retryCount: 0,
    text: "Menghubungkan ulang...",
  });

  clearTimeout(pollTimer);
  poll(state.jobId);
}

export async function startImport(activityId, files) {
  if (state.busy || !activityId || !files?.length) return;

  clearTimeout(pollTimer);
  requestVersion += 1;

  const version = requestVersion;

  update({
    jobId: null,
    job: null,
    percent: 0,
    busy: true,
    cancelRequested: false,
    connectionLost: false,
    retryCount: 0,
    text: "Mengirim daftar file...",
  });

  try {
    const result = await apiPost("/media/import", {
      activity_id: activityId,
      files: files.map((file) => ({
        path: window.portfolioOrganizer.getFilePath(file),
      })),
    });

    if (version !== requestVersion) return;

    if (!result.job_id) {
      throw new Error(result.message || "Job ID tidak diterima");
    }

    update({
      jobId: result.job_id,
      text: "Menunggu antrean: 0%",
    });

    poll(result.job_id, version);
  } catch (error) {
    if (version !== requestVersion) return;

    update({
      busy: false,
      text: `Gagal mengirim: ${error.message}`,
    });
  }
}

export async function cancelImport() {
  if (!state.jobId || !state.busy || state.cancelRequested) return;

  const jobId = state.jobId;

  update({
    cancelRequested: true,
    text: "Meminta pembatalan import...",
  });

  try {
    await apiPost(
      `/media/jobs/${encodeURIComponent(jobId)}/cancel`,
      {}
    );

    // Polling tetap berjalan sampai backend mengonfirmasi cancelled.
  } catch (error) {
    update({
      cancelRequested: false,
      text: `Gagal membatalkan import: ${error.message}`,
    });
  }
}

export function mountProgress(container, onChange = () => {}) {
  const bar = document.createElement("progress");
  bar.max = 100;
  bar.value = 0;
  bar.style.width = "100%";

  const text = document.createElement("p");

  const cancel = document.createElement("button");
  cancel.className = "btn-secondary";
  cancel.textContent = "Cancel Import";
  cancel.hidden = true;
  cancel.addEventListener("click", cancelImport);

  const retry = document.createElement("button");
  retry.className = "btn-primary";
  retry.textContent = "Coba lagi";
  retry.hidden = true;
  retry.addEventListener("click", retryPolling);

  const summary = document.createElement("section");
  summary.hidden = true;

  container.append(bar, text, cancel, retry, summary);

  view = {
    bar,
    text,
    cancel,
    retry,
    summary,
    onChange,
  };

  render();
}
