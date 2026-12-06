// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { afterEach, describe, expect, it, vi } from "vitest";
import { getHealth } from "@/features/health/api";

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

afterEach(() => vi.unstubAllGlobals());

describe("getHealth", () => {
  it("returns the health when the API is up", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => json({ status: "ok", version: "0.1.0", environment: "local" }, 200)),
    );
    expect(await getHealth()).toEqual({ status: "ok", version: "0.1.0", environment: "local" });
  });

  it("returns the degraded body when the database is down (503)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => json({ status: "degraded", version: "0.1.0", environment: "local" }, 503)),
    );
    expect((await getHealth())?.status).toBe("degraded");
  });

  it("returns null when the API can't be reached", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Promise.reject(new TypeError("fetch failed"))),
    );
    expect(await getHealth()).toBeNull();
  });

  it("asks Next.js to cache for 60 seconds under the 'health' tag", async () => {
    const fetchMock = vi.fn<(request: Request, init?: RequestInit) => Promise<Response>>(async () =>
      json({ status: "ok", version: "0.1.0", environment: "local" }, 200),
    );
    vi.stubGlobal("fetch", fetchMock);
    await getHealth();
    expect(fetchMock.mock.calls[0][1]).toEqual({ next: { tags: ["health"], revalidate: 60 } });
  });
});
