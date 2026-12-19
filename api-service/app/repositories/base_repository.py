import logging
from typing import TypeVar, Generic
from uuid import UUID

from psycopg import sql
from psycopg.rows import dict_row
from pydantic import BaseModel

from app.config.database import get_connection

from app.repositories.query_builder import (
    apply_search,
    apply_pagination
)

logger = logging.getLogger(__name__)

T = TypeVar("T", bound=BaseModel)


class BaseRepository(Generic[T]):

    def __init__(
        self,
        table_name: str,
        response_model: type[T],
        search_fields: list[str] | None = None,
        order_by: str = "created_at",
        order_direction: str = "DESC"
    ):
        self.table_name = table_name
        self.response_model = response_model
        self.search_fields = search_fields or []
        self.order_by = order_by
        self.order_direction = order_direction

    def create(self, data: dict[str, object]) -> T:

        columns = [
            sql.Identifier(column)
            for column in data.keys()
        ]

        query = sql.SQL("""
            INSERT INTO {} ({})
            VALUES ({})
            RETURNING *;
        """).format(
            sql.Identifier(self.table_name),
            sql.SQL(", ").join(columns),
            sql.SQL(", ").join(
                sql.Placeholder() for _ in data
            )
        )

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:
                    cursor.execute(query, tuple(data.values()))
                    result = cursor.fetchone()

                    return self.response_model.model_validate(result)

        except Exception:
            logger.exception("%s.create failed", self.table_name)
            raise

    def get_list(
        self,
        search: str | None = None,
        page: int | None = None,
        limit: int | None = None
    ) -> tuple[list[T], int]:

        query = sql.SQL("SELECT * FROM {}").format(
            sql.Identifier(self.table_name)
        )

        count_query = sql.SQL("SELECT COUNT(*) FROM {}").format(
            sql.Identifier(self.table_name)
        )

        query, search_params = apply_search(
            query, search, self.search_fields
        )

        query += sql.SQL(" ORDER BY {} {}").format(
            sql.Identifier(self.order_by),
            sql.SQL(self.order_direction)
        )

        count_query, _ = apply_search(
            count_query, search, self.search_fields
        )

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:

                    cursor.execute(count_query, search_params)
                    total = cursor.fetchone()["count"]

                    query, pagination_params = apply_pagination(
                        query, page, limit
                    )

                    cursor.execute(
                        query,
                        search_params + pagination_params
                    )

                    results = cursor.fetchall()

                    items = [
                        self.response_model.model_validate(row)
                        for row in results
                    ]

                    return items, total

        except Exception:
            logger.exception("%s.get_list failed", self.table_name)
            raise        

    def get_by_id(self, record_id: UUID) -> T | None:

        query = sql.SQL(
            "SELECT * FROM {} WHERE id = {}"
        ).format(
            sql.Identifier(self.table_name),
            sql.Placeholder()
        )

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:

                    cursor.execute(query, (record_id,))
                    result = cursor.fetchone()

                    if result is None:
                        return None

                    return self.response_model.model_validate(result)

        except Exception:
            logger.exception("%s.get_by_id failed", self.table_name)
            raise

    def _build_update_query(self, update_data: dict[str, object]):
        fields = [
            sql.SQL("{} = {}").format(
                sql.Identifier(key),
                sql.Placeholder()
            )
            for key in update_data
        ]

        query = sql.SQL(
            "UPDATE {} SET {} WHERE id = {} RETURNING *"
        ).format(
            sql.Identifier(self.table_name),
            sql.SQL(", ").join(fields),
            sql.Placeholder()
        )

        return query

    def update(
        self,
        record_id: UUID,
        update_data: dict[str, object]
    ) -> T | None:

        if not update_data:
            return self.get_by_id(record_id)

        query = self._build_update_query(update_data)

        params = list(update_data.values()) + [record_id]

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:

                    cursor.execute(query, params)
                    result = cursor.fetchone()

                    if result is None:
                        return None

                    return self.response_model.model_validate(result)

        except Exception:
            logger.exception("%s.update failed", self.table_name)
            raise

    def delete(self, record_id: UUID) -> bool:

        query = sql.SQL(
            "DELETE FROM {} WHERE id = {} RETURNING id"
        ).format(
            sql.Identifier(self.table_name),
            sql.Placeholder()
        )

        try:
            with get_connection() as connection:
                with connection.cursor() as cursor:
                    cursor.execute(query, (record_id,))
                    result = cursor.fetchone()

                    return result is not None

        except Exception:
            logger.exception("%s.delete failed", self.table_name)
            raise