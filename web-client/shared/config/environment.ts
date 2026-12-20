import "server-only";

import type { Environment } from "@/shared/types/environment.types";

export const environment: Environment = {
  backendUrl: process.env.BACKEND_URL ?? "http://localhost:8000",
};
