from app.repositories.ticket_repository import TicketRepository
from app.models.ticket.request import TicketCreateRequest


class TicketService:
    def __init__(self):
        self.ticket_repository = TicketRepository()

    def create_ticket(self, data: TicketCreateRequest):
        data = data.model_dump(mode="json")
        return self.ticket_repository.create(data)