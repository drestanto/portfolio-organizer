/**
 * Helper fetch bersama ke BFF. Dipakai semua modul supaya tidak menulis fetch() boilerplate
 * berulang-ulang, dan supaya error (termasuk 501 "belum diimplementasikan") ditangani seragam.
 */
const BFF_BASE_URL = (window.portfolioOrganizer && window.portfolioOrganizer.bffBaseUrl) || "http://127.0.0.1:4000";

export async function apiGet(path) {
  const res = await fetch(`${BFF_BASE_URL}${path}`);
  return handle(res);
}

export async function apiPost(path, body) {
  const res = await fetch(`${BFF_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handle(res);
}

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (res.status === 501) {
    return { notImplemented: true, ...data };
  }
  if (!res.ok) {
    throw Object.assign(new Error(data.message || `Request gagal (${res.status})`), { data });
  }
  return data;
}
