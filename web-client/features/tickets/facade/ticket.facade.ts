import { TICKET_PAGE_SIZE } from "../config/ticket.config";
import ticketService from "../services/ticket.service";
import type { TicketRequest } from "../types/ticket.request";

import type {
  TicketDeleteResponse,
  TicketListResponse,
  TicketResponse,
} from "../types/ticket.types";

const ticketFacade = {
  getTickets(page: number, search: string): Promise<TicketListResponse> {
    return ticketService.getAll({
      page,
      limit: TICKET_PAGE_SIZE,
      search: search.trim() || undefined,
    });
  },

  updateTicket(id: string, data: TicketRequest): Promise<TicketResponse> {
    return ticketService.update(id, data);
  },

  deleteTicket(id: string): Promise<TicketDeleteResponse> {
    return ticketService.delete(id);
  },
};

export default ticketFacade;
