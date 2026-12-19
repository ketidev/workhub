from app.models.ticket.response import TicketResponse
from app.repositories.base_repository import BaseRepository


class TicketRepository(BaseRepository[TicketResponse]):

    def __init__(self):
        super().__init__(
            table_name="tickets",
            response_model=TicketResponse,
            search_fields=["title", "description", "customer_name"],
            order_by="created_at",
            order_direction="DESC"
        )