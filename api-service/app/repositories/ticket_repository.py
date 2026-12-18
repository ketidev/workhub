from uuid import uuid4
from datetime import datetime, timezone

from app.models.ticket import TicketStatus, TicketCreate

class TicketRepository:
    def __init__(self):
        self.tickets = []

    def create(self, ticket_data: TicketCreate):
        try:
            ticket = {
                "id": uuid4(),
                **ticket_data.model_dump(),
                "status": TicketStatus.OPEN,
                "created_at": datetime.now(timezone.utc),
                "updated_at": datetime.now(timezone.utc)
            }

            self.tickets.append(ticket)

            return ticket

        except Exception as error:
            print(f"TicketRepository.create error: {error}")
            raise