/**
 * Router minimal antar modul. Jalan apa adanya begitu app dibuka -- modul pertama (Aktivitas)
 * otomatis ter-mount. Tiap modul mengekspor fungsi mount(container) dari index.js-nya.
 */
const modules = {
  activities: () => import("./modules/activities/index.js"),
  "media-import": () => import("./modules/media-import/index.js"),
  "gallery-story": () => import("./modules/gallery-story/index.js"),
  "portfolio-builder": () => import("./modules/portfolio-builder/index.js"),
  "present-export": () => import("./modules/present-export/index.js"),
  "transfer-dashboard": () => import("./modules/transfer-dashboard/index.js"),
};

async function openModule(key) {
  const app = document.getElementById("app");
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("active", b.dataset.module === key));
  app.innerHTML = "";
  const loader = modules[key];
  if (!loader) {
    app.textContent = `Modul "${key}" belum terdaftar di router.js.`;
    return;
  }
  const mod = await loader();
  mod.mount(app);
}

document.querySelectorAll("nav button").forEach((btn) => {
  btn.addEventListener("click", () => openModule(btn.dataset.module));
});

// Buka modul pertama begitu app dibuka, supaya layar tidak kosong putih.
openModule("activities");
