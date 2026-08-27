"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { XGlassNavbar } from "./xcomponents";
import { SunIcon, MoonIcon } from "./icons/navbar/navbarIcons";
import { usePathname } from "next/navigation";

const LOCALE_RE = /^\/(en|es|de|it|fr)/;
const LOCALES = ["en", "de", "es", "it", "fr"];

const NAV_LEFT_KEYS: { url: string; key: string | null; external?: boolean }[] = [
  { url: "/", key: "home" },
  { url: "/obras", key: "obras" },
  { url: "/info", key: "info" },
];

const NAV_RIGHT_KEYS: { url: string; key: string | null; external?: boolean; showExternalIcon?: boolean }[] = [
  { url: "/contacto", key: "contacto" },
  { url: "/blog", key: "blog" },
  { url: "https://xscriptor.io", key: "dev", external: true, showExternalIcon: false },
];

const LOCALE_KEYS: Record<string, Record<string, string>> = {
  es: { home: "Inicio", obras: "Obras", info: "Info", contacto: "Contacto", blog: "Blog", dev: "</>" },
  en: { home: "Home", obras: "Works", info: "Info", contacto: "Contact", blog: "Blog", dev: "</>" },
  de: { home: "Startseite", obras: "Werke", info: "Info", contacto: "Kontakt", blog: "Blog", dev: "</>" },
  it: { home: "Home", obras: "Opere", info: "Info", contacto: "Contatto", blog: "Blog", dev: "</>" },
  fr: { home: "Accueil", obras: "Œuvres", info: "Info", contacto: "Contact", blog: "Blog", dev: "</>" },
};

const THEME_ICONS = {
  toDark:  (size: number) => <MoonIcon size={size} />,
  toLight: (size: number) => <SunIcon  size={size} />,
};

function getLocale(pathname: string): "en" | "es" | "de" | "it" | "fr" {
  const match = pathname.match(LOCALE_RE);
  if (match && LOCALES.includes(match[1])) return match[1] as "en" | "es" | "de" | "it" | "fr";
  return "es";
}

function stripLocale(path: string): string {
  return path.replace(LOCALE_RE, "") || "/";
}

const langLabels: Record<string, string> = { en: "EN", es: "ES", de: "DE", it: "IT", fr: "FR" };

const NAV_LABELS: Record<string, { open: string; close: string; dark: string; light: string }> = {
  es: { open: "Abrir menú", close: "Cerrar menú", dark: "Oscuro", light: "Claro" },
  en: { open: "Open menu", close: "Close menu", dark: "Dark", light: "Light" },
  de: { open: "Menü öffnen", close: "Menü schließen", dark: "Dunkel", light: "Hell" },
  it: { open: "Apri menu", close: "Chiudi menu", dark: "Scuro", light: "Chiaro" },
  fr: { open: "Ouvrir le menu", close: "Fermer le menu", dark: "Sombre", light: "Clair" },
};

const TransitionProvider = () => {
  const pathName = usePathname();
  const currentLocale = getLocale(pathName);
  const navT = LOCALE_KEYS[currentLocale] || LOCALE_KEYS.es;

  const NAV_LEFT = useMemo(() => NAV_LEFT_KEYS.map((item) => ({
    ...item,
    url: item.external ? item.url : `/${currentLocale}${item.url === "/" ? "" : item.url}`,
    title: item.key ? navT[item.key] : "",
  })), [currentLocale, navT]);

  const NAV_RIGHT = useMemo(() => NAV_RIGHT_KEYS.map((item) => ({
    ...item,
    url: item.external ? item.url : `/${currentLocale}${item.url}`,
    title: item.key ? navT[item.key] : "",
  })), [currentLocale, navT]);

  const switchLocale = (nextLocale: string) => {
    const currentPath = stripLocale(pathName).replace(/\/+$/, "");
    const target = currentPath === "" ? `/${nextLocale}` : `/${nextLocale}${currentPath}`;
    window.location.href = target;
  };

  return (
    <>
      <XGlassNavbar
        linksLeft={NAV_LEFT}
        linksRight={NAV_RIGHT}
        logo="X"
        logoAsThemeToggle
        themeIcons={THEME_ICONS}
        storageKey="theme"
        labelOpen={NAV_LABELS[currentLocale].open}
        labelClose={NAV_LABELS[currentLocale].close}
        labelDark={NAV_LABELS[currentLocale].dark}
        labelLight={NAV_LABELS[currentLocale].light}
        hamburgerBarWidth="1rem"
        hamburgerBarThickness="2px"
        iconColor="var(--text)"
        iconHoverColor="var(--accent)"
        iconSize={22}
        linkColor="var(--text)"
        linkHoverColor="var(--text)"
        linkActiveColor="var(--accent)"
      />

      {/* Language selector dock — bottom center */}
      <nav aria-label={currentLocale === "de" ? "Sprache auswählen" : currentLocale === "it" ? "Seleziona lingua" : currentLocale === "fr" ? "Choisir la langue" : currentLocale === "en" ? "Select language" : "Seleccionar idioma"} className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-3 py-2.5 rounded-full
        bg-[var(--bg)]/80 backdrop-blur-xl border border-[var(--border)] shadow-lg">
        {LOCALES.map((loc) => (
          <button
            key={loc}
            onClick={() => { if (loc !== currentLocale) switchLocale(loc); }}
            aria-label={navT[loc] || langLabels[loc]}
            aria-current={loc === currentLocale ? "true" : undefined}
            className={`text-xs font-mono px-2 py-1 rounded-full transition-all duration-200 cursor-pointer
              ${loc === currentLocale
                ? "bg-[var(--accent)] text-[var(--accent-text)] font-bold scale-105"
                : "text-[var(--text)] hover:text-[var(--accent)] hover:bg-[var(--border)]"}`}
          >
            {langLabels[loc]}
          </button>
        ))}
      </nav>

      <AnimatePresence mode="wait">
        <div key={pathName}>
          <motion.div
            className="pointer-events-none fixed inset-x-0 top-0 bg-black rounded-b-[100px] z-[100]"
            style={{ height: "100vh" }}
            initial={{ height: "100vh" }}
            animate={{ height: 0 }}
            exit={{ height: "100vh" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
          <motion.div
            className="pointer-events-none fixed inset-0 m-auto text-white text-5xl md:text-8xl cursor-default z-[110] w-fit h-fit"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {pathName.substring(1)}
          </motion.div>
          <motion.div
            className="pointer-events-none fixed inset-x-0 bottom-0 bg-black rounded-t-[100px] z-[100]"
            style={{ height: "100vh" }}
            initial={{ height: "100vh" }}
            animate={{ height: 0 }}
            exit={{ height: "100vh" }}
            transition={{ delay: 0.2, duration: 0.2, ease: "easeOut" }}
          />
        </div>
      </AnimatePresence>
    </>
  );
};

export default TransitionProvider;
