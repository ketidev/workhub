from uuid import UUID

from fastapi import APIRouter, Query, status, HTTPException

from app.schemas.api_response import ApiResponse, PaginatedResponse
from app.models.ticket.request import TicketCreateRequest
from app.models.ticket.request import TicketUpdateRequest
from app.models.ticket.response import TicketResponse
from app.services.ticket_service import TicketService
from app.core.response.response_factory import ResponseFactory
from app.models.enums.response_messages import ResponseMessage

router = APIRouter(tags=["Tickets"])

ticket_service = TicketService()


@router.post(
    "",
    response_model=ApiResponse[TicketResponse],
    status_code=status.HTTP_201_CREATED
)

def create_ticket(
    ticket_data: TicketCreateRequest
) -> ApiResponse[TicketResponse]:

    ticket = ticket_service.create_ticket(ticket_data)

    return ApiResponse(
        success=True,
        error=False,
       message=ResponseFactory.create(
            ResponseMessage.CREATED,
            __name__
        ),
        data=ticket
    )

@router.get(
    "",
    response_model=ApiResponse[
        list[TicketResponse] | PaginatedResponse[TicketResponse]
    ],
    status_code=status.HTTP_200_OK
)

def get_all_tickets(
    search: str | None = Query(default=None),
    page: int | None = Query(default=None, ge=1),
    limit: int | None = Query(default=None, ge=1, le=100)
) -> ApiResponse[
    list[TicketResponse] | PaginatedResponse[TicketResponse]
]:

    tickets = ticket_service.get_all_tickets(
        search=search,
        page=page,
        limit=limit
    )

    return ApiResponse(
        success=True,
        error=False,
        message=ResponseFactory.create(
            ResponseMessage.LIST_RETRIEVED,
            __name__
        ),
        data=tickets
    )

@router.get(
    "/{ticket_id}",
    response_model=ApiResponse[TicketResponse],
    status_code=status.HTTP_200_OK
)
def get_ticket_by_id(
    ticket_id: UUID
) -> ApiResponse[TicketResponse]:

    ticket = ticket_service.get_ticket_by_id(ticket_id)

    if ticket is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=ResponseFactory.create(
                ResponseMessage.NOT_FOUND,
                __name__
            )
        )

    return ApiResponse(
        success=True,
        error=False,
        message=ResponseFactory.create(
            ResponseMessage.RETRIEVED,
            __name__
        ),
        data=ticket
    )

@router.patch(
    "/{ticket_id}",
    response_model=ApiResponse[TicketResponse],
    status_code=status.HTTP_200_OK
)
def update_ticket(
    ticket_id: UUID,
    ticket_data: TicketUpdateRequest
) -> ApiResponse[TicketResponse]:

    ticket = ticket_service.update_ticket(
        ticket_id,
        ticket_data
    )

    if ticket is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=ResponseFactory.create(
                ResponseMessage.NOT_FOUND,
                __name__
            )
        )

    return ApiResponse(
        success=True,
        error=False,
        message=ResponseFactory.create(
            ResponseMessage.UPDATED,
            __name__
        ),
        data=ticket
    )



@router.delete(
    "/{ticket_id}",
    response_model=ApiResponse[None],
    status_code=status.HTTP_200_OK
)
def delete_ticket(ticket_id: UUID) -> ApiResponse[None]:

    deleted = ticket_service.delete_ticket(ticket_id)

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=ResponseFactory.create(
                ResponseMessage.NOT_FOUND,
                __name__
            )
        )

    return ApiResponse(
        success=True,
        error=False,
        message=ResponseFactory.create(
            ResponseMessage.DELETED,
            __name__
        ),
        data=None
    )