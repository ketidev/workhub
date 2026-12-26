import API_ENDPOINTS from "@/shared/config/endpoints";

import { ApiService } from "@/shared/services/api.service";
import { TicketQueryParams } from "../types/ticket.params";
import { TicketRequest } from "../types/ticket.request";
import type {
  Ticket,
  TicketDeleteResponse,
  TicketListResponse,
  TicketResponse,
} from "../types/ticket.types";

export type UpdateTicketPayload = Partial<TicketRequest>;

class TicketService {
  private readonly api = new ApiService();

  getAll(params?: TicketQueryParams): Promise<TicketListResponse> {
    return this.api.get<TicketListResponse>(API_ENDPOINTS.tickets.root, {
      params: {
        ...params,
        search: params?.search?.trim() || undefined,
      },
    });
  }

  getById(id: string): Promise<Ticket> {
    return this.api.get<Ticket>(API_ENDPOINTS.tickets.byId(id));
  }

  create(payload: TicketRequest): Promise<TicketResponse> {
    return this.api.post<TicketResponse>(API_ENDPOINTS.tickets.root, payload, {
      showGlobalLoading: false,
    });
  }

  update(id: string, payload: UpdateTicketPayload): Promise<TicketResponse> {
    return this.api.patch<TicketResponse>(
      API_ENDPOINTS.tickets.byId(id),
      payload,
    );
  }

  delete(id: string): Promise<TicketDeleteResponse> {
    return this.api.delete<TicketDeleteResponse>(
      API_ENDPOINTS.tickets.byId(id),
      {
        showGlobalLoading: false,
      },
    );
  }
}

const ticketService = new TicketService();

export default ticketService;
