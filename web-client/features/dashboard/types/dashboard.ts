export interface TicketStatusCounts {
  open: number;
  in_progress: number;
  resolved: number;
  closed: number;
}

export interface TicketPriorityCounts {
  low: number;
  medium: number;
  high: number;
  urgent: number;
}

export interface TicketsOverTimeItem {
  date: string;
  count: number;
}

export interface DashboardResponse {
  total_tickets: number;
  status_counts: TicketStatusCounts;
  priority_counts: TicketPriorityCounts;
  tickets_over_time: TicketsOverTimeItem[];
}

export interface DashboardStatsProps {
  totalTickets: number;
  statusCounts?: DashboardResponse["status_counts"];
}

export interface TicketsOverTimeChartProps {
  data: DashboardResponse["tickets_over_time"];
}

export interface TicketsByPriorityChartProps {
  data?: DashboardResponse["priority_counts"];
}
