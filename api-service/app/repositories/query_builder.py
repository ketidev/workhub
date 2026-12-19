from psycopg import sql


def apply_search(
    query: sql.Composable,
    search: str | None,
    search_fields: list[str]
) -> tuple[sql.Composable, list[str]]:

    if not search or not search_fields:
        return query, []

    conditions = [
        sql.SQL("{} ILIKE {}").format(
            sql.Identifier(field),
            sql.Placeholder()
        )
        for field in search_fields
    ]

    query += sql.SQL(" WHERE ({})").format(
        sql.SQL(" OR ").join(conditions)
    )

    params = [f"%{search}%"] * len(search_fields)

    return query, params


def apply_pagination(
    query: sql.Composable,
    page: int | None,
    limit: int | None
) -> tuple[sql.Composable, list[int]]:

    if page is None or limit is None:
        return query, []

    offset = (page - 1) * limit

    query += sql.SQL(" LIMIT {} OFFSET {}").format(
        sql.Placeholder(),
        sql.Placeholder()
    )

    return query, [limit, offset]