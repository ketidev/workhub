
from app.services.ticket_service import TicketService


ticket_service = TicketService()


async def search_tickets(search: str) -> list[dict]:
    """Search tickets by title, description, or customer name."""

    result = ticket_service.get_all_tickets(
        search=search,
        page=1,
        limit=10,
    )

    return [
        ticket.model_dump(mode="json")
        for ticket in result.items
    ]
