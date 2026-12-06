// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Camera-driven parallax for the full tree: each decorative layer follows the React Flow
// viewport by its depth factor (x * depth, y * depth, zoom ** depth) through gsap.quickTo,
// writing transforms directly (no React re-render). Off when prefers-reduced-motion or the
// "Less motion" switch is on. See docs/architecture.md, "The parallax tree". TODO(phase 1).
export const LAYER_DEPTHS = { sky: 0, far: 0.15, mid: 0.4, tree: 1, near: 1.25 } as const;
