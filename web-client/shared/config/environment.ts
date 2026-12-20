export const environment = {
  backendUrl:
    process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8000/api",
} as const;
