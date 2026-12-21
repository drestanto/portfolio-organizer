# OS-1 — Manajemen Aktivitas

Layar pertama yang dibuka staff CASIO. List, tambah, dan edit `Activity` (+ `Participant`/
`Result` di dalamnya). Kerja bareng dengan **PDC-1** (mereka yang isi tabel & endpoint di
backend, kamu yang isi endpoint BFF + layarnya).

## Yang sudah jalan (contoh pola, JANGAN dihapus)
- `GET /activities` di BFF (`apps/bff/src/routes/activities.js`) sudah proxy ke backend dan
  mengembalikan data asli (list kosong `{"items": []}` kalau belum ada data).
- `apps/frontend/src/modules/activities/index.js` sudah fetch data itu lewat
  `apiGet("/activities")`, dan render empty state kalau kosong. **Ikuti pola file ini** untuk
  modul-modul lain kalau kamu bantu modul lain.

## Langkah implementasi

### 1. Backend (`apps/backend/app/models/` — kerja sama PDC-1)
Tabel `activities` sudah ada di `schema.sql`. Tambahkan:
```sql
-- di app/models/schema.sql
CREATE TABLE IF NOT EXISTS participants (
    id TEXT PRIMARY KEY,
    activity_id TEXT NOT NULL REFERENCES activities(id),
    name TEXT NOT NULL,
    school TEXT,
    consent_minor INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS results (
    id TEXT PRIMARY KEY,
    participant_id TEXT NOT NULL REFERENCES participants(id),
    label TEXT NOT NULL,
    value TEXT
);
```

### 2. Backend endpoint (`apps/backend/app/routers/activities.py`)
Isi `create_activity` — ganti `raise NotImplementedError(...)` dengan:
```python
@router.post("")
def create_activity(payload: ActivityIn):
    activity_id = str(uuid.uuid4())
    conn = get_connection()
    conn.execute(
        "INSERT INTO activities (id, type, title, date, description) VALUES (?, ?, ?, ?, ?)",
        (activity_id, payload.type, payload.title, payload.date, payload.description),
    )
    conn.commit()
    return {"id": activity_id, **payload.model_dump()}
```
Lakukan pola yang sama untuk `get_activity` (SELECT by id, `HTTPException(404)` kalau tidak
ketemu), `update_activity` (UPDATE), `delete_activity` (DELETE). Tambahkan juga endpoint
`POST /activities/{id}/participants` untuk menambah Participant+Result.

**Ingat:** kalau `Participant.consent_minor == 0`, respons API wajib mask nama jadi inisial
(contoh: "Budi Santoso" → "B.S."), bukan nama asli (SPEC.md §4).

### 3. BFF (`apps/bff/src/routes/activities.js`)
`GET /` sudah ada. Tambahkan proxy yang sama untuk POST/PUT/DELETE, contoh:
```js
router.post("/", async (req, res) => {
  try {
    const data = await callBackend("POST", "/activities", req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(502).json({ code: "BACKEND_UNREACHABLE", message: err.message });
  }
});
```

### 4. Frontend (`index.js` di folder ini)
Ganti blok `// TODO (OS-1): render tabel/kartu activities` dengan tabel/kartu asli (list
Activity: type, title, tanggal). Tambahkan form (modal atau halaman terpisah) untuk tambah &
edit, submit lewat `apiPost("/activities", payload)`, lalu panggil ulang `mount(container)`
supaya list ter-refresh.

## Definition of Done
- [ ] Tabel `participants` dan `results` dibuat, dengan foreign key ke `activities`.
- [ ] `POST /activities` berhasil menyimpan dan `GET /activities` menampilkannya kembali.
- [ ] `GET /activities/{id}`, `PUT /activities/{id}`, `DELETE /activities/{id}` semuanya bekerja
      dan mengembalikan 404 yang jelas kalau id tidak ada.
- [ ] Endpoint tambah Participant mem-mask nama jadi inisial kalau `consent_minor = false`.
- [ ] Form tambah Activity di frontend: validasi field wajib (type, title, date) sebelum submit.
- [ ] Setelah submit berhasil, list di layar ter-update tanpa perlu reload manual aplikasi.
- [ ] Loading indicator muncul saat menunggu response BFF (tidak ada efek "freeze" — SPEC.md §7
      poin 1).
- [ ] Error dari backend/BFF (misal field kosong) ditampilkan sebagai pesan yang bisa dibaca
      user, bukan JSON mentah atau console.error diam-diam.
- [ ] Sudah dicoba: tambah minimal 3 Activity dengan tipe berbeda (training/internship/
      competition), semuanya tampil benar di list.
