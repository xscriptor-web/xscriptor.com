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
    title: getMsg(msgs, "Books.primavera"),
    description: getMsg(msgs, "Books.primaveraDesc"),
    openGraph: { locale: locale === "es" ? "es_ES" : locale === "en" ? "en_US" : locale === "de" ? "de_DE" : locale === "it" ? "it_IT" : "fr_FR" },
  };
}

export default async function PrimaveraeneldesiertoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocales = ["es", "en", "de", "it", "fr"] as const;
  const currentLocale: (typeof validLocales)[number] = validLocales.includes(
    locale as (typeof validLocales)[number]
  )
    ? (locale as (typeof validLocales)[number])
    : "es";

  const filePath = path.join(process.cwd(), `src/app/content/primavera-en-el-desierto/${currentLocale}.mdx`);
  const fallbackPath = path.join(process.cwd(), "src/app/content/primavera-en-el-desierto/es.mdx");

  const resolvedPath = fs.existsSync(filePath) ? filePath : fallbackPath;
  const rawText = fs.readFileSync(resolvedPath, "utf-8");

  return (
    <XBookColors
      rawText={rawText}
      coverImage="/images/obras/primavera-en-el-desierto/primavera-en-el-desierto.jpg"
      locale={currentLocale}
    />
  );
}
