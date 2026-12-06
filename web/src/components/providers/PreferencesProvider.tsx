// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { createContext, use, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  applyPreferences,
  isTextSize,
  STORAGE_KEYS,
  type TextSize,
} from "@/components/providers/preferences";

type Preferences = {
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  lessMotion: boolean;
  setLessMotion: (on: boolean) => void;
};

const PreferencesContext = createContext<Preferences | null>(null);

function readStored(): { textSize: TextSize; lessMotion: boolean } {
  try {
    const size = localStorage.getItem(STORAGE_KEYS.textSize);
    return {
      textSize: isTextSize(size) ? size : "md",
      lessMotion: localStorage.getItem(STORAGE_KEYS.motion) === "reduce",
    };
  } catch {
    return { textSize: "md", lessMotion: false }; // storage blocked (private mode): defaults
  }
}

function save(key: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // storage blocked: the choice still applies until the page is closed
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  // Lazy initial state: read once on the client. The inline script already applied the same
  // values to <html> before paint, so nothing visibly changes on hydration.
  const [prefs, setPrefs] = useState(() =>
    typeof window === "undefined"
      ? { textSize: "md" as TextSize, lessMotion: false }
      : readStored(),
  );

  const value: Preferences = {
    ...prefs,
    setTextSize: (textSize) => {
      setPrefs((p) => ({ ...p, textSize }));
      applyPreferences(textSize, prefs.lessMotion);
      save(STORAGE_KEYS.textSize, textSize === "md" ? null : textSize);
    },
    setLessMotion: (lessMotion) => {
      setPrefs((p) => ({ ...p, lessMotion }));
      applyPreferences(prefs.textSize, lessMotion);
      save(STORAGE_KEYS.motion, lessMotion ? "reduce" : null);
    },
  };

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}

export function usePreferences(): Preferences {
  const value = use(PreferencesContext);
  if (!value) throw new Error("usePreferences must be used inside <PreferencesProvider>");
  return value;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotionSetting(onChange: () => void): () => void {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * True when animations should stop: the phone's "reduce motion" setting OR the site's
 * "Less motion" switch. Every animation (GSAP, Lenis, parallax) checks this.
 */
export function useReducedMotion(): boolean {
  const { lessMotion } = usePreferences();
  const systemReduce = useSyncExternalStore(
    subscribeToMotionSetting,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
  return lessMotion || systemReduce;
}
