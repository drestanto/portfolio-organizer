/**
 * Preload script -- jembatan aman antara renderer (HTML/JS tiap modul) dan Node.js.
 * TODO (dibagi sesuai kebutuhan tiap modul): expose fungsi yang dibutuhkan modul lewat
 * contextBridge, jangan expose seluruh Node.js API langsung ke renderer (risiko keamanan).
 */
const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("portfolioOrganizer", {
  bffBaseUrl: "http://127.0.0.1:4000",
  // TODO: tambahkan helper lain di sini kalau modul butuh akses file system lokal
  // (misal untuk modul OS-6 memilih folder tujuan transfer data).
});
