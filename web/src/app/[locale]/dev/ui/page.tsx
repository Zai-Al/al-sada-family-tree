// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { Check, Pencil, Plus, Search, X } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { PreferencesBar } from "@/components/layout/PreferencesBar";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  Field,
  IconButton,
  Input,
  Select,
  Switch,
  Textarea,
  Tooltip,
} from "@/components/ui";
import { Link } from "@/i18n/navigation";

// Development-only page showing every UI component (step 0.7). Hidden in production unless the
// build sets UI_PREVIEW=1 (only the E2E tests do, to run accessibility checks on it).
const visible = process.env.NODE_ENV !== "production" || process.env.UI_PREVIEW === "1";

// Class names written out in full so Tailwind finds them.
const SWATCHES = [
  ["bg", "bg-bg"],
  ["card", "bg-card"],
  ["panel", "bg-panel"],
  ["fg", "bg-fg"],
  ["fg-muted", "bg-fg-muted"],
  ["primary", "bg-primary"],
  ["accent", "bg-accent"],
  ["border", "bg-border"],
  ["hero", "bg-hero"],
  ["success", "bg-success"],
  ["danger", "bg-danger"],
  ["selected", "bg-selected"],
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-h2 font-bold">{title}</h2>
      {children}
    </section>
  );
}

export const metadata = { robots: { index: false } };

export default async function UiPreviewPage({ params }: { params: Promise<{ locale: string }> }) {
  if (!visible) notFound();
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("uiPreview");
  const common = await getTranslations("common");

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-h1 font-bold">{t("title")}</h1>
        <p className="text-fg-muted">{t("intro")}</p>
        <PreferencesBar />
        <Link
          href="/dev/ui"
          locale={locale === "ar" ? "en" : "ar"}
          className="inline-flex min-h-12 items-center self-start underline underline-offset-4"
        >
          {locale === "ar" ? "English" : "العربية"}
        </Link>
      </header>

      <Section title={t("colours")}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {SWATCHES.map(([name, cls]) => (
            <li key={name} className="flex flex-col gap-2">
              <span className={`rounded-control border-border h-16 border-[1.5px] ${cls}`} />
              <code className="text-small" dir="ltr">
                {name}
              </code>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("typography")}>
        <p className="text-display font-bold">{t("title")}</p>
        <p className="text-h1 font-bold">{t("title")}</p>
        <p className="text-h2 font-bold">{t("title")}</p>
        <p className="text-h3 font-bold">{t("title")}</p>
        <p className="text-body">{t("intro")}</p>
        <p className="text-label font-bold">{t("nameLabel")}</p>
        <p className="text-small text-fg-muted">{t("nameHint")}</p>
      </Section>

      <Section title={t("buttons")}>
        <div className="flex flex-wrap gap-4">
          <Button icon={<Check aria-hidden />}>{t("primary")}</Button>
          <Button variant="secondary" icon={<Pencil aria-hidden />}>
            {t("secondary")}
          </Button>
          <Button variant="success" icon={<Check aria-hidden />}>
            {t("approve")}
          </Button>
          <Button variant="danger" icon={<X aria-hidden />}>
            {t("reject")}
          </Button>
          <Button loading>{t("saving")}</Button>
          <Button variant="secondary" disabled>
            {t("disabled")}
          </Button>
        </div>
      </Section>

      <Section title={t("controls")}>
        <div className="flex flex-wrap items-center gap-4">
          <Chip selected>{t("chip")}</Chip>
          <Chip selected={false}>{t("chipOff")}</Chip>
          <Badge>{t("badge")}</Badge>
          <Badge variant="success" data-known-contrast="living-badge">
            {t("living")}
          </Badge>
          <IconButton label={t("search")}>
            <Search aria-hidden />
          </IconButton>
          <IconButton label={t("largerText")}>A+</IconButton>
          <IconButton variant="round" label={t("add")}>
            <Plus aria-hidden />
          </IconButton>
        </div>
      </Section>

      <Section title={t("form")}>
        <div className="grid max-w-xl gap-6">
          <Field label={t("nameLabel")} hint={t("nameHint")} required>
            <Input placeholder={t("namePlaceholder")} autoComplete="name" />
          </Field>
          <Field label={t("branchLabel")}>
            <Select defaultValue="">
              <option value="" disabled>
                {t("branchPick")}
              </option>
              <option value="a">{t("branchA")}</option>
              <option value="b">{t("branchB")}</option>
            </Select>
          </Field>
          <Field label={t("storyLabel")}>
            <Textarea />
          </Field>
          <Field label={t("emailLabel")} error={t("emailError")}>
            <Input type="email" defaultValue="name@" dir="ltr" />
          </Field>
        </div>
      </Section>

      <Section title={t("choices")}>
        <div className="flex flex-col gap-2">
          <Checkbox label={t("agree")} defaultChecked />
          <Switch label={t("notify")} defaultChecked />
          <Switch label={t("chipOff")} />
        </div>
      </Section>

      <Section title={t("cards")}>
        <div className="flex flex-wrap items-start gap-6">
          <Card padding="sm" className="flex w-46 flex-col items-center gap-1.5 text-center">
            <p className="text-label font-bold">{t("personName")}</p>
            <p className="text-small text-fg-muted">{t("personDates")}</p>
          </Card>
          <Card
            variant="selected"
            padding="sm"
            className="flex w-46 flex-col items-center gap-1.5 text-center"
          >
            <p className="text-label font-bold">{t("selected")}</p>
            <p className="text-small text-fg-muted">{t("personDates")}</p>
            <IconButton variant="round" label={t("add")}>
              <Plus aria-hidden />
            </IconButton>
          </Card>
          <Card variant="panel" className="max-w-xs">
            {t("panel")}
          </Card>
        </div>
      </Section>

      <Section title={t("overlays")}>
        <div className="flex flex-wrap items-center gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">{t("openDialog")}</Button>
            </DialogTrigger>
            <DialogContent
              title={t("dialogTitle")}
              description={t("dialogBody")}
              closeLabel={common("close")}
              footer={
                <>
                  <DialogClose asChild>
                    <Button variant="secondary">{common("cancel")}</Button>
                  </DialogClose>
                  <Button>{common("save")}</Button>
                </>
              }
            >
              <Field label={t("nameLabel")}>
                <Input />
              </Field>
            </DialogContent>
          </Dialog>
          <Tooltip content={t("tooltip")}>
            <IconButton label={t("largerText")}>A+</IconButton>
          </Tooltip>
        </div>
      </Section>

      <Section title={t("reading")}>
        <p className="max-w-prose">{t("paragraph")}</p>
        <p className="max-w-prose">{t("paragraph")}</p>
      </Section>
    </main>
  );
}
