"use client";

import { useEffect, useState } from "react";

import GenericTable from "@/shared/components/table/GenericTable";

import DeleteDialog from "@/shared/components/ui/DeleteDialog";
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
  const [tickets, setTickets] =
    useState<TicketListResponse>(INITIAL_TICKETS);

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsEditDialogOpen(true);
  };

  const handleDeleteClick = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedTicket) return;

    try {
      setIsDeleting(true);

      await ticketService.delete(selectedTicket.id);

      setIsDeleteDialogOpen(false);
      setSelectedTicket(null);

    } catch (error) {
      console.error("Delete Error:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditClose = () => {
    setIsEditDialogOpen(false);
    setSelectedTicket(null);
  };

  const handleDeleteClose = () => {
    setIsDeleteDialogOpen(false);
    setSelectedTicket(null);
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
  }, [search, currentPage, isEditDialogOpen, isDeleteDialogOpen]);

  return (
    <div className="mt-6">
      <GenericTable<Ticket>
        columns={ticketColumns}
        data={tickets.data.items}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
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
        onClose={handleEditClose}
        title="Edit Ticket"
        description="Update ticket information"
      >
        {selectedTicket && (
          <UpdateTicketForm
            ticket={selectedTicket}
            onClose={handleEditClose}
          />
        )}
      </Dialog>

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={handleDeleteClose}
        onConfirm={handleDeleteConfirm}
        itemName={selectedTicket?.title}
        isDeleting={isDeleting}
      />
    </div>
  );
}