# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""STUB (Phase 2): dynamic site settings, edited in Admin > Site settings.

One-row table (`id = 1`) for the site name, description, home page hero text, SEO text,
footer text and contact details (each text with an Arabic twin), plus Storage paths for the
logo (light + dark), favicon and Open Graph image in the public `branding` bucket.

Planned columns: id smallint pk (check id = 1); site_name_en/_ar; description_en/_ar;
hero_title_en/_ar; hero_intro_en/_ar; seo_description_en/_ar; footer_text_en/_ar;
contact_email; contact_phone; logo_path; logo_dark_path; favicon_path; og_image_path;
updated_at; updated_by (uuid → auth.users).

RLS: anyone may read; only an aal2 admin may update (policy in app.models.db_objects).
The model stays commented out until Phase 2 so `alembic check` keeps passing in CI.
"""
