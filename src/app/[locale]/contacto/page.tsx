import type { Metadata } from "next";
import ContactoClientPage from "./ContactoClientPage";
import esMessages from "../../../../messages/es.json";
import enMessages from "../../../../messages/en.json";
import deMessages from "../../../../messages/de.json";
import itMessages from "../../../../messages/it.json";
import frMessages from "../../../../messages/fr.json";
import { getMsg } from "@/app/lib/i18n-utils";

const allMessages: Record<string, Record<string, unknown>> = {
  es: esMessages, en: enMessages, de: deMessages, it: itMessages, fr: frMessages,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const msgs = allMessages[locale] ?? allMessages.es;
  return {
    title: { absolute: getMsg(msgs, "ContactPage.metadataTitle") },
    description: getMsg(msgs, "ContactPage.metadataDescription"),
    openGraph: { locale: locale === "es" ? "es_ES" : locale === "en" ? "en_US" : locale === "de" ? "de_DE" : locale === "it" ? "it_IT" : "fr_FR" },
  };
}

export default function ContactoPage() {
  return <ContactoClientPage />;
}