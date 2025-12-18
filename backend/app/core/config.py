from dotenv import load_dotenv
import os
from pydantic_settings import BaseSettings

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

class Config:
    env_file = ".env"
    extra = "ignore"



class Settings(BaseSettings):
    DATABASE_URL: str

    SECRET_KEY: str  # ✅ ADD THIS

    TMDB_API_KEY: str
    TMDB_BASE_URL: str = "https://api.themoviedb.org/3"

    class Config:
        env_file = ".env"
        extra = "ignore"  # optional safety


settings = Settings()
