"""PDC-5: API Portfolio/Story. Lihat app/export/README.md & SPEC.md §4 untuk model data."""
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/portfolios", tags=["portfolios"])


class PortfolioIn(BaseModel):
    title: str


class PortfolioItemIn(BaseModel):
    ref_type: str  # 'activity' | 'media' | 'story'
    ref_id: str
    order: int


@router.post("")
def create_portfolio(payload: PortfolioIn):
    # TODO (PDC-5): insert ke tabel portfolios (buat tabelnya juga, koordinasi dgn PDC-1).
    raise NotImplementedError


@router.get("/{portfolio_id}")
def get_portfolio(portfolio_id: str):
    # TODO (PDC-5): return portfolio + daftar PortfolioItem terurut, masing-masing sudah
    # di-resolve jadi data Activity/Media/Story penuh (referensi, bukan duplikasi -- SPEC.md §4).
    raise NotImplementedError


@router.post("/{portfolio_id}/items")
def add_portfolio_item(portfolio_id: str, payload: PortfolioItemIn):
    # TODO (PDC-5): insert PortfolioItem, validasi ref_id benar ada di tabel yang dirujuk.
    raise NotImplementedError


@router.delete("/{portfolio_id}/items/{item_id}")
def remove_portfolio_item(portfolio_id: str, item_id: str):
    # TODO (PDC-5): hapus 1 item dari portfolio (tidak menghapus Activity/Media aslinya).
    raise NotImplementedError
