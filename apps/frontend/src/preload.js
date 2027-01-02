/**
 * Preload script -- jembatan aman antara renderer (HTML/JS tiap modul) dan Node.js.
 * TODO (dibagi sesuai kebutuhan tiap modul): expose fungsi yang dibutuhkan modul lewat
 * contextBridge, jangan expose seluruh Node.js API langsung ke renderer (risiko keamanan).
 */
const { contextBridge, webUtils } = require("electron");

contextBridge.exposeInMainWorld("portfolioOrganizer", {
  bffBaseUrl: "http://127.0.0.1:4000",
  // OS-2: ambil path asli file yang dipilih / di-drop.
  getFilePath: (file) => webUtils.getPathForFile(file),
  // TODO: tambahkan helper lain di sini kalau modul butuh akses file system lokal
  // (misal untuk modul OS-6 memilih folder tujuan transfer data).
});
