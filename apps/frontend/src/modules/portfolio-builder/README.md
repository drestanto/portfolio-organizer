# OS-4 — Kurasi Portfolio

Drag-drop untuk menyusun `Portfolio` dari Activity/Media/Story yang sudah ada. Jantung fitur
"curate, then show" (SPEC.md §1). Kerja bareng **PDC-5** (Portfolio/PortfolioItem API).

## Langkah implementasi

### 1. Buat Portfolio
```js
import { apiPost } from "../../shared/api.js";
const portfolio = await apiPost("/portfolios", { title: "Portfolio Semester Ganjil 2026" });
```

### 2. Dua panel: sumber & isi Portfolio
- Panel kiri: list Activity (dengan search sederhana by title), tiap Activity bisa di-expand
  untuk lihat Media/Story-nya.
- Panel kanan: isi Portfolio saat ini (`GET /portfolios/{id}` — items sudah ter-resolve isinya
  dari PDC-5).

### 3. Drag-drop menambah & urutan ulang
Opsi paling sederhana tanpa library tambahan: pakai native HTML5 Drag and Drop API
(`draggable="true"`, event `dragstart`/`dragover`/`drop`). Kalau mau lebih mulus, boleh pakai
library ringan (misal SortableJS) — tambahkan ke `package.json` kalau dipakai.
```js
item.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", item.dataset.id));
dropTarget.addEventListener("drop", (e) => {
  const draggedId = e.dataTransfer.getData("text/plain");
  // panggil apiPost(`/portfolios/${portfolioId}/items`, { ref_type, ref_id: draggedId, order })
});
```

### 4. Hapus item & urutan ulang
`DELETE /portfolios/{id}/items/{itemId}` untuk hapus (lihat `apps/bff/src/routes/portfolios.js`
— lengkapi proxy-nya). Urutan ulang: kirim ulang `order` tiap item yang posisinya berubah.

Definition of Done untuk modul ini ada di GitHub Issue-nya masing-masing (lihat SPEC.md §11 untuk link issue tiap modul), bukan di file ini.
