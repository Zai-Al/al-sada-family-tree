// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// The only server route in the web app: the API calls it after an admin change so the
// right cached pages refresh at once. Protected by REVALIDATE_TOKEN.
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { serverEnv } from "@/lib/env";

export async function POST(request: NextRequest) {
  if (request.headers.get("authorization") !== `Bearer ${serverEnv.revalidateToken}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { tags } = (await request.json()) as { tags?: string[] };
  for (const tag of tags ?? []) revalidateTag(tag, "max");
  return NextResponse.json({ revalidated: tags ?? [] });
}
