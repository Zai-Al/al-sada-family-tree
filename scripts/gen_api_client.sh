#!/usr/bin/env bash
# Copyright (c) 2026 Zainab Alawi. All rights reserved.
# Regenerates web/src/lib/api-client/schema.d.ts from the API's OpenAPI file (API must be running).
set -euo pipefail
cd "$(dirname "$0")/../web"
pnpm api-client
