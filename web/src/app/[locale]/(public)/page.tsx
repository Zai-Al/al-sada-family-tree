// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { useTranslations } from "next-intl";

// Home. Placeholder text only: the family writes the real content.
export default function HomePage() {
  const t = useTranslations();
  return (
    <main>
      <h1>{t("site.name")}</h1>
      <p>{t("common.placeholder")}</p>
    </main>
  );
}
