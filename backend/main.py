from fastapi import FastAPI

app = FastAPI(title="KazuoTrack API")


@app.get("/health")
def health_check():
    return {"status": "ok"}