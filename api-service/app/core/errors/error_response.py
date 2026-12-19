
import json
from pathlib import Path

from app.core.errors.error_codes import ErrorCode


ERROR_MESSAGES_PATH = Path(__file__).with_name("error_messages.json")


with open(ERROR_MESSAGES_PATH, "r", encoding="utf-8") as file:
    ERROR_MESSAGES = json.load(file)


class ErrorResponse:

    @staticmethod
    def get_message(
        error_code: ErrorCode,
        params: dict | None = None
    ) -> str:

        error_data = ERROR_MESSAGES.get(error_code.value)

        if error_data is None:
            raise ValueError(
                f"Error message not configured: {error_code.value}"
            )

        message = error_data["message"]

        return message.format(**(params or {}))

    @staticmethod
    def create(
        error_code: ErrorCode,
        message: str,
        data=None
    ) -> dict:

        return {
            "success": False,
            "error": True,
            "code": error_code.value,
            "message": message,
            "data": data
        }
