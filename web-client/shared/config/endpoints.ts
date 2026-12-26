const API_ENDPOINTS = {
  tickets: {
    root: "/tickets",
    byId: (id: string) => `/tickets/${id}`,
  },
  dashboard: {
    summary: "/dashboards/summary",
  },
} as const;

export default API_ENDPOINTS;
