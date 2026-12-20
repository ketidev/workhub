
"use client";

import { useEffect, useState } from "react";

import GenericTable from "@/shared/components/table/GenericTable";

import ticketService from "../services/ticket.service";
import { TicketListProps } from "../types/ticket.list";
import type { Ticket, TicketListResponse } from "../types/ticket.types";
import { ticketColumns } from "./ticket-columns";

export default function TicketList({ search }: TicketListProps) {
  const [tickets, setTickets] = useState<TicketListResponse>({
    data: [],
    success: false,
    error: false,
    message: "",
  });

  useEffect(() => {
    const timeout = setTimeout(async () => {
      try {
        const response = await ticketService.getAll(search.trim() || undefined);
        setTickets(response);
      } catch (error) {
        console.error("Failed to fetch tickets:", error);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <div className="mt-6">
      <GenericTable<Ticket>
        columns={ticketColumns}
        data={tickets.data}
        pageSize={5}
      />
    </div>
  );
}
