"use client";

import { useCallback, useEffect, useState } from "react";

import { TICKET_PAGE_SIZE } from "../config/ticket.config";
import ticketService from "../services/ticket.service";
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

    try {
      const response = await ticketService.getAll({
        page: currentPage,
        limit: TICKET_PAGE_SIZE,
        search: search.trim() || undefined,
      });

      setTickets(response);
    } catch (err) {
      console.error("Failed to fetch tickets:", err);
      setError("Failed to load tickets.");
    } finally {
      setIsLoading(false);
    }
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

  const refetch = useCallback(async () => {
    await fetchTickets();
  }, [fetchTickets]);

  return {
    tickets,
    currentPage,
    setCurrentPage,
    isLoading,
    error,
    refetch,
  };
}