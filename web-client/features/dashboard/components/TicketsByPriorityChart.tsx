import { PRIORITY_CONFIG } from "../constants/dashboard.constants";
import type { DashboardResponse } from "../types/dashboard";

interface TicketsByPriorityChartProps {
  data?: DashboardResponse["priority_counts"];
}

export default function TicketsByPriorityChart({
  data,
}: TicketsByPriorityChartProps) {
  const priorities = PRIORITY_CONFIG.map((item) => ({
    ...item,
    count: data?.[item.key] ?? 0,
  }));

  const priorityTotal = priorities.reduce(
    (sum, item) => sum + item.count,
    0
  );

  let previousPercentage = 0;

  const gradient = priorities.map((priority) => {
    const currentPercentage = priorityTotal
      ? previousPercentage + (priority.count / priorityTotal) * 100
      : 0;

    const segment = `${priority.color} ${previousPercentage}% ${currentPercentage}%`;

    previousPercentage = currentPercentage;

    return segment;
  });

  const priorityGradient = priorityTotal
    ? `conic-gradient(${gradient.join(", ")})`
    : "#E5E7EB";

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <h2 className="mb-6 text-base font-semibold text-gray-900">
        Tickets by Priority
      </h2>

      <div className="flex flex-col items-center justify-center gap-6 sm:flex-row xl:flex-col 2xl:flex-row">
        {/* Donut Chart */}
        <div
          className="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
          style={{
            background: priorityGradient,
          }}
        >
          <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
            <span className="text-2xl font-bold text-gray-900">
              {priorityTotal}
            </span>

            <span className="text-xs text-gray-500">
              Tickets
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full space-y-4">
          {priorities.map((priority) => (
            <div
              key={priority.key}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-sm"
                  style={{
                    backgroundColor: priority.color,
                  }}
                />

                <span className="text-sm text-gray-600">
                  {priority.label}
                </span>
              </div>

              <span className="text-sm font-semibold text-gray-900">
                {priorityTotal
                  ? `${Math.round(
                      (priority.count / priorityTotal) * 100
                    )}%`
                  : "0%"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}