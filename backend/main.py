from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models
from database import Base, engine
from routers import categories, transactions

Base.metadata.create_all(bind=engine)

app = FastAPI(title="KazuoTrack API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(categories.router)
app.include_router(transactions.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}