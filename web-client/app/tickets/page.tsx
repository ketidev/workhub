
"use client";

import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import GenericTable from "@/shared/components/table/GenericTable";
import { ticketColumns } from "../../features/tickets/components/ticket-columns";
import type { Ticket } from "../../features/tickets/types/ticket.types";

const mockTickets: Ticket[] = [
  {
    id: "1",
    title: "Login authentication issue",
    description: "Unable to log into account",
    customer_name: "John Smith",
    customer_email: "john@example.com",
    status: "open",
    priority: "high",
    created_at: "2026-12-18T10:30:00",
    updated_at: "2026-12-18T10:30:00",
  },
  {
    id: "2",
    title: "Payment failed",
    description: "Payment transaction failed",
    customer_name: "Sarah Johnson",
    customer_email: "sarah@example.com",
    status: "in_progress",
    priority: "medium",
    created_at: "2026-12-17T09:15:00",
    updated_at: "2026-12-18T11:00:00",
  },
  {
    id: "3",
    title: "Dashboard loading issue",
    description: "Dashboard takes too long to load",
    customer_name: "Michael Brown",
    customer_email: "michael@example.com",
    status: "closed",
    priority: "low",
    created_at: "2026-12-16T14:20:00",
    updated_at: "2026-12-17T16:00:00",
  },
  {
    id: "4",
    title: "Password reset request",
    description: "Password reset email not received",
    customer_name: "Emily Davis",
    customer_email: "emily@example.com",
    status: "open",
    priority: "medium",
    created_at: "2026-12-15T08:45:00",
    updated_at: "2026-12-15T08:45:00",
  },
  {
    id: "5",
    title: "Profile update problem",
    description: "Cannot update profile information",
    customer_name: "David Wilson",
    customer_email: "david@example.com",
    status: "in_progress",
    priority: "high",
    created_at: "2026-12-14T12:00:00",
    updated_at: "2026-12-15T10:00:00",
  },
  {
    id: "6",
    title: "Notification not working",
    description: "Notifications are not being delivered",
    customer_name: "Olivia Taylor",
    customer_email: "olivia@example.com",
    status: "open",
    priority: "low",
    created_at: "2026-12-13T15:30:00",
    updated_at: "2026-12-13T15:30:00",
  },
  {
    id: "7",
    title: "API integration error",
    description: "Third-party API returns an error",
    customer_name: "James Anderson",
    customer_email: "james@example.com",
    status: "closed",
    priority: "high",
    created_at: "2026-12-12T11:10:00",
    updated_at: "2026-12-13T09:00:00",
  },
];

export default function TicketsPage() {
  const [search, setSearch] = useState("");
  const [tickets, setTickets] = useState(mockTickets);

  const filteredTickets = tickets.filter((ticket) =>
    [
      ticket.title,
      ticket.customer_name,
      ticket.customer_email,
      ticket.status,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleEdit = (ticket: Ticket) => {
    console.log("Edit ticket:", ticket);
  };

  const handleDelete = (ticket: Ticket) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${ticket.title}"?`
    );

    if (confirmed) {
      setTickets((prev) =>
        prev.filter((item) => item.id !== ticket.id)
      );
    }
  };

  return (
    <section className="w-full">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Tickets
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and track all your support tickets in one place.
          </p>
        </div>

        <Link
          href="/tickets/create"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#6C47FF] px-4 text-sm font-medium text-white transition-colors hover:bg-[#5835E5]"
        >
          <Plus size={18} />
          Add Ticket
        </Link>
      </div>

      <div className="mt-8 max-w-md">
        <div className="flex h-11 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3.5 transition-all focus-within:border-[#6C47FF] focus-within:ring-4 focus-within:ring-[#6C47FF]/10">
          <Search size={19} className="shrink-0 text-gray-400" />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tickets..."
            className="h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="mt-6">
        <GenericTable<Ticket>
          columns={ticketColumns}
          data={filteredTickets}
          onEdit={handleEdit}
          onDelete={handleDelete}
          pageSize={5}
        />
      </div>
    </section>
  );
}
