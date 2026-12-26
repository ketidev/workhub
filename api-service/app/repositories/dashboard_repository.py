import logging

from psycopg.rows import dict_row

from app.config.database import get_connection

logger = logging.getLogger(__name__)


class DashboardRepository:

    def get_status_counts(self) -> dict[str, int]:

        query = """
            SELECT
                status,
                COUNT(*) AS count
            FROM tickets
            GROUP BY status;
        """

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:
                    cursor.execute(query)
                    results = cursor.fetchall()

                    return {
                        row["status"].lower(): row["count"]
                        for row in results
                    }

        except Exception:
            logger.exception("DashboardRepository.get_status_counts failed")
            raise

    def get_priority_counts(self) -> dict[str, int]:

        query = """
            SELECT
                priority,
                COUNT(*) AS count
            FROM tickets
            GROUP BY priority;
        """

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:
                    cursor.execute(query)
                    results = cursor.fetchall()

                    return {
                        row["priority"].lower(): row["count"]
                        for row in results
                    }

        except Exception:
            logger.exception("DashboardRepository.get_priority_counts failed")
            raise

    def get_tickets_over_time(self) -> list[dict]:
        query = """
            SELECT
                DATE(created_at) AS date,
                COUNT(*) AS count
            FROM tickets
            WHERE created_at >= CURRENT_DATE - INTERVAL '29 days'
            GROUP BY DATE(created_at)
            ORDER BY date ASC;
        """

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:
                    cursor.execute(query)
                    results = cursor.fetchall()

                    return results

        except Exception:
            logger.exception(
                "DashboardRepository.get_tickets_over_time failed"
            )
            raise