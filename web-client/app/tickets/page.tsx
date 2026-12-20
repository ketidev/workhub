
"use client";

import { useEffect } from "react";

import API_ENDPOINTS from "@/shared/config/endpoints";
import { apiService } from "@/shared/services/api.service";

interface Ticket {
  id: string;
  title: string;
  description: string | null;
  customer_name: string;
  customer_email: string;
  status: string;
  priority: string;
  created_at: string;
  updated_at: string;
}

export default function TicketsPage() {
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const tickets = await apiService.get<Ticket[]>(
          API_ENDPOINTS.tickets.root
        );

        console.log("Tickets:", tickets);
      } catch (error) {
        console.error("Failed to fetch tickets:", error);
      }
    };

    fetchTickets();
  }, []);

  return (
    <div>
      <h1>Tickets</h1>
      <p>Testing backend connection...</p>
    </div>
  );
}
