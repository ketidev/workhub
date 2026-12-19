from typing import TypeVar, Generic, Type

from psycopg.rows import dict_row
from pydantic import BaseModel

from app.config.database import get_connection


T = TypeVar("T", bound=BaseModel)


class BaseRepository(Generic[T]):

    def __init__(
        self,
        table_name: str,
        response_model: Type[T]
    ):
        self.table_name = table_name
        self.response_model = response_model

    def create(self, data: dict) -> T:
        columns = ", ".join(data.keys())
        placeholders = ", ".join(["%s"] * len(data))

        query = f"""
            INSERT INTO {self.table_name} ({columns})
            VALUES ({placeholders})
            RETURNING *;
        """

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:
                    cursor.execute(query, tuple(data.values()))
                    result = cursor.fetchone()

                    return self.response_model.model_validate(result)

        except Exception as error:
            print(f"{self.table_name}.create failed: {error}")
            raise

    