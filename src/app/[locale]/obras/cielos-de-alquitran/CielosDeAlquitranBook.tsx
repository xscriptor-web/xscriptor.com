"use client";

import { useState, useCallback, useRef } from "react";
import { XCompleteBook } from "@/app/components/xcomponents";

const TOTAL_BG = 30;

function getBgForPage(page: number): string {
  const idx = (page % TOTAL_BG) + 1;
  return `/images/obras/cielos-de-alquitran/cielosdealquitranbook/bg${String(idx).padStart(2, "0")}.webp`;
}

export default function CielosDeAlquitranBook({
  rawText,
  coverImage,
  locale,
}: {
  rawText: string;
  coverImage?: string;
  locale: "es" | "en" | "de" | "it" | "fr";
}) {
  const [bgIndex, setBgIndex] = useState(0);
  const preloaded = useRef<Set<string>>(new Set());

  const handlePageChange = useCallback((page: number) => {
    const idx = page % TOTAL_BG;
    setBgIndex(idx);
    const nextSrc = getBgForPage(page + 1);
    if (!preloaded.current.has(nextSrc)) {
      preloaded.current.add(nextSrc);
      const img = new Image();
      img.src = nextSrc;
    }
  }, []);

  return (
    <XCompleteBook
      rawText={rawText}
      coverImage={coverImage}
      backgroundImage={getBgForPage(bgIndex)}
      locale={locale}
      onPageChange={handlePageChange}
      labels={
        locale === "de"
          ? { prev: "Zurück", next: "Weiter", pageOf: "Seite {current} von {total}", index: "Inhalt" }
          : locale === "en"
            ? { prev: "Previous", next: "Next", pageOf: "Page {current} of {total}", index: "Index" }
            : locale === "it"
              ? { prev: "Precedente", next: "Successivo", pageOf: "Pagina {current} di {total}", index: "Indice" }
              : locale === "fr"
                ? { prev: "Précédent", next: "Suivant", pageOf: "Page {current} sur {total}", index: "Index" }
                : undefined
      }
    />
  );
}
