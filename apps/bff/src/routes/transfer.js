/**
 * OS-6 — Transfer Data & Dashboard (BFF route): export/import package + search.
 * Lihat README modul frontend-nya untuk UI (peringatan FAT32, dsb -- SPEC.md §5).
 */
const express = require("express");
const { callBackend } = require("../backendClient");

const router = express.Router();

router.post("/export", async (req, res) => {
  // TODO (OS-6): teruskan ke POST /transfer/export di backend (PDC-8), balas 202 {job_id}.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-6" });
});

router.post("/import", async (req, res) => {
  // TODO (OS-6): teruskan ke POST /transfer/import di backend (PDC-9), balas 202 {job_id}.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-6" });
});

router.get("/search", async (req, res) => {
  // TODO (OS-6): teruskan query ke GET /search di backend (PDC-4), untuk search bar dashboard.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-6" });
});

module.exports = router;
