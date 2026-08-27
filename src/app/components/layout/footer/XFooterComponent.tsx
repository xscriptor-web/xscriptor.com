"use client";
import { usePathname } from "next/navigation";
import enMessages from "../../../../../messages/en.json";
import esMessages from "../../../../../messages/es.json";
import deMessages from "../../../../../messages/de.json";
import { getMsg } from "@/app/lib/i18n-utils";
import XMinimalFooter from "../../xcomponents/xminimalfooter/XMinimalFooter";

const allMessages = { en: enMessages, es: esMessages, de: deMessages } as const;

const LOCALE_RE = /^\/(en|es|de)/;

function getLocale(pathname: string): string {
  const match = pathname.match(LOCALE_RE);
  return match ? match[1] : "es";
}

export default function SiteXFooter() {
  const pathname = usePathname();
  const locale = getLocale(pathname);
  const msgs = allMessages[locale as keyof typeof allMessages] ?? allMessages.es;
  const t = (k: string) => getMsg(msgs, `Footer.${k}`);

  const links = [
    { label: t("terms"), href: `/${locale}/terminos-y-condiciones` },
    { label: t("contact"), href: `/${locale}/contacto` },
  ];

  const year = new Date().getFullYear();
  const copyright = `${t("copyright")} ${year}`;

  return (
    <XMinimalFooter
      copyright={copyright}
      links={links}
    />
  );
}
