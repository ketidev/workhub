from app.repositories.ticket_repository import TicketRepository
from app.models.ticket.request import TicketCreateRequest
from app.models.ticket.response import TicketResponse
from app.schemas.api_response import PaginatedResponse

class TicketService:
    def __init__(self):
        self.ticket_repository = TicketRepository()

    def create_ticket(self, data: TicketCreateRequest) -> TicketResponse:
        data = data.model_dump(mode="json")
        return self.ticket_repository.create(data)


    def get_all_tickets(
        self,
        search: str | None = None,
        page: int = 1,
        limit: int = 10
    ) -> PaginatedResponse[TicketResponse]:

        items, total = self.ticket_repository.get_all(
            search=search,
            page=page,
            limit=limit
        )

        return PaginatedResponse(
            items=items,
            total=total,
            page=page,
            limit=limit,
            total_pages=(total + limit - 1) // limit
        )