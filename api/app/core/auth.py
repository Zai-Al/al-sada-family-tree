# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Admin authentication: verify Supabase access tokens.

Checks the signature against Supabase's JWKS, the audience, the `aal2` claim (2FA passed)
and the admin role from the `admins` table. TODO(phase 0): `require_admin` dependency.
"""
