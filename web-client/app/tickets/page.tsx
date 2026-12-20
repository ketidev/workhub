
"use client";

import { useState } from "react";

import TicketList from "@/features/tickets/components/ticket-list";
import TicketListHeader from "@/features/tickets/components/ticket-list-header/TicketListHeader";
import SearchInput from "@/shared/components/search/SearchInput";

export default function TicketsPage() {
  const [search, setSearch] = useState("");

  return (
    <section className="w-full">
      <TicketListHeader />
      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search tickets..."
      />
      <TicketList search={search} />
    </section>
  );
}
