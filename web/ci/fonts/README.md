# Stand-in font for CI

`Fallback_Regular.woff2` and `Fallback_Bold.woff2` are **Noto Naskh Arabic** (Google, SIL Open Font License
1.1, see `OFL.txt`), fixed at weights 400 and 700 and cut down to Arabic and basic Latin.

They exist only so CI can build when the DG Faseh secrets are not available (Dependabot PRs, forks).
`scripts/ci_fonts.sh` copies them to `web/src/fonts/Faseh_*.woff2`. The production deploy and previews refuse
to use them. Nothing in the app imports this folder directly.
