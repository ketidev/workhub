import logging
import os

from fastapi import FastAPI

from app.controllers.ticket_controller import router as ticket_router
from app.controllers.dashboard_controller import router as dashboard_router
from app.core.routing.router_registry import register_router
from app.core.errors.register_handlers import register_exception_handlers
from fastapi.middleware.cors import CORSMiddleware

logging.basicConfig(
    level=logging.INFO,
    format="%(message)s"
)

app = FastAPI(
    title="WorkHub API",
    description="WorkHub API for managing tasks and projects",
    version="1.0.0"
)

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)

register_router(
    app,
    ticket_router,
    "ticket_controller"
)

register_router(
    app,
    dashboard_router,
    "dashboard_controller"
)


