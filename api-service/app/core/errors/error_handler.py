
import logging

from fastapi import Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.errors.error_codes import (
    ErrorCode,
    ERROR_STATUS_CODES
)
from app.core.errors.error_response import ErrorResponse
from app.core.errors.exceptions import AppException


logger = logging.getLogger(__name__)


async def app_exception_handler(
    request: Request,
    exc: AppException
):
    return JSONResponse(
        status_code=ERROR_STATUS_CODES[exc.error_code],
        content=ErrorResponse.create(
            error_code=exc.error_code,
            message=exc.message,
            data=exc.data
        )
    )


async def validation_exception_handler(
    request: Request,
    exc: RequestValidationError
):
    errors = []

    for error in exc.errors():
        field = ".".join(
            str(item) for item in error["loc"][1:]
        )

        errors.append({
            "field": field,
            "message": error["msg"],
            "type": error["type"]
        })

    return JSONResponse(
        status_code=ERROR_STATUS_CODES[
            ErrorCode.VALIDATION_ERROR
        ],
        content=ErrorResponse.create(
            error_code=ErrorCode.VALIDATION_ERROR,
            message=ErrorResponse.get_message(
                ErrorCode.VALIDATION_ERROR
            ),
            data=errors
        )
    )


async def http_exception_handler(
    request: Request,
    exc: StarletteHTTPException
):
    error_code = {
        400: ErrorCode.BAD_REQUEST,
        401: ErrorCode.UNAUTHORIZED,
        403: ErrorCode.FORBIDDEN,
        404: ErrorCode.NOT_FOUND,
    }.get(exc.status_code)

    if error_code is None:
        return JSONResponse(
            status_code=exc.status_code,
            content=ErrorResponse.create(
                ErrorCode.INTERNAL_SERVER_ERROR,
                ErrorResponse.get_message(
                    ErrorCode.INTERNAL_SERVER_ERROR
                )
            )
        )

    return JSONResponse(
        status_code=exc.status_code,
        content=ErrorResponse.create(
            error_code=error_code,
            message=exc.detail or ErrorResponse.get_message(error_code)
        )
    )


async def global_exception_handler(
    request: Request,
    exc: Exception
):
    logger.exception(
        "Unhandled exception occurred",
        exc_info=exc
    )

    error_code = ErrorCode.INTERNAL_SERVER_ERROR

    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content=ErrorResponse.create(
            error_code=error_code,
            message=ErrorResponse.get_message(error_code)
        )
    )
