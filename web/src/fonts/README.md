# Fonts

- **Arabic: DG Faseh («فصيح»)**, files `Faseh_Regular.ttf` and `Faseh_Bold.ttf`.
  The licence is **not confirmed yet**, so the files are git-ignored (see `.gitignore`) and never pushed.
  They are already copied here on your machine (and backed up in `private-notes/design/fonts/`).
  Before launch: confirm the licence, then either commit them or switch to a font that can be published.
- **English: Lora**, loaded with `next/font/google` (SIL Open Font License), nothing to copy.

`src/styles/fonts.ts` loads them with `next/font/local`. CI has no copy, so until the licence is settled the CI build needs either the files from a private source (an encrypted secret) or a switch to a fallback font. Decide in Phase 0.
