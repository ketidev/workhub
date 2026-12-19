from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError

from app.controllers.ticket_controller import router as ticket_router
from app.handlers.exception_handler import validation_exception_handler


app = FastAPI(
    title="WorkHub API",
    description="WorkHub API for managing tasks and projects",
    version="1.0.0"
)


# Exception Handlers
app.add_exception_handler(
    RequestValidationError,
    validation_exception_handler
)


# Routers
app.include_router(ticket_router)