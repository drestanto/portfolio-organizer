/**
 * OS-1 — Manajemen Aktivitas (BFF route). Lihat README tugas di
 * apps/frontend/src/modules/activities/README.md untuk deskripsi modul lengkap.
 */
const express = require("express");
const { callBackend } = require("../backendClient");

const router = express.Router();

// Sudah jalan sebagai contoh pola proxy BFF -> backend. Ikuti pola ini untuk endpoint lain.
router.get("/", async (req, res) => {
  try {
    const data = await callBackend("GET", "/activities");
    res.json(data);
  } catch (err) {
    res.status(502).json({ code: "BACKEND_UNREACHABLE", message: err.message });
  }
});

router.post("/", async (req, res) => {
  // TODO (OS-1): teruskan ke POST /activities di backend begitu PDC-1 selesai implementasi.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-1: POST /activities" });
});

module.exports = router;
