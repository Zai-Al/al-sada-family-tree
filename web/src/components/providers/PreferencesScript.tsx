// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { PREFERENCES_SCRIPT } from "@/components/providers/preferences";

/** Put inside <head>: applies text size and "Less motion" before the first paint. */
export function PreferencesScript() {
  return <script dangerouslySetInnerHTML={{ __html: PREFERENCES_SCRIPT }} />;
}
