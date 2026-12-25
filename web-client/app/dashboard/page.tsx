"use client";

import DashboardStats from "@/features/dashboard/components/DashboardStats";
import TicketsByPriorityChart from "@/features/dashboard/components/TicketsByPriorityChart";
import TicketsOverTimeChart from "@/features/dashboard/components/TicketsOverTimeChart";
import { useDashboardFacade } from "@/features/dashboard/facade/dashboard.facade";

export default function DashboardPage() {
  const { dashboard } = useDashboardFacade();

  return (
    <div className="min-h-screen bg-[#F5F6FA] p-6">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Overview of your support tickets
          </p>
        </div>

        <select
          defaultValue="30"
          className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-[#6C47FF]"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>
      <DashboardStats
        totalTickets={dashboard?.total_tickets ?? 0}
        statusCounts={dashboard?.status_counts}
      />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <TicketsOverTimeChart
          data={dashboard?.tickets_over_time ?? []}
        />
        <TicketsByPriorityChart
          data={dashboard?.priority_counts}
        />
      </div>
    </div>
  );
}