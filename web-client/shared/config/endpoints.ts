const API_ENDPOINTS = {
  tickets: {
    root: "/tickets",
    byId: (id: string) => `/tickets/${id}`,
  },
} as const;

export default API_ENDPOINTS;
