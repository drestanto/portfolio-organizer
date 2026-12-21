/**
 * Helper bersama untuk memanggil backend FastAPI (kelas PDC). Dipakai semua route modul OS.
 * Jangan hardcode base URL di tiap route -- selalu lewat sini supaya gampang diganti.
 * Pakai fetch bawaan Node 18+ -- jangan pasang ulang node-fetch (versi terbarunya ESM-only,
 * tidak bisa di-require() dari CommonJS seperti file ini).
 */
const BACKEND_BASE_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000";

async function callBackend(method, path, body) {
  const res = await fetch(`${BACKEND_BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    // TODO (tiap modul OS): mapping error backend (format {code, message, details}, SPEC.md §6)
    // ke response yang konsisten untuk frontend.
    throw new Error(`Backend error ${res.status} di ${path}`);
  }
  return res.json();
}

module.exports = { callBackend, BACKEND_BASE_URL };
