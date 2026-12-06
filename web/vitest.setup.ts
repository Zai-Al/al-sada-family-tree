// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.removeAttribute("data-text-size");
  document.documentElement.removeAttribute("data-motion");
});
