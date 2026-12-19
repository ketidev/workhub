from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.errors.exceptions import AppException
from app.core.errors.error_handler import (
    app_exception_handler,
    validation_exception_handler,
    http_exception_handler,
    global_exception_handler
)


def register_exception_handlers(app: FastAPI) -> None:

    app.add_exception_handler(AppException, app_exception_handler)
    app.add_exception_handler(RequestValidationError, validation_exception_handler)
    app.add_exception_handler(StarletteHTTPException, http_exception_handler)
    app.add_exception_handler(Exception, global_exception_handler)