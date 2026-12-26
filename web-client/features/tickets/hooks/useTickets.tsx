"use client";

import { useCallback, useEffect, useState } from "react";

import { TICKET_PAGE_SIZE } from "../config/ticket.config";
import ticketFacade from "../facade/ticket.facade";
import type { TicketListResponse } from "../types/ticket.types";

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

export default function useTickets(search: string) {
  const [tickets, setTickets] =
    useState<TicketListResponse>(INITIAL_TICKETS);

  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTickets = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const response = await ticketFacade.getTickets(
      currentPage,
      search
    );

    if (!response.success || response.error) {
      setError(response.message);
      setIsLoading(false);
      return;
    }

    setTickets(response);
    setIsLoading(false);
  }, [currentPage, search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      void fetchTickets();
    }, 500);

    return () => clearTimeout(timeout);
  }, [fetchTickets]);

  const refetch = fetchTickets;

  return {
    tickets,
    currentPage,
    setCurrentPage,
    isLoading,
    error,
    refetch,
  };
}