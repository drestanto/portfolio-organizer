/**
 * Router minimal antar modul. Tiap tombol nav memanggil mount() dari modul terkait.
 * TODO: tiap modul mengekspor fungsi `mount(container)` dari index.js-nya, didaftarkan di sini.
 */
const modules = {
  activities: () => import("./modules/activities/index.js"),
  "media-import": () => import("./modules/media-import/index.js"),
  "gallery-story": () => import("./modules/gallery-story/index.js"),
  "portfolio-builder": () => import("./modules/portfolio-builder/index.js"),
  "present-export": () => import("./modules/present-export/index.js"),
  "transfer-dashboard": () => import("./modules/transfer-dashboard/index.js"),
};

document.querySelectorAll("nav button").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const key = btn.dataset.module;
    const loader = modules[key];
    const app = document.getElementById("app");
    if (!loader) {
      app.textContent = `Modul "${key}" belum didaftarkan di router.js (TODO).`;
      return;
    }
    const mod = await loader();
    mod.mount(app);
  });
});
