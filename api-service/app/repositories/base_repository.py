import logging
from typing import TypeVar, Generic

from psycopg import sql
from psycopg.rows import dict_row
from pydantic import BaseModel

from app.config.database import get_connection


logger = logging.getLogger(__name__)

T = TypeVar("T", bound=BaseModel)


class BaseRepository(Generic[T]):

    def __init__(
        self,
        table_name: str,
        response_model: type[T],
        search_fields: list[str] | None = None

    ):
        self.table_name = table_name
        self.response_model = response_model
        self.search_fields = search_fields or []

    def create(self, data: dict) -> T:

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

    def get_all(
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

        params = []

        if search and self.search_fields:
            conditions = [
                sql.SQL("{} ILIKE {}").format(
                    sql.Identifier(field),
                    sql.Placeholder()
                )
                for field in self.search_fields
            ]

            where_clause = sql.SQL(" WHERE ({})").format(
                sql.SQL(" OR ").join(conditions)
            )

            query += where_clause
            count_query += where_clause

            params = [f"%{search}%"] * len(self.search_fields)

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:

                    cursor.execute(count_query, params)
                    total = cursor.fetchone()["count"]

                    if page is not None and limit is not None:
                        offset = (page - 1) * limit

                        query += sql.SQL(" LIMIT {} OFFSET {}").format(
                            sql.Placeholder(),
                            sql.Placeholder()
                        )

                        params.extend([limit, offset])

                    cursor.execute(query, params)
                    results = cursor.fetchall()

                    items = [
                        self.response_model.model_validate(row)
                        for row in results
                    ]

                    return items, total

        except Exception:
            logger.exception("%s.get_all failed", self.table_name)
            raise