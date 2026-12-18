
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



from app.controllers.ticket_controller import router as ticket_router


app = FastAPI(
    title="WorkHub API",
    description="Ticket Management System API",
    version="1.0.0"
)

app.include_router(ticket_router)
