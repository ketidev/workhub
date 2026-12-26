import { Ticket } from "./ticket.types";

export type TicketRequest = Omit<Ticket, "id" | "created_at" | "updated_at">;
