export type QueryValue = string | number | boolean | null | undefined;

export interface ApiRequestOptions {
  params?: Record<string, QueryValue>;
  headers?: HeadersInit;
  timeout?: number;
  showGlobalLoading?: boolean;
}
