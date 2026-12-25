import type { TableColumn } from "@/shared/types/table.types";
import type { Ticket } from "../types/ticket.types";

const statusStyles: Record<Ticket["status"], string> = {
  OPEN: "bg-blue-50 text-blue-600",
  IN_PROGRESS: "bg-amber-50 text-amber-600",
  CLOSED: "bg-green-50 text-green-600",
  RESOLVED: "bg-green-100 text-green-700",
};

const priorityStyles: Record<Ticket["priority"], string> = {
  LOW: "bg-gray-100 text-gray-600",
  MEDIUM: "bg-amber-50 text-amber-600",
  HIGH: "bg-red-50 text-red-600",
  URGENT: "bg-red-100 text-red-700",
};

const statusLabels: Record<Ticket["status"], string> = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  CLOSED: "Closed",
  RESOLVED: "Resolved",
};

const priorityLabels: Record<Ticket["priority"], string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
};

export const ticketColumns: TableColumn<Ticket>[] = [
  {
    key: "title",
    label: "Ticket",
    className: "font-medium text-gray-900",
  },
  {
    key: "description",
    label: "Description",
  },
  {
    key: "customer_name",
    label: "Customer",
  },
  {
    key: "customer_email",
    label: "Email",
  },
  {
    key: "status",
    label: "Status",
    render: (value) => {
      const status = String(value) as Ticket["status"];

      return (
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
        >
          {statusLabels[status]}
        </span>
      );
    },
  },
  {
    key: "priority",
    label: "Priority",
    render: (value) => {
      const priority = String(value) as Ticket["priority"];

      return (
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles[priority]}`}
        >
          {priorityLabels[priority]}
        </span>
      );
    },
  },
  {
    key: "created_at",
    label: "Created",
    render: (value) =>
      value ? new Date(String(value)).toLocaleDateString() : "—",
  },
];