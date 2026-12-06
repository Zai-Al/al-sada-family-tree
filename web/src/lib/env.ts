// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// One place that reads environment variables. Public values only, plus the revalidate token.
export const publicEnv = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabasePublishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  readOnly: process.env.NEXT_PUBLIC_READ_ONLY_MODE === "true",
};

export const serverEnv = {
  revalidateToken: process.env.REVALIDATE_TOKEN ?? "",
};
