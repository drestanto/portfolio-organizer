/**
 * Entry point BFF (Node/Express). Menggabungkan semua route modul. Jangan taruh logic
 * bisnis di sini -- logic masing-masing modul ada di src/routes/<nama>.js.
 *
 * Jalankan dengan: npm run dev (lihat package.json)
 */
const express = require("express");

const activitiesRoute = require("./routes/activities");
const mediaRoute = require("./routes/media");
const portfoliosRoute = require("./routes/portfolios");
const exportRoute = require("./routes/export");
const transferRoute = require("./routes/transfer");

const app = express();
app.use(express.json());

app.use("/activities", activitiesRoute);
app.use("/media", mediaRoute);
app.use("/portfolios", portfoliosRoute);
app.use("/export", exportRoute);
app.use("/transfer", transferRoute);

app.get("/health", (req, res) => {
  // Dipakai frontend untuk cek BFF (dan backend lewat proxy) masih hidup, lihat SPEC.md §6.
  res.json({ status: "ok" });
});

const PORT = process.env.BFF_PORT || 4000;
app.listen(PORT, () => {
  console.log(`BFF jalan di http://127.0.0.1:${PORT}`);
});
