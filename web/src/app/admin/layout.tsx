// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import type { ReactNode } from "react";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

// Admin portal: English only, left-to-right, separate root layout. Side action menu,
// admin name dropdown, "View site as visitor". Every action is checked again by the API (aal2).
export const metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
