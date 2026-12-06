# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Site settings: public read (logo, favicon, name, description, home text, SEO, contact)
and admin update. Used by the web app's layout and home page instead of hard-coded content."""

from fastapi import APIRouter

router = APIRouter(prefix="/site-settings", tags=["site-settings"])

# TODO(phase 2):
#   GET   /v1/site-settings          public, cached (Cache-Control), AR + EN fields
#   PATCH /v1/site-settings          admin + aal2; then revalidate tag "site-settings" on web
#   POST  /v1/site-settings/upload   admin; signed upload URL for logo / favicon (branding bucket)
