from datetime import date

from pydantic import BaseModel


class TicketStatusCounts(BaseModel):
    open: int = 0
    in_progress: int = 0
    resolved: int = 0
    closed: int = 0


class TicketPriorityCounts(BaseModel):
    low: int = 0
    medium: int = 0
    high: int = 0
    urgent: int = 0


class TicketsOverTimeItem(BaseModel):
    date: date
    count: int


class DashboardResponse(BaseModel):
    total_tickets: int
    status_counts: TicketStatusCounts
    priority_counts: TicketPriorityCounts
    tickets_over_time: list[TicketsOverTimeItem]
