/**
 * OS-1 — Manajemen Aktivitas (BFF route). Lihat README tugas di
 * apps/frontend/src/modules/activities/README.md untuk deskripsi modul lengkap.
 */
const express = require("express");
const { callBackend } = require("../backendClient");

const router = express.Router();

router.get("/", async (req, res) => {
  // TODO (OS-1): teruskan ke GET /activities di backend (PDC-1), kembalikan hasilnya.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-1" });
});

router.post("/", async (req, res) => {
  // TODO (OS-1): teruskan ke POST /activities di backend.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-1" });
});

module.exports = router;
