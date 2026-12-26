import type { DashboardResponse } from "../types/dashboard";

type TicketsOverTime = DashboardResponse["tickets_over_time"];

interface ChartPoint {
  x: number;
  y: number;
}

interface ChartLabel {
  index: number;
  date: string;
}

export function getTicketsOverTimeChartData(data: TicketsOverTime) {
  const maxCount = Math.max(...data.map((item) => item.count), 1);

  const chartPoints: ChartPoint[] = data.map((item, index) => {
    const x = data.length > 1 ? 35 + (index / (data.length - 1)) * 655 : 362;

    const y = 200 - (item.count / maxCount) * 160;

    return { x, y };
  });

  const chartLinePath = chartPoints
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`)
    .join(" ");

  const chartAreaPath = chartPoints.length
    ? `${chartLinePath} L690 200 L35 200 Z`
    : "";

  const labelStep = Math.max(1, Math.ceil(data.length / 8));

  const chartLabels: ChartLabel[] = data
    .map((item, index) => ({
      index,
      date: item.date,
    }))
    .filter(({ index }) => index % labelStep === 0);

  const yAxisLabels = [40, 80, 120, 160, 200].map((_, index) =>
    Math.round((maxCount * (5 - index)) / 5),
  );

  return {
    chartPoints,
    chartLinePath,
    chartAreaPath,
    chartLabels,
    maxCount,
    yAxisLabels,
  };
}

export function formatChartDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
