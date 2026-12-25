"use client";

import { useState } from "react";

import GenericTable from "@/shared/components/table/GenericTable";
import DeleteDialog from "@/shared/components/ui/DeleteDialog";
import Dialog from "@/shared/components/ui/Dialog";

import ticketFacade from "../facade/ticket.facade";
import useTickets from "../hooks/useTickets";

import type { TicketListProps } from "../types/ticket.list";
import type { Ticket } from "../types/ticket.types";

import { useNotification } from "@/shared/providers/NotificationProvider";
import { ticketColumns } from "./ticket-columns";
import UpdateTicketForm from "./UpdateTicketForm";

export default function TicketList({ search }: TicketListProps) {
  const {
    tickets,
    setCurrentPage,
    isLoading,
    error,
    refetch,
  } = useTickets(search);

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsEditDialogOpen(true);
  };

  const handleEditDialogClose = () => {
    setIsEditDialogOpen(false);
    setSelectedTicket(null);
  };

  const handleDeleteClick = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteDialogClose = () => {
    if (isDeleting) return;

    setIsDeleteDialogOpen(false);
    setSelectedTicket(null);
  };

  const { notify } = useNotification();

  const handleDeleteConfirm = async () => {
    if (!selectedTicket) return;

    try {
      setIsDeleting(true);

      await ticketFacade.deleteTicket(selectedTicket.id);
      await refetch();

      setIsDeleteDialogOpen(false);
      setSelectedTicket(null);

      notify("Ticket deleted successfully!", "success");
    } catch (error) {
      notify("Failed to delete ticket.", "error");
    } finally {
      setIsDeleting(false);
    }
  };
  
  return (
    <div className="mt-6">
      {error && (
        <p className="mb-4 text-sm text-red-600">{error}</p>
      )}

      {isLoading && tickets.data.items.length === 0 ? (
        <p className="py-8 text-center text-gray-500">
          Loading tickets...
        </p>
      ) : (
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
      )}

      <Dialog
        isOpen={isEditDialogOpen}
        onClose={handleEditDialogClose}
        title="Edit Ticket"
        description="Update ticket information"
      >
        {selectedTicket && (
          <UpdateTicketForm
            ticket={selectedTicket}
            onClose={handleEditDialogClose}
            onSuccess={refetch}
          />
        )}
      </Dialog>

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={handleDeleteDialogClose}
        onConfirm={handleDeleteConfirm}
        itemName={selectedTicket?.title}
        isDeleting={isDeleting}
      />
    </div>
  );
}