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

`src/styles/fonts.ts` loads `Faseh_Regular.woff2` and `Faseh_Bold.woff2` from this folder with `next/font/local`.

## In CI

CI writes the two files here before each build with `scripts/ci_fonts.sh` (the `.github/actions/fonts` step):

- **Secrets available** (pushes, PRs from this repo, the deploy): decoded from the GitHub secrets
  `FASEH_REGULAR_WOFF2_B64` and `FASEH_BOLD_WOFF2_B64`.
- **No secrets** (Dependabot PRs, forks): the open-licence stand-in from `web/ci/fonts/` is copied under the
  same names, so checks still build. A warning says so in the run.
- **Production deploy and previews:** `required: "true"`, so a missing secret fails the run. The stand-in
  never reaches the live site.

To set or rotate the secrets (base64 of each WOFF2 file, about 41–45 KB, under GitHub's 48 KB limit):

```sh
base64 < private-notes/design/fonts/Faseh_Regular.woff2 | gh secret set FASEH_REGULAR_WOFF2_B64
base64 < private-notes/design/fonts/Faseh_Bold.woff2 | gh secret set FASEH_BOLD_WOFF2_B64
```

Locally, the script keeps real files that are already here and never overwrites them with the stand-in.
