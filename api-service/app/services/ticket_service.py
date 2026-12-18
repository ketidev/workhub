from app.repositories.ticket_repository import TicketRepository
from app.models.ticket import TicketCreate


class TicketService:
    def __init__(self):
        self.ticket_repository = TicketRepository()

    def create_ticket(self, ticket_data: TicketCreate):
        return self.ticket_repository.create(ticket_data)