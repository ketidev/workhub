import { PriorityEnum } from "./enums/priority";
import { StatusEnum } from "./enums/status";

export interface Ticket {
  id: string;
  title: string;
  description: string | null;
  customer_name: string;
  customer_email: string;
  status: StatusEnum;
  priority: PriorityEnum;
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

export interface ApiResponse<T> {
  success: boolean;
  error: boolean;
  message: string;
  data: T | null;
}

export type TicketListResponse = ApiResponse<TicketPagination>;

export type TicketResponse = ApiResponse<Ticket>;

export type TicketDeleteResponse = ApiResponse<null>;
