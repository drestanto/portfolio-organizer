/**
 * Electron main process. Shell aplikasi -- jangan taruh logic fitur di sini, itu ada di
 * src/modules/<nama-modul>/. File ini hanya membuka window dan memuat index.html.
 */
const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadFile(path.join(__dirname, "index.html"));
  return win;
}

app.whenReady().then(() => {
  const win = createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });

  // Dipakai tests/smoke-test.js (lihat README di sana) -- bukan bagian app untuk pemakaian
  // normal. Begitu halaman selesai dimuat tanpa error, keluar dengan exit code 0.
  if (process.env.SMOKE_TEST === "1") {
    win.webContents.on("did-finish-load", () => {
      setTimeout(() => app.exit(0), 300);
    });
    win.webContents.on("did-fail-load", (_event, code, description) => {
      console.error(`SMOKE_TEST gagal load: ${code} ${description}`);
      app.exit(1);
    });
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
