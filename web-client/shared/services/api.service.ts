import { environment } from "@/shared/config/environment";
import ApiError from "../errors/api-error";
import { loadingStore } from "../stores/loading.store";
import { ApiRequestOptions, QueryValue } from "../types/apiRequest";

const API_BASE_URL = environment.backendUrl;

const DEFAULT_TIMEOUT_MS = 15_000;
const RETRY_COUNT = 2;
const RETRY_DELAY_MS = 500;

export class ApiService {
  private buildUrl(
    endpoint: string,
    params?: Record<string, QueryValue>,
  ): string {
    const url = new URL(`${API_BASE_URL}${endpoint}`, window.location.origin);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      });
    }

    return url.toString();
  }

  private async request<T>(
    method: string,
    endpoint: string,
    body?: unknown,
    options: ApiRequestOptions = {},
  ): Promise<T> {
    const url = this.buildUrl(endpoint, options.params);

    const headers = new Headers(options.headers);

    if (body !== undefined && !(body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
    }

    const stopLoading =
      options.showGlobalLoading === true ? loadingStore.start() : () => {};

    let lastError: unknown;

    try {
      for (let attempt = 0; attempt <= RETRY_COUNT; attempt++) {
        const controller = new AbortController();

        const timeoutId = setTimeout(
          () => controller.abort(),
          options.timeout ?? DEFAULT_TIMEOUT_MS,
        );

        try {
          const response = await fetch(url, {
            method,
            headers,
            credentials: "include",
            signal: controller.signal,
            cache: "no-store",
            ...(body !== undefined && {
              body: body instanceof FormData ? body : JSON.stringify(body),
            }),
          });

          const responseData =
            response.status === 204
              ? null
              : await response.json().catch(() => null);

          if (!response.ok) {
            const error = new ApiError(
              responseData?.message ?? "Request failed",
              response.status,
              responseData,
            );

            if (response.status >= 500 && attempt < RETRY_COUNT) {
              lastError = error;
              await this.delay();
              continue;
            }

            throw error;
          }

          return responseData as T;
        } catch (error) {
          if (error instanceof ApiError) {
            throw error;
          }

          lastError = error;

          if (attempt === RETRY_COUNT) {
            throw new ApiError("Unable to connect to server", 0, lastError);
          }

          await this.delay();
        } finally {
          clearTimeout(timeoutId);
        }
      }

      throw lastError;
    } finally {
      stopLoading();
    }
  }

  private delay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  }

  get<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>("GET", endpoint, undefined, options);
  }

  post<T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ): Promise<T> {
    return this.request<T>("POST", endpoint, body, options);
  }

  put<T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ): Promise<T> {
    return this.request<T>("PUT", endpoint, body, options);
  }

  patch<T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ): Promise<T> {
    return this.request<T>("PATCH", endpoint, body, options);
  }

  delete<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>("DELETE", endpoint, undefined, options);
  }
}

export const apiService = new ApiService();
