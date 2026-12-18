from fastapi import APIRouter, HTTPException, status

from app.models.ticket import TicketCreate, TicketResponse
from app.services.ticket_service import TicketService


router = APIRouter(prefix="/api/tickets", tags=["Tickets"])

ticket_service = TicketService()


@router.post(
    "",
    response_model=TicketResponse,
    status_code=status.HTTP_201_CREATED
)
def create_ticket(ticket_data: TicketCreate):
    try:
        return ticket_service.create_ticket(ticket_data)

    except Exception as error:
        print(f"Error creating ticket: {error}")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error while creating ticket"
        )