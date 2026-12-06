# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Site settings schemas. Every text field has an Arabic twin (`_ar`)."""

from pydantic import BaseModel, HttpUrl


class SiteSettings(BaseModel):
    site_name_en: str = ""
    site_name_ar: str = ""
    description_en: str = ""
    description_ar: str = ""
    hero_title_en: str = ""
    hero_title_ar: str = ""
    hero_intro_en: str = ""
    hero_intro_ar: str = ""
    seo_description_en: str = ""
    seo_description_ar: str = ""
    footer_text_en: str = ""
    footer_text_ar: str = ""
    contact_email: str = ""
    contact_phone: str = ""
    logo_url: HttpUrl | None = None
    logo_dark_url: HttpUrl | None = None
    favicon_url: HttpUrl | None = None
    og_image_url: HttpUrl | None = None
