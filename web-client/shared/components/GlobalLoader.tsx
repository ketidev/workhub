"use client";

import { useGlobalLoading } from "@/shared/hooks/useGlobalLoading";

export default function GlobalLoader() {
  const isLoading = useGlobalLoading();

  if (!isLoading) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px]"
    >
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-8 py-6 shadow-xl">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

        <p className="text-sm font-medium text-gray-700">
          Loading...
        </p>
      </div>
    </div>
  );
}