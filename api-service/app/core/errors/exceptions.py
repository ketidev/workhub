
from app.core.errors.error_codes import ErrorCode
from app.core.errors.error_response import ErrorResponse


class AppException(Exception):

    def __init__(
        self,
        error_code: ErrorCode,
        params: dict | None = None,
        data=None
    ):
        self.error_code = error_code
        self.message = ErrorResponse.get_message(
            error_code,
            params
        )
        self.data = data

        super().__init__(self.message)
