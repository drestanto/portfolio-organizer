/**
 * BACKEND TIRUAN, hanya untuk mengetes tampilan OS-2. Tidak ada file yang benar-benar diimpor.
 * Jalankan sebagai pengganti uvicorn: node mock/mockBackend.js
 * Untuk pengujian UI progress, Cancel, Summary, dan Partial Failure.
 * Tidak melakukan import file sungguhan.
 */
const express = require("express");
const app = express();

app.use(express.json({ limit: "5mb" }));

const jobs = new Map();
const FILES_PER_SECOND = 1;

app.get("/activities", (req, res) => {
  res.json({
    items: [
      { id: "mock-1", title: "Aktivitas MOCK (uji coba)" },
    ],
  });
});

app.post("/media/import", (req, res) => {
  const files = req.body?.files;

  if (!Array.isArray(files) || files.length === 0) {
    return res.status(400).json({
      code: "INVALID_REQUEST",
      message: "File wajib dipilih",
    });
  }

  const job_id = `mock-${Date.now()}`;

  jobs.set(job_id, {
    files,
    start: Date.now(),
    cancelled: false,
  });

  console.log(`[MOCK] ${job_id}: ${files.length} file`);

  return res.status(202).json({ job_id });
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.get(req.params.id);

  if (!job) {
    return res.status(404).json({
      code: "JOB_NOT_FOUND",
      message: "Job tidak ditemukan",
    });
  }

  const total = job.files.length;

  const done = job.cancelled
    ? Math.min(
        total,
        Math.floor(((job.cancelAt - job.start) / 1000) * FILES_PER_SECOND)
      )
    : Math.min(
        total,
        Math.floor(((Date.now() - job.start) / 1000) * FILES_PER_SECOND)
      );

  const processed = job.files.slice(0, done);

  const failed = processed
    .filter((file) => /fail/i.test(file.path))
    .map((file) => ({
      path: file.path,
      message: "Simulasi file gagal diimpor",
    }));

  const successfulFiles = processed
    .filter((file) => !/fail/i.test(file.path))
    .map((file) => file.path);

  const success = successfulFiles.length;
  const finished = done >= total;

  const status = job.cancelled
    ? "cancelled"
    : finished
      ? "completed"
      : "running";

  const response = {
    job_id: req.params.id,
    status,
    progress: { total, done },
  };

  if (finished || job.cancelled) {
    response.result = {
      success,
      duplicate: 0,
      failed,
      successful_files: successfulFiles,
      duplicate_files: [],
    };
  }

  return res.json(response);
});

app.post("/jobs/:id/cancel", (req, res) => {
  const job = jobs.get(req.params.id);

  if (!job) {
    return res.status(404).json({
      code: "JOB_NOT_FOUND",
      message: "Job tidak ditemukan",
    });
  }

  job.cancelled = true;
  job.cancelAt = Date.now();

  console.log(`[MOCK] ${req.params.id}: cancel requested`);

  return res.json({
    job_id: req.params.id,
    status: "cancelled",
  });
});

app.listen(8000, "127.0.0.1", () => {
  console.log(
    "MOCK backend (bukan asli) di http://127.0.0.1:8000"
  );
});
