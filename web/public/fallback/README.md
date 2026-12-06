# Fallback assets

The real logo, favicon, site name and home page text are **dynamic**: admins change them in
**Admin > Site settings**, and they are stored in Supabase (the `site_settings` table and the
`branding` Storage bucket). Nothing here is the real branding.

This folder holds only neutral placeholders, used when the API is unreachable or a setting is
still empty (for example on a fresh local database):

- `logo-placeholder.svg`: an empty logo slot
- `favicon.svg`: a plain placeholder icon
