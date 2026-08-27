import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { XBookReader } from "@/app/components/xcomponents";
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
    title: getMsg(msgs, "Books.boulevard"),
    description: getMsg(msgs, "Books.boulevardDesc"),
    openGraph: { locale: locale === "es" ? "es_ES" : locale === "en" ? "en_US" : locale === "de" ? "de_DE" : locale === "it" ? "it_IT" : "fr_FR" },
  };
}

export default async function BoulevardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const filePath = path.join(process.cwd(), `src/app/content/boulevard/${locale}.mdx`);
  const fallbackPath = path.join(process.cwd(), "src/app/content/boulevard/es.mdx");

  const resolvedPath = fs.existsSync(filePath) ? filePath : fallbackPath;
  const rawText = fs.readFileSync(resolvedPath, "utf-8");

  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center">
      <XBookReader
        rawText={rawText}
        coverImage="/images/colecciones/libros/boulevard.webp"
      />
    </main>
  );
}
