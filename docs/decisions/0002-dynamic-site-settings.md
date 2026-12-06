# 2. Branding and home page content are dynamic

- Status: accepted (5 Dec 2026)

## Context
The owner wants to change the logo, favicon, site name, description and home page text without a code change, like the profile page of their portfolio admin.

## Decision
Store them in a one-row `site_settings` table (AR + EN twins) and the `branding` Storage bucket, edited in Admin > Site settings, served by `GET /v1/site-settings` and cached with on-save revalidation. The repo keeps only neutral fallback placeholders in `web/public/fallback/`.

## Consequences
No hard-coded content or branding assets in the repo; the layout must handle empty settings gracefully.
