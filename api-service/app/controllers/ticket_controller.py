from fastapi import APIRouter, status

from app.models.ticket import TicketCreate, TicketResponse
from app.schemas.api_response import ApiResponse
from app.services.ticket_service import TicketService


router = APIRouter(
    prefix="/api/tickets",
    tags=["Tickets"]
)

ticket_service = TicketService()


@router.post(
    "",
    response_model=ApiResponse[TicketResponse],
    status_code=status.HTTP_201_CREATED
)
def create_ticket(ticket_data: TicketCreate) -> ApiResponse[TicketResponse]:

    ticket = ticket_service.create_ticket(ticket_data)

    return ApiResponse(
        success=True,
        error=False,
        message="Created successfully",
        data=ticket
    )