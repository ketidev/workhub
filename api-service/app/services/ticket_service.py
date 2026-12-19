from app.repositories.ticket_repository import TicketRepository
from uuid import UUID

from app.repositories.ticket_repository import TicketRepository
from app.models.ticket.request import TicketCreateRequest
from app.models.ticket.response import TicketResponse
from app.schemas.api_response import PaginatedResponse

from app.models.ticket.request import TicketUpdateRequest
from app.models.ticket.response import TicketResponse

class TicketService:
    def __init__(self):
        self.ticket_repository = TicketRepository()

    def create_ticket(self, data: TicketCreateRequest) -> TicketResponse:
        data = data.model_dump(mode="json")
        return self.ticket_repository.create(data)


    def get_all_tickets(
        self,
        search: str | None = None,
        page: int | None = None,
        limit: int | None = None
    ) -> list[TicketResponse] | PaginatedResponse[TicketResponse]:

        items, total = self.ticket_repository.get_list(
            search=search,
            page=page,
            limit=limit
        )

        if page is None or limit is None:
            return items

        return PaginatedResponse(
            items=items,
            total=total,
            page=page,
            limit=limit,
            total_pages=(total + limit - 1) // limit
        )

    def get_ticket_by_id(self, ticket_id: UUID) -> TicketResponse | None:
     return self.ticket_repository.get_by_id(ticket_id)

    def update_ticket(
        self,
        ticket_id: UUID,
        ticket_data: TicketUpdateRequest
    ) -> TicketResponse | None:

        update_data = ticket_data.model_dump(
            exclude_unset=True,
            exclude_none=True
        )

        return self.ticket_repository.update(
            record_id=ticket_id,
            update_data=update_data
        )


    def delete_ticket(self, ticket_id: UUID) -> bool:
        return self.ticket_repository.delete(ticket_id)