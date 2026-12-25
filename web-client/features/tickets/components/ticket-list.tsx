"use client";

import { useEffect, useState } from "react";

import GenericTable from "@/shared/components/table/GenericTable";

import Dialog from "@/shared/components/ui/Dialog";
import { TICKET_PAGE_SIZE } from "../config/ticket.config";
import ticketService from "../services/ticket.service";
import type { TicketListProps } from "../types/ticket.list";
import type { Ticket, TicketListResponse } from "../types/ticket.types";
import { ticketColumns } from "./ticket-columns";
import UpdateTicketForm from "./UpdateTicketForm";

const INITIAL_TICKETS: TicketListResponse = {
  data: {
    items: [],
    total: 0,
    page: 1,
    limit: TICKET_PAGE_SIZE,
    total_pages: 0,
  },
  success: false,
  error: false,
  message: "",
};

export default function TicketList({ search }: TicketListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [tickets, setTickets] = useState<TicketListResponse>(INITIAL_TICKETS);

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleEdit = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsEditDialogOpen(true);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      try {
        const response = await ticketService.getAll({
          page: currentPage,
          limit: TICKET_PAGE_SIZE,
          search: search.trim() || undefined,
        });

        setTickets(response);
      } catch (error) {
        console.error("Failed to fetch tickets:", error);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [search, currentPage]);

  return (
    <div className="mt-6">
      <GenericTable<Ticket>
        columns={ticketColumns}
        data={tickets.data.items}
        onEdit={handleEdit}
        onDelete={(ticket) => console.log("Delete ticket:")}
        pagination={{
          currentPage: tickets.data.page,
          totalPages: tickets.data.total_pages,
          totalItems: tickets.data.total,
          pageSize: tickets.data.limit,
          onPageChange: setCurrentPage,
        }}
      />

      <Dialog
        isOpen={isEditDialogOpen}
        onClose={() => setIsEditDialogOpen(false)}
        title="Edit Ticket"
        description="Update ticket information"
      >
        {selectedTicket && (
          <UpdateTicketForm ticket={selectedTicket} />
        )}
      </Dialog>
      
    </div>
  );
}