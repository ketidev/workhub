import logging

from fastapi import FastAPI

from app.controllers.ticket_controller import router as ticket_router
from app.core.routing.router_registry import register_router
from app.core.errors.register_handlers import register_exception_handlers


logging.basicConfig(
    level=logging.INFO,
    format="%(message)s"
)

app = FastAPI(
    title="WorkHub API",
    description="WorkHub API for managing tasks and projects",
    version="1.0.0"
)

register_exception_handlers(app)

register_router(
    app,
    ticket_router,
    "ticket_controller"
)