from fastapi import FastAPI

from app.controllers.ticket_controller import router as ticket_router
from app.core.errors.register_handlers import register_exception_handlers


app = FastAPI(
    title="WorkHub API",
    description="WorkHub API for managing tasks and projects",
    version="1.0.0"
)

register_exception_handlers(app)

app.include_router(ticket_router)