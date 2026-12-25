
"use client";

import dashboardService from "@/features/dashboard/services/dashboard.service";
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import {
  CheckCircle2,
  CircleDot,
  Clock3,
  Ticket,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await dashboardService.getSummary();
        setDashboard(data);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      }
    };

    fetchDashboard();
  }, []);

  const statusCounts = dashboard?.status_counts;
  const priorityCounts = dashboard?.priority_counts;

  const priorityTotal =
    (priorityCounts?.high ?? 0) +
    (priorityCounts?.medium ?? 0) +
    (priorityCounts?.low ?? 0) +
    (priorityCounts?.urgent ?? 0);

  const priorities = [
    {
      label: "High",
      count: priorityCounts?.high ?? 0,
      color: "#EF4444",
    },
    {
      label: "Medium",
      count: priorityCounts?.medium ?? 0,
      color: "#FBBF24",
    },
    {
      label: "Low",
      count: priorityCounts?.low ?? 0,
      color: "#60A5FA",
    },
    {
      label: "Urgent",
      count: priorityCounts?.urgent ?? 0,
      color: "#991B1B",
    },
  ];

  const ticketsOverTime = dashboard?.tickets_over_time ?? [];

  const chartPoints = ticketsOverTime.map((item, index) => {
    const maxCount = Math.max(
      ...ticketsOverTime.map((ticket) => ticket.count),
      1
    );

    const x =
      ticketsOverTime.length > 1
        ? 35 + (index / (ticketsOverTime.length - 1)) * 655
        : 362;

    const y = 200 - (item.count / maxCount) * 160;

    return { x, y };
  });

  const chartLinePath = chartPoints
    .map((point, index) =>
      `${index === 0 ? "M" : "L"}${point.x} ${point.y}`
    )
    .join(" ");

  const chartAreaPath = chartPoints.length
    ? `${chartLinePath} L690 200 L35 200 Z`
    : "";

  const chartLabelIndexes = ticketsOverTime
    .map((_, index) => index)
    .filter((index) => {
      const step = Math.max(1, Math.ceil(ticketsOverTime.length / 8));
      return index % step === 0;
    });

  const priorityGradient = priorities.reduce(
    (gradient, priority, index) => {
      const previousPercentage = priorities
        .slice(0, index)
        .reduce(
          (sum, item) => sum + (priorityTotal ? (item.count / priorityTotal) * 100 : 0),
          0
        );

      const currentPercentage =
        previousPercentage +
        (priorityTotal ? (priority.count / priorityTotal) * 100 : 0);

      return [
        ...gradient,
        `${priority.color} ${previousPercentage}% ${currentPercentage}%`,
      ];
    },
    [] as string[]
  );

  return (
    <div className="min-h-screen bg-[#F5F6FA] p-6">
      {/* Header */}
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

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Tickets",
            value: dashboard?.total_tickets ?? 0,
            icon: Ticket,
            iconColor: "text-[#6C47FF]",
            iconBg: "bg-[#EAE4FF]",
          },
          {
            title: "Open",
            value: statusCounts?.open ?? 0,
            icon: CircleDot,
            iconColor: "text-blue-500",
            iconBg: "bg-blue-50",
          },
          {
            title: "In Progress",
            value: statusCounts?.in_progress ?? 0,
            icon: Clock3,
            iconColor: "text-amber-500",
            iconBg: "bg-amber-50",
          },
          {
            title: "Closed",
            value: statusCounts?.closed ?? 0,
            icon: CheckCircle2,
            iconColor: "text-green-500",
            iconBg: "bg-green-50",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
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
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Tickets Over Time */}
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
              {[40, 80, 120, 160, 200].map((y) => (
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
              {chartPoints.length > 0 && (
                <path
                  d={chartLinePath}
                  fill="none"
                  stroke="#6C47FF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Y axis labels */}
              {[40, 80, 120, 160, 200].map((y, index) => (
                <text
                  key={y}
                  x="5"
                  y={y + 4}
                  fontSize="11"
                  fill="#6B7280"
                >
                  {Math.round(
                    Math.max(
                      ...ticketsOverTime.map((item) => item.count),
                      1
                    ) *
                      (5 - index) /
                      5
                  )}
                </text>
              ))}

              {/* X axis labels */}
              {chartLabelIndexes.map((pointIndex) => {
                const item = ticketsOverTime[pointIndex];
                const point = chartPoints[pointIndex];

                return (
                  <text
                    key={item.date}
                    x={point.x}
                    y="225"
                    textAnchor="middle"
                    fontSize="11"
                    fill="#6B7280"
                  >
                    {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                      }
                    )}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Tickets by Priority */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h2 className="mb-6 text-base font-semibold text-gray-900">
            Tickets by Priority
          </h2>

          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row xl:flex-col 2xl:flex-row">
            {/* Donut Chart */}
            <div
              className="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(${priorityGradient.join(", ")})`,
              }}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-2xl font-bold text-gray-900">
                  {dashboard?.total_tickets ?? 0}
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
                  key={priority.label}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-sm"
                      style={{ backgroundColor: priority.color }}
                    />

                    <span className="text-sm text-gray-600">
                      {priority.label}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-gray-900">
                    {priorityTotal
                      ? `${Math.round((priority.count / priorityTotal) * 100)}%`
                      : "0%"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
