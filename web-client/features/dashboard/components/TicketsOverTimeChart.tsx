import { CHART_GRID_LINES } from "../constants/dashboard.constants";
import type { DashboardResponse } from "../types/dashboard";
import {
    formatChartDate,
    getTicketsOverTimeChartData,
} from "../utils/dashboard.utils";

interface TicketsOverTimeChartProps {
  data: DashboardResponse["tickets_over_time"];
}

export default function TicketsOverTimeChart({
  data,
}: TicketsOverTimeChartProps) {
  const {
    chartPoints,
    chartLinePath,
    chartAreaPath,
    chartLabels,
    yAxisLabels,
  } = getTicketsOverTimeChartData(data);

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm xl:col-span-2">
      <h2 className="mb-6 text-base font-semibold text-gray-900">
        Tickets Over Time
      </h2>

      <div className="w-full">
        <svg
          viewBox="0 0 700 240"
          className="h-auto w-full"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {CHART_GRID_LINES.map((y) => (
            <line
              key={y}
              x1="35"
              y1={y}
              x2="690"
              y2={y}
              stroke="#E5E7EB"
              strokeDasharray="3 3"
            />
          ))}

          {/* Area */}
          {chartPoints.length > 0 && (
            <path
              d={chartAreaPath}
              fill="#6C47FF"
              opacity="0.12"
            />
          )}

          {/* Line */}
          {chartPoints.length > 1 && (
            <path
              d={chartLinePath}
              fill="none"
              stroke="#6C47FF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Single data point */}
          {chartPoints.length === 1 && (
            <circle
              cx={chartPoints[0].x}
              cy={chartPoints[0].y}
              r="5"
              fill="#6C47FF"
            />
          )}

          {/* Y axis labels */}
          {CHART_GRID_LINES.map((y, index) => (
            <text
              key={y}
              x="5"
              y={y + 4}
              fontSize="11"
              fill="#6B7280"
            >
              {yAxisLabels[index]}
            </text>
          ))}

          {/* X axis labels */}
          {chartLabels.map(({ index, date }) => {
            const point = chartPoints[index];

            return (
              <text
                key={date}
                x={point.x}
                y="225"
                textAnchor="middle"
                fontSize="11"
                fill="#6B7280"
              >
                {formatChartDate(date)}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}