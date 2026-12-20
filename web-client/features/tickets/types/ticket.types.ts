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

export interface TicketListResponse {
  data: Ticket[];
  success: boolean;
  error: boolean;
  message: string;
}
