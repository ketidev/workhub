"use client";

import { useCallback, useEffect, useState } from "react";

import dashboardService from "@/features/dashboard/services/dashboard.service";
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";

export function useDashboardFacade() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await dashboardService.getSummary();
      setDashboard(data);
    } catch (error) {
      setError(error);
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  return {
    dashboard,
    loading,
    error,
    refetch: fetchDashboard,
  };
}
