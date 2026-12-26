from pydantic import BaseModel


class TicketAnalysis(BaseModel):
    total: int
    by_status: dict[str, int]
    by_priority: dict[str, int]