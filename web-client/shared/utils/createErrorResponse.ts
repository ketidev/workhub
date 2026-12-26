import { ApiResponse } from "@/features/tickets/types/ticket.types";
import { handleApiError } from "../errors/error-handler";

export function createErrorResponse<T>(error: unknown): ApiResponse<T> {
  const apiError = handleApiError(error);

  return {
    success: false,
    error: true,
    message: apiError.message,
    data: null,
  };
}
