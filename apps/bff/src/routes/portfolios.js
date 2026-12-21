/**
 * OS-4 — Kurasi Portfolio (BFF route). Proxy ke backend PDC-5. Lihat README modul frontend-nya.
 */
const express = require("express");
const { callBackend } = require("../backendClient");

const router = express.Router();

router.post("/", async (req, res) => {
  // TODO (OS-4): teruskan ke POST /portfolios di backend.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-4" });
});

router.get("/:id", async (req, res) => {
  // TODO (OS-4): teruskan ke GET /portfolios/{id} di backend.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-4" });
});

router.post("/:id/items", async (req, res) => {
  // TODO (OS-4): teruskan ke POST /portfolios/{id}/items -- ini dipanggil tiap user drag-drop
  // item baru ke portfolio di frontend.
  res.status(501).json({ code: "NOT_IMPLEMENTED", message: "TODO OS-4" });
});

module.exports = router;
