from app.repositories.dashboard_repository import DashboardRepository
from app.models.dashboard.response import (
    DashboardResponse,
    TicketStatusCounts,
    TicketPriorityCounts,
    TicketsOverTimeItem,
)


class DashboardService:

    def __init__(self):
        self.repository = DashboardRepository()

    def get_summary(self) -> DashboardResponse:

        status_counts = self.repository.get_status_counts()
        priority_counts = self.repository.get_priority_counts()
        tickets_over_time = self.repository.get_tickets_over_time()

        return DashboardResponse(
            total_tickets=sum(status_counts.values()),
            status_counts=TicketStatusCounts(**status_counts),
            priority_counts=TicketPriorityCounts(**priority_counts),
            tickets_over_time=[
                TicketsOverTimeItem(**item)
                for item in tickets_over_time
            ],
        )