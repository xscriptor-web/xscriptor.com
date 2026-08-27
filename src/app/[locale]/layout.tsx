import { I18nProvider } from "@/app/i18n-provider";
import esMessages from "../../../messages/es.json";
import enMessages from "../../../messages/en.json";
import deMessages from "../../../messages/de.json";
import itMessages from "../../../messages/it.json";
import frMessages from "../../../messages/fr.json";
import UpdateHtmlLang from "./UpdateHtmlLang";

const allMessages: Record<string, Record<string, unknown>> = {
  es: esMessages,
  en: enMessages,
  de: deMessages,
  it: itMessages,
  fr: frMessages,
};

export function generateStaticParams() {
  return ["es", "en", "de", "it", "fr"].map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const baseUrl = "https://xscriptor.com";
  return {
    alternates: {
      canonical: locale === "es" ? baseUrl : `${baseUrl}/${locale}`,
      languages: {
        es: baseUrl,
        en: `${baseUrl}/en`,
        de: `${baseUrl}/de`,
        it: `${baseUrl}/it`,
        fr: `${baseUrl}/fr`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocale = locale === "en" || locale === "de" || locale === "it" || locale === "fr" ? locale : "es";
  const messages = allMessages[validLocale];

  return (
    <I18nProvider locale={validLocale} messages={messages}>
      <UpdateHtmlLang locale={validLocale} />
      {children}
    </I18nProvider>
  );
}
