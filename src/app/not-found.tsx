"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

function BookSvg() {
  return (
    <svg
      viewBox="0 0 100 120"
      className="w-24 h-28 mb-6"
      fill="none"
      stroke="var(--accent)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 15 L50 10 L80 15 L80 95 L50 100 L20 95 Z" />
      <path d="M50 10 L50 100" strokeDasharray="3 3" opacity="0.5" />
      <line x1="30" y1="30" x2="45" y2="28" />
      <line x1="30" y1="40" x2="45" y2="38" />
      <line x1="30" y1="50" x2="45" y2="48" />
      <line x1="55" y1="30" x2="70" y2="28" />
      <line x1="55" y1="40" x2="70" y2="38" />
      <line x1="55" y1="50" x2="70" y2="48" />
      <path d="M20 15 L20 95" strokeWidth="3" />
      <path d="M80 15 L80 95" strokeWidth="3" />
    </svg>
  );
}

const LOCALE_RE = /^\/(en|es|de|it|fr)/;

const messages: Record<string, { msg: string; link: string; href: string }> = {
  es: { msg: "Página no encontrada", link: "Volver al inicio", href: "/" },
  en: { msg: "Page not found", link: "Back to home", href: "/en/" },
  de: { msg: "Seite nicht gefunden", link: "Zurück zur Startseite", href: "/de/" },
  it: { msg: "Pagina non trovata", link: "Torna alla home", href: "/it/" },
  fr: { msg: "Page non trouvée", link: "Retour à l'accueil", href: "/fr/" },
};

export default function NotFound() {
  const pathname = usePathname();
  const match = pathname.match(LOCALE_RE);
  const locale = match ? match[1] : "es";
  const t = messages[locale] ?? messages.es;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <BookSvg />
      <h1 className="text-6xl font-bold mb-8 text-[var(--accent)]">404</h1>
      <p className="text-xl mb-8 max-w-md">{t.msg}</p>
      <Link
        href={t.href}
        className="px-6 py-3 border border-[var(--accent)] rounded-full
          text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-text)]
          transition-all duration-300 font-medium"
      >
        {t.link}
      </Link>
    </div>
  );
}
