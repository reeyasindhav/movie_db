from fastapi import APIRouter, Query, HTTPException
from app.services.tmdb import search_movies, get_popular_movies, get_movie_details

router = APIRouter(prefix="/movies", tags=["Movies"])


@router.get("/popular")
def popular_movies():
    return get_popular_movies()


@router.get("/search")
def search_movie(q: str = Query(..., min_length=1)):
    return search_movies(q)



@router.get("/{movie_id}")
async def movie_details(movie_id: int):
    try:
        return await get_movie_details(movie_id)
    except Exception:
        raise HTTPException(status_code=404, detail="Movie not found")
