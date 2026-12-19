from app.models.ticket import TicketCreate, TicketResponse
from app.config.database import get_connection
from psycopg.rows import dict_row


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

        try:
            with get_connection() as connection:
                with connection.cursor(row_factory=dict_row) as cursor:
                    cursor.execute(
                        query,
                        (
                            ticket_data.title,
                            ticket_data.description,
                            ticket_data.customer_name,
                            ticket_data.customer_email,
                            ticket_data.priority.value
                        )
                    )

                    result = cursor.fetchone()

                    return TicketResponse(**result)

        except Exception as error:
            print(f"TicketRepository.create error: {error}")
            raise