import requests
from app.core.config import settings
import httpx

def get_popular_movies():
    url = f"{settings.TMDB_BASE_URL}/movie/popular"
    response = requests.get(
        url,
        params={
            "api_key": settings.TMDB_API_KEY,
            "language": "en-US",
            "page": 1,
        },
        timeout=10,
    )

    if response.status_code != 200:
        raise Exception(f"TMDB Error {response.status_code}: {response.text}")

    return response.json()


def search_movies(query: str):
    url = f"{settings.TMDB_BASE_URL}/search/movie"
    response = requests.get(
        url,
        params={
            "api_key": settings.TMDB_API_KEY,
            "query": query,
            "language": "en-US",
            "page": 1,
        },
        timeout=10,
    )

    if response.status_code != 200:
        raise Exception(f"TMDB Error {response.status_code}: {response.text}")

    return response.json()



async def get_movie_details(movie_id: int):
    url = f"{settings.TMDB_BASE_URL}/movie/{movie_id}"
    params = {
        "api_key": settings.TMDB_API_KEY,
        "language": "en-US",
    }

    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)
        response.raise_for_status()
        return response.json()