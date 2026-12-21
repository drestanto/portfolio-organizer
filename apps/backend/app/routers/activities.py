"""PDC-1: CRUD Activity/Participant/Result. Lihat app/models/README.md untuk tugas lengkap."""
import uuid

from fastapi import APIRouter
from pydantic import BaseModel

from app.db import get_connection
from app.models.migrate import init_schema

router = APIRouter(prefix="/activities", tags=["activities"])


class ActivityIn(BaseModel):
    type: str
    title: str
    date: str
    description: str | None = None


@router.on_event("startup")
def _ensure_schema():
    init_schema(get_connection())


@router.post("")
def create_activity(payload: ActivityIn):
    # TODO (PDC-1): simpan ke tabel activities, pakai uuid.uuid4() sebagai id.
    activity_id = str(uuid.uuid4())
    raise NotImplementedError("TODO: insert ke tabel activities, lalu return objeknya")


@router.get("")
def list_activities():
    """Sudah jalan sebagai contoh pola -- lihat README.md untuk kenapa ini dikasih utuh.
    TODO (PDC-1): tambahkan pagination/filter kalau datanya sudah banyak (skala SPEC.md §2)."""
    conn = get_connection()
    rows = conn.execute("SELECT * FROM activities ORDER BY date DESC").fetchall()
    return {"items": [dict(row) for row in rows]}


@router.get("/{activity_id}")
def get_activity(activity_id: str):
    # TODO (PDC-1): SELECT by id, 404 kalau tidak ada.
    raise NotImplementedError("TODO: get activity by id")


@router.put("/{activity_id}")
def update_activity(activity_id: str, payload: ActivityIn):
    # TODO (PDC-1): UPDATE activities SET ... WHERE id = ?
    raise NotImplementedError("TODO: update activity")


@router.delete("/{activity_id}")
def delete_activity(activity_id: str):
    # TODO (PDC-1): DELETE FROM activities WHERE id = ?. Pertimbangkan: apakah Media terkait
    # ikut terhapus atau cuma di-unlink? Diskusikan dengan PDC-2.
    raise NotImplementedError("TODO: delete activity")
