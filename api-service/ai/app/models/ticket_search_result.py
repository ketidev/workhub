from pydantic import BaseModel

from app.models.ticket.response import TicketResponse
from ai.app.models.ticket_analysis import TicketAnalysis


class TicketSearchResult(BaseModel):
    tickets: list[TicketResponse]
    analysis: TicketAnalysis