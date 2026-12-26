from app.services.ticket_service import TicketService

from ai.app.models.ticket_analysis import TicketAnalysis
from ai.app.models.ticket_search_result import TicketSearchResult
from ai.app.services.ticket_analysis import analyze_tickets

ticket_service = TicketService()

def search_tickets(
    search: str,
    page: int = 1,
    limit: int = 10,
) -> TicketSearchResult:
    """Search tickets using pagination and return matching tickets with their analysis."""

    result = ticket_service.get_all_tickets(
        search=search,
        page=page,
        limit=limit,
    )

    tickets = result.items
    analysis = analyze_tickets(tickets)

    return TicketSearchResult(
        tickets=tickets,
        analysis=analysis,
    )