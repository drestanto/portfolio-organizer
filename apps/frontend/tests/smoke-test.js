/**
 * Automation test FE: cuma mastiin aplikasi Electron bisa kebuka tanpa crash, TIDAK mengecek
 * detail fitur per modul (itu tanggung jawab tiap kelompok, dites manual pas development).
 *
 * Cara kerja: jalankan `electron .` dengan env SMOKE_TEST=1. src/main.js, kalau env itu di-set,
 * akan keluar dengan exit code 0 begitu window pertama selesai load, atau exit code 1 kalau
 * load gagal. Kalau proses tidak keluar sendiri dalam TIMEOUT_MS, dianggap hang/crash diam.
 *
 * Jalankan: npm run test:smoke
 * Di CI (tanpa display fisik): xvfb-run --auto-servernum npm run test:smoke
 */
const { spawn } = require("child_process");
const path = require("path");

const TIMEOUT_MS = 20_000;
const electronBin = path.join(__dirname, "..", "node_modules", ".bin", "electron");
const appDir = path.join(__dirname, "..");

const child = spawn(electronBin, [appDir, "--no-sandbox"], {
  env: { ...process.env, SMOKE_TEST: "1" },
  stdio: "inherit",
});

const timeout = setTimeout(() => {
  console.error(`FAIL: Electron tidak keluar sendiri dalam ${TIMEOUT_MS}ms (kemungkinan hang).`);
  child.kill("SIGKILL");
  process.exit(1);
}, TIMEOUT_MS);

child.on("exit", (code) => {
  clearTimeout(timeout);
  if (code === 0) {
    console.log("PASS: aplikasi Electron berhasil dibuka dan dimuat tanpa error.");
    process.exit(0);
  } else {
    console.error(`FAIL: aplikasi keluar dengan exit code ${code}.`);
    process.exit(1);
  }
});

child.on("error", (err) => {
  clearTimeout(timeout);
  console.error(`FAIL: tidak bisa menjalankan Electron: ${err.message}`);
  process.exit(1);
});
