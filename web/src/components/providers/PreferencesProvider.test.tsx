// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { act, render, renderHook, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { PREFERENCES_SCRIPT } from "@/components/providers/preferences";
import {
  PreferencesProvider,
  usePreferences,
  useReducedMotion,
} from "@/components/providers/PreferencesProvider";

const wrapper = ({ children }: { children: ReactNode }) => (
  <PreferencesProvider>{children}</PreferencesProvider>
);

function mockSystemReducedMotion(reduce: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduce && query.includes("reduce"),
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

describe("PreferencesProvider", () => {
  it("starts with normal text and motion on", () => {
    const { result } = renderHook(() => usePreferences(), { wrapper });
    expect(result.current.textSize).toBe("md");
    expect(result.current.lessMotion).toBe(false);
  });

  it("applies and remembers a larger text size", () => {
    const { result } = renderHook(() => usePreferences(), { wrapper });
    act(() => result.current.setTextSize("xl"));
    expect(document.documentElement.dataset.textSize).toBe("xl");
    expect(localStorage.getItem("text-size")).toBe("xl");

    act(() => result.current.setTextSize("md"));
    expect(document.documentElement.dataset.textSize).toBeUndefined();
    expect(localStorage.getItem("text-size")).toBeNull();
  });

  it("restores saved choices on the next visit", () => {
    localStorage.setItem("text-size", "lg");
    localStorage.setItem("motion", "reduce");
    const { result } = renderHook(() => usePreferences(), { wrapper });
    expect(result.current.textSize).toBe("lg");
    expect(result.current.lessMotion).toBe(true);
  });

  it("ignores a tampered saved value", () => {
    localStorage.setItem("text-size", "huge");
    const { result } = renderHook(() => usePreferences(), { wrapper });
    expect(result.current.textSize).toBe("md");
  });

  it("throws a clear error outside the provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => usePreferences())).toThrow(/PreferencesProvider/);
  });
});

describe("useReducedMotion", () => {
  it("is on when the site's Less motion switch is on", () => {
    mockSystemReducedMotion(false);
    const { result } = renderHook(
      () => ({ prefs: usePreferences(), reduced: useReducedMotion() }),
      { wrapper },
    );
    expect(result.current.reduced).toBe(false);
    act(() => result.current.prefs.setLessMotion(true));
    expect(result.current.reduced).toBe(true);
    expect(document.documentElement.dataset.motion).toBe("reduce");
  });

  it("is on when the phone asks for reduced motion", () => {
    mockSystemReducedMotion(true);
    const { result } = renderHook(() => useReducedMotion(), { wrapper });
    expect(result.current).toBe(true);
  });
});

describe("PREFERENCES_SCRIPT (runs before first paint)", () => {
  it("applies saved preferences to <html>", () => {
    localStorage.setItem("text-size", "lg");
    localStorage.setItem("motion", "reduce");
    new Function(PREFERENCES_SCRIPT)();
    expect(document.documentElement.dataset.textSize).toBe("lg");
    expect(document.documentElement.dataset.motion).toBe("reduce");
  });

  it("ignores unknown values", () => {
    localStorage.setItem("text-size", "<script>");
    new Function(PREFERENCES_SCRIPT)();
    expect(document.documentElement.dataset.textSize).toBeUndefined();
  });
});

describe("provider renders children", () => {
  it("shows its content", () => {
    render(<PreferencesProvider>hello</PreferencesProvider>);
    expect(screen.getByText("hello")).toBeInTheDocument();
  });
});
