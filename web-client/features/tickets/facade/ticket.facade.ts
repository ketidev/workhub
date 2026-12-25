import ticketService from "../services/ticket.service";
import type { TicketRequest } from "../types/ticket.request";
import { TicketDeleteResponse, TicketResponse } from "../types/ticket.types";

const ticketFacade = {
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
