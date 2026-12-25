import { STATISTICS_CONFIG } from "../constants/dashboard.constants";
import type { DashboardResponse } from "../types/dashboard";

interface DashboardStatsProps {
  totalTickets: number;
  statusCounts?: DashboardResponse["status_counts"];
}

export default function DashboardStats({
  totalTickets,
  statusCounts,
}: DashboardStatsProps) {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {STATISTICS_CONFIG.map((item) => {
        const Icon = item.icon;

        const value =
          item.key === "total_tickets"
            ? totalTickets
            : statusCounts?.[item.key] ?? 0;

        return (
          <div
            key={item.key}
            className="flex items-center gap-4 rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBg}`}
            >
              <Icon className={`h-6 w-6 ${item.iconColor}`} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                {item.title}
              </p>

              <p className="mt-1 text-2xl font-bold text-gray-900">
                {value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}