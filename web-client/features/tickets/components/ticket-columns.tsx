
import type { TableColumn } from "@/shared/types/table.types";
import type { Ticket } from "../types/ticket.types";

const statusStyles: Record<Ticket["status"], string> = {
  open: "bg-blue-50 text-blue-600",
  in_progress: "bg-amber-50 text-amber-600",
  closed: "bg-green-50 text-green-600",
};

const priorityStyles: Record<Ticket["priority"], string> = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-amber-50 text-amber-600",
  high: "bg-red-50 text-red-600",
};

export const ticketColumns: TableColumn<Ticket>[] = [
  {
    key: "title",
    label: "Ticket",
    className: "font-medium text-gray-900",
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
      const status = value as Ticket["status"];

      return (
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
        >
          {status.replace("_", " ")}
        </span>
      );
    },
  },
  {
    key: "priority",
    label: "Priority",
    render: (value) => {
      const priority = value as Ticket["priority"];

      return (
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${priorityStyles[priority]}`}
        >
          {priority}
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
