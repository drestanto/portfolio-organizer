/**
 * OS-5 — Presentasi & Export PDF (BFF route). Teknik OS wajib terkait modul ini: Aging,
 * supaya job export PDF yang panjang tidak terus-terusan kalah prioritas oleh job pendek
 * lainnya yang datang belakangan (SPEC.md §7 poin 4).
 */
const express = require("express");
const { callBackend } = require("../backendClient");

const router = express.Router();

router.post("/pdf", async (req, res) => {
  // TODO (OS-5): teruskan ke POST /export/pdf di backend (PDC-6), balas 202 {job_id} segera.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-5" });
});

router.get("/jobs/:id", async (req, res) => {
  // TODO (OS-5): proxy ke GET /jobs/{id} untuk polling progress export.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-5" });
});

// TODO (OS-5): implementasikan aging -- job export yang sudah menunggu lama harus naik
// prioritasnya dibanding job pendek yang baru datang. Jelaskan mekanismenya di README modul
// frontend (apps/frontend/src/modules/present-export/README.md).

module.exports = router;
