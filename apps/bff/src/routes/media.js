/**
 * OS-2 — Import Media & Progress (BFF route). Teknik OS wajib di modul ini: SJF (request
 * kecil/thumbnail duluan) + Round Robin/chunking saat import banyak file + Aging supaya job
 * besar tidak starvation. Lihat SPEC.md §7 dan README modul frontend-nya.
 */
const express = require("express");
const { callBackend } = require("../backendClient");

const router = express.Router();

router.post("/import", async (req, res) => {
  const { activity_id, files } = req.body || {};

  if (
    typeof activity_id !== "string" ||
    !activity_id.trim() ||
    !Array.isArray(files) ||
    files.length === 0 ||
    files.some(file => typeof file?.path !== "string" || !file.path.trim())
  ) {
    return res.status(400).json({
      code: "INVALID_REQUEST",
      message: "Activity dan daftar file wajib diisi",
    });
  }

  try {
    const result = await callBackend("POST", "/media/import", {
      activity_id,
      files,
    });

    if (!result?.job_id) {
      throw new Error("Backend did not return a job ID");
    }

    return res.status(202).json({
      job_id: result.job_id,
    });

  } catch (error) {
    return res.status(502).json({
      code: "BACKEND_ERROR",
      message: error.message,
    });
  }
});

router.get("/jobs/:id", async (req, res) => {
  try {
    const job = await callBackend("GET", `/jobs/${encodeURIComponent(req.params.id)}`);
    return res.json(job);
  } catch (error) {
    return res.status(502).json({ code: "BACKEND_ERROR", message: error.message });
  }
});

router.post("/jobs/:id/cancel", async (req, res) => {
  try {
    const result = await callBackend(
      "POST",
      `/jobs/${encodeURIComponent(req.params.id)}/cancel`
    );

    return res.json(result);
  } catch (error) {
    return res.status(502).json({
      code: "BACKEND_ERROR",
      message: error.message,
    });
  }
});

// TODO (OS-2): implementasikan antrean SJF di sisi BFF untuk request thumbnail vs file besar
// yang datang bersamaan -- lihat SPEC.md §7 poin 2 untuk kenapa ini penting.

module.exports = router;
