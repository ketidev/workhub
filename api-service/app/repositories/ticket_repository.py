from psycopg.rows import dict_row

from app.config.database import get_connection
from app.models.ticket import TicketCreate, TicketResponse


class TicketRepository:

    def create(self, ticket_data: TicketCreate) -> TicketResponse:
        query = """
            INSERT INTO tickets (
                title,
                description,
                customer_name,
                customer_email,
                priority
            )
            VALUES (%s, %s, %s, %s, %s)
            RETURNING *;
        """

        values = (
            ticket_data.title,
            ticket_data.description,
            ticket_data.customer_name,
            ticket_data.customer_email,
            ticket_data.priority.value
        )

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:
                    cursor.execute(query, values)
                    result = cursor.fetchone()

                    if result is None:
                        raise RuntimeError("Ticket creation failed: no data returned")

                    return TicketResponse.model_validate(result)

        except Exception as error:
            print(f"TicketRepository.create failed: {error}")
            raise