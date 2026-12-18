
from fastapi import FastAPI

app = FastAPI(
    title="WorkHub API",
    description="WorkHub API for managing tasks and projects",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "Welcome to WorkHub API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
