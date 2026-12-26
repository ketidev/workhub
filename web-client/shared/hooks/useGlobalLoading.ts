"use client";

import { useSyncExternalStore } from "react";

import { loadingStore } from "@/shared/stores/loading.store";

export function useGlobalLoading(): boolean {
  return useSyncExternalStore(
    loadingStore.subscribe,
    loadingStore.getSnapshot,
    loadingStore.getServerSnapshot,
  );
}
