import { Ticket } from "./ticket.types";

export type CreateTicketPayload = Omit<
  Ticket,
  "id" | "created_at" | "updated_at"
>;
