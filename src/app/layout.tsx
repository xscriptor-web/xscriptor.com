import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "@xscriptor/xcomponents/styles.css";
import esMessages from "../../messages/es.json";
import { I18nProvider } from "@/app/i18n-provider";
import TransitionProvider from "@/app/components/transitionProvider";
import LenisProvider from "@/app/components/LenisProvider";
import ConditionalSeparator from "@/app/components/layout/ConditionalSeparator";
import SiteXFooter from "@/app/components/layout/footer/XFooterComponent";
import { getMsg } from "@/app/lib/i18n-utils";

export const metadata: Metadata = {
  metadataBase: new URL("https://xscriptor.com"),
  title: {
    default: getMsg(esMessages, "Layout.title"),
    template: getMsg(esMessages, "Layout.titleTemplate"),
  },
  description: getMsg(esMessages, "Layout.description"),
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://xscriptor.com",
    siteName: "Xscriptor",
    images: [{ url: "/xscriptor-signature.png", width: 1200, height: 1200 }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@xscriptor",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark")}}catch(e){}})();`}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col bg-(--bg) text-(--text) overflow-x-hidden">
        <a href="#main-content" className="skip-to-content">
          Saltar al contenido principal
        </a>
        <I18nProvider locale="es" messages={esMessages}>
          <LenisProvider />
          <TransitionProvider />
          <ConditionalSeparator />
          <main id="main-content" className="px-4 sm:px-6 lg:px-8 pt-16">{children}</main>
          <ConditionalSeparator />
          <SiteXFooter />
        </I18nProvider>
      </body>
    </html>
  );
}
