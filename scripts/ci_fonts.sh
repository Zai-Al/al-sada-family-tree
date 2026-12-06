#!/usr/bin/env bash
# Copyright (c) 2026 Zainab Alawi. All rights reserved.
#
# Puts the DG Faseh font files in web/src/fonts/ for a CI build.
#
# DG Faseh is licensed for use on the site but not for redistribution, so the files are never in
# the repo. CI gets them from two GitHub secrets (base64 WOFF2, one per weight):
#   FASEH_REGULAR_WOFF2_B64, FASEH_BOLD_WOFF2_B64
# Without them (Dependabot PRs and forks can't read secrets) it uses the open-licence stand-in in
# web/ci/fonts/ so checks still build. FONTS_REQUIRED=true (production deploy) fails instead, so
# the stand-in can never reach the live site. Never prints secret values.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="$ROOT/web/src/fonts"
FALLBACK="$ROOT/web/ci/fonts"
REQUIRED="${FONTS_REQUIRED:-false}"
WEIGHTS=(Regular Bold)

say() { if [ -n "${GITHUB_ACTIONS:-}" ]; then echo "::$1::$2"; else echo "$1: $2"; fi; }

is_woff2() { [ -f "$1" ] && [ "$(head -c 4 "$1")" = "wOF2" ]; }

mkdir -p "$TARGET"

if [ -n "${FASEH_REGULAR_WOFF2_B64:-}" ] && [ -n "${FASEH_BOLD_WOFF2_B64:-}" ]; then
  for weight in "${WEIGHTS[@]}"; do
    var="FASEH_$(echo "$weight" | tr '[:lower:]' '[:upper:]')_WOFF2_B64"
    out="$TARGET/Faseh_$weight.woff2"
    printf '%s' "${!var}" | base64 --decode > "$out.tmp"
    if ! is_woff2 "$out.tmp"; then
      rm -f "$out.tmp"
      say error "Secret $var is not a base64 WOFF2 file."
      exit 1
    fi
    mv "$out.tmp" "$out"
  done
  say notice "DG Faseh font files written from secrets."
  exit 0
fi

if [ "$REQUIRED" = "true" ]; then
  say error "DG Faseh secrets are missing (FASEH_REGULAR_WOFF2_B64, FASEH_BOLD_WOFF2_B64). This build needs the real font."
  exit 1
fi

# Local machine with the real files already in place: keep them, never overwrite with the stand-in.
if is_woff2 "$TARGET/Faseh_Regular.woff2" && is_woff2 "$TARGET/Faseh_Bold.woff2" \
  && ! cmp -s "$TARGET/Faseh_Regular.woff2" "$FALLBACK/Fallback_Regular.woff2"; then
  say notice "Using the DG Faseh files already in web/src/fonts/."
  exit 0
fi

for weight in "${WEIGHTS[@]}"; do
  cp "$FALLBACK/Fallback_$weight.woff2" "$TARGET/Faseh_$weight.woff2"
done
say warning "DG Faseh secrets not available: building with the open-licence stand-in font (Noto Naskh Arabic). Fine for checks, never for production."
