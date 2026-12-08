from fastapi import FastAPI
from jobfeed.feed import load, search

app = FastAPI(title="Pehla Kadam Job Feed API")

jobs = load()


@app.get("/jobs")
def get_jobs(city: str = None, q: str = None):
    return search(
        jobs,
        city=city,
        role_contains=q,
        fresher_only=True
    )