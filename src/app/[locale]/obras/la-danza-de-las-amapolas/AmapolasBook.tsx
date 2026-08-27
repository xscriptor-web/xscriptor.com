"use client";

import { useState, useCallback, useRef } from "react";
import { XCompleteBook, XBookFullDecrypt } from "@/app/components/xcomponents";

const SECTION_NAMES: Record<string, string[]> = {
  es: ["LUCIÉRNAGAS", "UNIVERSO", "CONSTELACIONES", "INSTANTES", "AUTOPSIA"],
  en: ["FIREFLIES", "UNIVERSE", "CONSTELLATIONS", "INSTANTS", "AUTOPSY"],
  de: ["LEUCHTKÄFER", "UNIVERSUM", "KONSTELLATIONEN", "AUGENBLICKE", "AUTOPSIE"],
  it: ["LUCCIOLE", "UNIVERSO", "COSTELLAZIONI", "ISTANTI", "AUTOPSIA"],
  fr: ["LUCIOLES", "UNIVERS", "CONSTELLATIONS", "INSTANTS", "AUTOPSIE"],
};

const TOTAL_BG = 31;

function getBgForPage(page: number): string {
  const idx = (page % TOTAL_BG) + 1;
  return `/images/obras/la-danza-de-las-amapolas/amapolasbook/bg${String(idx).padStart(2, "0")}.webp`;
}

export default function AmapolasBook({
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
      sectionNames={SECTION_NAMES}
      onPageChange={handlePageChange}
      renderPoem={(content) => <XBookFullDecrypt content={content} />}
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
