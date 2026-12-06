# Fonts

- **Arabic: DG Faseh («فصيح»)** by **Hossam El Deen Ahmed**
  ([designer profile](https://harflibrary.com/designers/hossam-el-deen-ahmed),
  [font page](https://harflibrary.com/fonts/Faseh)).
  - **Licence:** "تجاري وشخصي" (commercial and personal use), as listed on Harf Library. A screenshot of the
    listing, dated 6 Dec 2026, is kept in `private-notes/design/fonts/`.
  - **Using** the font on the site is allowed; **redistributing** the files is not. So they are git-ignored
    (see `.gitignore`), blocked by the pre-commit hook, and never pushed. Copy them in from
    `private-notes/design/fonts/` on a new machine.
  - Listed by Harf Library as a headings font: check body-text readability in step 0.7.
- **English: Lora** by Cyreal, SIL Open Font License, loaded with `next/font/google`. Nothing to copy.

`src/styles/fonts.ts` loads DG Faseh with `next/font/local`. CI has no copy of the files: how the CI and
production builds get them is decided in step 0.8.
