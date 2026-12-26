from collections import Counter

from ai.app.models.ticket_analysis import TicketAnalysis

def analyze_tickets(tickets: list[dict]) -> TicketAnalysis:
    """Analyze tickets and group them by status and priority."""

    status_counts = Counter(
        ticket["status"] for ticket in tickets
    )

    priority_counts = Counter(
        ticket["priority"] for ticket in tickets
    )

    return TicketAnalysis(
        total=len(tickets),
        by_status=dict(status_counts),
        by_priority=dict(priority_counts),
    )