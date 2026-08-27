import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { XBookColors } from "@/app/components/xcomponents";
import esMessages from "../../../../../messages/es.json";
import enMessages from "../../../../../messages/en.json";
import deMessages from "../../../../../messages/de.json";
import itMessages from "../../../../../messages/it.json";
import frMessages from "../../../../../messages/fr.json";
import { getMsg } from "@/app/lib/i18n-utils";

const allMessages: Record<string, Record<string, unknown>> = {
  es: esMessages, en: enMessages, de: deMessages, it: itMessages, fr: frMessages,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const msgs = allMessages[locale] ?? allMessages.es;
  return {
    title: getMsg(msgs, "Books.amapolas"),
    description: getMsg(msgs, "Books.amapolasDesc"),
    openGraph: { locale: locale === "es" ? "es_ES" : locale === "en" ? "en_US" : locale === "de" ? "de_DE" : locale === "it" ? "it_IT" : "fr_FR" },
  };
}

export default async function AmapolasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocales = ["es", "en", "de", "it", "fr"] as const;
  const currentLocale = validLocales.includes(
    locale as (typeof validLocales)[number]
  )
    ? (locale as (typeof validLocales)[number])
    : "es";

  const filePath = path.join(
    process.cwd(),
    `src/app/content/la-danza-de-las-amapolas/${currentLocale}.mdx`
  );
  const fallbackPath = path.join(
    process.cwd(),
    "src/app/content/la-danza-de-las-amapolas/es.mdx"
  );

  const resolvedPath = fs.existsSync(filePath) ? filePath : fallbackPath;
  const rawText = fs.readFileSync(resolvedPath, "utf-8");

  return (
    <XBookColors
      rawText={rawText}
      coverImage="/images/obras/la-danza-de-las-amapolas/portada.webp"
      locale={currentLocale}
      bgConfig={{
        basePath: "/images/obras/la-danza-de-las-amapolas/amapolasbook/bg",
        total: 31,
        digits: 2,
        format: "webp",
      }}
    />
  );
}
