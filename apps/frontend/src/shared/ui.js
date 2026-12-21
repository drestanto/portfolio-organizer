/**
 * Helper UI bersama dipakai semua modul, supaya tiap modul tidak menulis ulang markup empty
 * state/loading/error sendiri-sendiri. Pakai ini, jangan bikin versi sendiri per modul.
 */

export function renderHeader(container, title, description) {
  const header = document.createElement("div");
  header.className = "module-header";
  header.innerHTML = `<h1>${title}</h1><p>${description}</p>`;
  container.appendChild(header);
}

export function renderEmptyState(container, { icon = "🗂️", title, message, actionLabel, onAction }) {
  const el = document.createElement("div");
  el.className = "empty-state";
  el.innerHTML = `
    <div class="icon">${icon}</div>
    <h2>${title}</h2>
    <p>${message}</p>
    ${actionLabel ? `<button class="btn-primary">${actionLabel}</button>` : ""}
  `;
  if (actionLabel && onAction) {
    el.querySelector("button").addEventListener("click", onAction);
  }
  container.appendChild(el);
  return el;
}

/** Dipanggil kalau endpoint belum diimplementasikan (masih TODO) -- jangan biarkan layar
 * kosong/putih, kasih tahu dengan jelas apa yang belum jadi. */
export function renderNotImplementedBanner(container, moduleCode) {
  const el = document.createElement("div");
  el.className = "status-banner";
  el.textContent = `Modul ${moduleCode}: endpoint ini belum diimplementasikan di BFF/backend.`;
  container.appendChild(el);
}
