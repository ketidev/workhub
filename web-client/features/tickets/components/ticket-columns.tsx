import { Pencil, Trash2 } from "lucide-react";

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

const statusLabels: Record<Ticket["status"], string> = {
  open: "Open",
  in_progress: "In Progress",
  closed: "Closed",
};

const priorityLabels: Record<Ticket["priority"], string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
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
      const status = String(value).toLowerCase() as Ticket["status"];

      console.log("STATUS:", value);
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
      const priority = String(value).toLowerCase() as Ticket["priority"];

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
  {
    key: "id",
    label: "Actions",
    render: () => (
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-md p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
          title="Edit"
        >
          <Pencil size={16} />
        </button>

        <button
  type="button"
  className="rounded-md p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700"
  title="Delete"
>
  <Trash2 size={16} />
</button>
      </div>
    ),
  },
];