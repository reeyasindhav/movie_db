from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.db.models.user import User
from app.api.auth import get_current_user


from app.db.models.watchlist import Watchlist
from app.schemas.watchlist import WatchlistCreate, WatchlistOut
from sqlalchemy import select

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me/stats")
def get_my_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Temporary user stats.
    Will be replaced once reviews/watchlist tables exist.
    """

    return {
        "ratings": 0,
        "reviews": 0,
        "lists": 0,
        "badges": 0,
    }



@router.post("/me/watchlist", status_code=201)
def add_to_watchlist(
    payload: WatchlistCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    exists = (
        db.query(Watchlist)
        .filter(
            Watchlist.user_id == current_user.id,
            Watchlist.movie_id == payload.movie_id,
        )
        .first()
    )

    if exists:
        return {"message": "Already in watchlist"}

    item = Watchlist(
        user_id=current_user.id,
        movie_id=payload.movie_id,
    )

    db.add(item)
    db.commit()
    return {"message": "Added to watchlist"}


@router.get("/me/watchlist", response_model=list[WatchlistOut])
def get_my_watchlist(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    items = (
        db.query(Watchlist)
        .filter(Watchlist.user_id == current_user.id)
        .order_by(Watchlist.created_at.desc())
        .all()
    )

    return items
