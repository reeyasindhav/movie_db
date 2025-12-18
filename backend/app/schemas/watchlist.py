from pydantic import BaseModel
from datetime import datetime


class WatchlistCreate(BaseModel):
    movie_id: int


class WatchlistOut(BaseModel):
    movie_id: int
    created_at: datetime

    class Config:
        from_attributes = True
