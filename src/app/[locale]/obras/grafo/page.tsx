import type { Metadata } from "next";
import { getAllPoems } from "@/lib/poemParser";
import { GrafoPoetico } from "@/app/components/xcomponents/grafo/GrafoPoetico";
import styles from "./GrafoPage.module.css";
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
    title: getMsg(msgs, "ObrasPage.grafoTitle"),
    description: getMsg(msgs, "ObrasPage.grafoDesc"),
    openGraph: { locale: locale === "es" ? "es_ES" : locale === "en" ? "en_US" : locale === "de" ? "de_DE" : locale === "it" ? "it_IT" : "fr_FR" },
  };
}

export default async function GrafoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const poems = getAllPoems(locale);

  return (
    <div className={styles.page}>
      <div className={styles.graphWrapper}>
        <GrafoPoetico
          poems={poems}
          locale={locale}
          color1="#ff6b6b"
          color2="#ffd93d"
          color3="#6bcb77"
          color4="#4d96ff"
          color5="#ff6bff"
          color6="#ff9f43"
          color7="#22d3ee"
          color8="#54a0ff"
        />
      </div>
    </div>
  );
}
