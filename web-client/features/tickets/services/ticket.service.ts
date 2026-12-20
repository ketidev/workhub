import API_ENDPOINTS from "@/shared/config/endpoints";

import { ApiService } from "@/shared/services/api.service";
import type { Ticket, TicketListResponse } from "../types/ticket.types";

export type CreateTicketPayload = Omit<
  Ticket,
  "id" | "created_at" | "updated_at"
>;

export type UpdateTicketPayload = Partial<CreateTicketPayload>;

class TicketService {
  private readonly api = new ApiService();

  getAll(search?: string): Promise<TicketListResponse> {
    return this.api.get<TicketListResponse>(API_ENDPOINTS.tickets.root, {
      params: search ? { search } : undefined,
    });
  }

  getById(id: string): Promise<Ticket> {
    return this.api.get<Ticket>(API_ENDPOINTS.tickets.byId(id));
  }

  create(payload: CreateTicketPayload): Promise<Ticket> {
    return this.api.post<Ticket>(API_ENDPOINTS.tickets.root, payload);
  }

  update(id: string, payload: UpdateTicketPayload): Promise<Ticket> {
    return this.api.put<Ticket>(API_ENDPOINTS.tickets.byId(id), payload);
  }

  delete(id: string): Promise<void> {
    return this.api.delete<void>(API_ENDPOINTS.tickets.byId(id));
  }
}

const ticketService = new TicketService();

export default ticketService;
