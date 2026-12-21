/**
 * OS-2 — Import Media & Progress (BFF route). Teknik OS wajib di modul ini: SJF (request
 * kecil/thumbnail duluan) + Round Robin/chunking saat import banyak file + Aging supaya job
 * besar tidak starvation. Lihat SPEC.md §7 dan README modul frontend-nya.
 */
const express = require("express");
const { callBackend } = require("../backendClient");

const router = express.Router();

router.post("/import", async (req, res) => {
  // TODO (OS-2): terima daftar file dari frontend, kelompokkan jadi chunk (Round Robin),
  // teruskan ke POST /media/import di backend (PDC-2), balas 202 {job_id} ke frontend segera.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-2" });
});

router.get("/jobs/:id", async (req, res) => {
  // TODO (OS-2): proxy ke GET /jobs/{id} di backend untuk polling progress.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-2" });
});

// TODO (OS-2): implementasikan antrean SJF di sisi BFF untuk request thumbnail vs file besar
// yang datang bersamaan -- lihat SPEC.md §7 poin 2 untuk kenapa ini penting.

module.exports = router;
