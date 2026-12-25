import { CheckCircle2, CircleDot, Clock3, Ticket } from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { DashboardResponse } from "../types/dashboard";

type StatisticKey = "total_tickets" | keyof DashboardResponse["status_counts"];

interface StatisticConfig {
  key: StatisticKey;
  title: string;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
}

export const STATISTICS_CONFIG: StatisticConfig[] = [
  {
    key: "total_tickets",
    title: "Total Tickets",
    icon: Ticket,
    iconColor: "text-[#6C47FF]",
    iconBg: "bg-[#EAE4FF]",
  },
  {
    key: "open",
    title: "Open",
    icon: CircleDot,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
  },
  {
    key: "in_progress",
    title: "In Progress",
    icon: Clock3,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50",
  },
  {
    key: "closed",
    title: "Closed",
    icon: CheckCircle2,
    iconColor: "text-green-500",
    iconBg: "bg-green-50",
  },
];

export const PRIORITY_CONFIG = [
  {
    key: "high",
    label: "High",
    color: "#EF4444",
  },
  {
    key: "medium",
    label: "Medium",
    color: "#FBBF24",
  },
  {
    key: "low",
    label: "Low",
    color: "#60A5FA",
  },
  {
    key: "urgent",
    label: "Urgent",
    color: "#991B1B",
  },
] as const;

export const CHART_GRID_LINES = [40, 80, 120, 160, 200];
