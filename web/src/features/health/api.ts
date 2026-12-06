// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Services for the health check: the reference example for every features/<area>/api.ts.
// Pages call these functions; they never touch the API client or fetch themselves.
import { api, cached, type components } from "@/lib/api-client";

export type Health = components["schemas"]["HealthResponse"];

/**
 * The API's health, cached for 60 seconds. Returns `null` when the API can't be reached at all,
 * so the page can say so instead of crashing. A `degraded` answer (503) still has a body.
 */
export async function getHealth(): Promise<Health | null> {
  try {
    const { data, error } = await api.GET("/v1/health", {
      fetch: cached({ tags: ["health"], revalidate: 60 }),
    });
    return data ?? error ?? null;
  } catch {
    return null; // network error: API down or URL not set
  }
}
