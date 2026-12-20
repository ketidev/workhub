
import { Plus } from "lucide-react";
import Link from "next/link";

export default function TicketListHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center mt-3 mb-3 ">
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
  );
}
