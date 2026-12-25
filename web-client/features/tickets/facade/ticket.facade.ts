import { TICKET_PAGE_SIZE } from "../config/ticket.config";
import ticketService from "../services/ticket.service";
import type { TicketRequest } from "../types/ticket.request";
import {
  TicketDeleteResponse,
  TicketListResponse,
  TicketResponse,
} from "../types/ticket.types";

const ticketFacade = {
  async getTickets(page: number, search: string): Promise<TicketListResponse> {
    try {
      const response = await ticketService.getAll({
        page,
        limit: TICKET_PAGE_SIZE,
        search: search.trim() || undefined,
      });

      return response;
    } catch (error) {
      console.error("Fetch Tickets Error:", error);

      return {
        success: false,
        error: true,
        message: "Failed to load tickets.",
        data: {
          items: [],
          total: 0,
          page,
          limit: TICKET_PAGE_SIZE,
          total_pages: 0,
        },
      };
    }
  },

  async updateTicket(id: string, data: TicketRequest): Promise<TicketResponse> {
    try {
      return await ticketService.update(id, data);
    } catch (error) {
      console.error("Update Ticket Error:", error);

      throw error;
    }
  },

  async deleteTicket(id: string): Promise<TicketDeleteResponse> {
    try {
      return await ticketService.delete(id);
    } catch (error) {
      console.error("Delete Ticket Error:", error);
      throw error;
    }
  },
};

export default ticketFacade;
