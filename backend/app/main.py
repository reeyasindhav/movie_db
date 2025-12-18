from fastapi import FastAPI
from app.api import auth,movies, users

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Movie DB API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}

app.include_router(auth.router)

app.include_router(movies.router)

app.include_router(users.router)