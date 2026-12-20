import { Priority } from "./enums/priority";
import { Status } from "./enums/status";

export interface Ticket {
  id: string;
  title: string;
  description: string | null;
  customer_name: string;
  customer_email: string;
  status: Status;
  priority: Priority;
  created_at: string;
  updated_at: string;
}

export interface TicketPagination {
  items: Ticket[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface TicketListResponse {
  data: TicketPagination;
  success: boolean;
  error: boolean;
  message: string;
}
