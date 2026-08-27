"use client";

import { useRef, useEffect, useState } from "react";
import { useT, useLocale } from "@/app/i18n-provider";
import Link from "next/link";
import styles from "@/app/obras/ObrasPage.module.css";

const BOOKS = [
  { slug: "boulevard", key: "boulevard", img: "/images/colecciones/libros/boulevard.webp" },
  { slug: "asintota", key: "asintota", img: "/images/obras/asintota/portada.jpg" },
  { slug: "primavera-en-el-desierto", key: "primavera", img: "/images/obras/primavera-en-el-desierto/primavera-en-el-desierto.jpg" },
  { slug: "la-danza-de-las-amapolas", key: "amapolas", img: "/images/obras/la-danza-de-las-amapolas/portada.webp" },
  { slug: "colaterales", key: "colaterales", img: "/images/obras/colaterales/portada.jpg" },
  { slug: "cielos-de-alquitran", key: "cielos", img: "/images/obras/cielos-de-alquitran/portada.jpg" },
];

function BookSection({
  book,
  locale,
  t,
  index,
  active,
}: {
  book: (typeof BOOKS)[number];
  locale: string;
  t: (k: string) => string;
  index: number;
  active: boolean;
}) {
  const title = t(`Books.${book.key}`);
  const desc = t(`Books.${book.key}Desc`);
  const alignLeft = index % 2 === 0;

  return (
    <section
      className={`${styles.bookSection} ${active ? styles.bookActive : styles.bookBlurred}`}
    >
      {book.img ? (
        <img src={book.img} alt="" className={styles.bookBg} />
      ) : (
        <div className={styles.bookBgSolid} />
      )}
      {book.img && <div className={styles.bookOverlay} />}
      <div className={styles.bookContent}>
        <div
          className={`${styles.bookTextBlock} ${alignLeft ? styles.textLeft : styles.textRight}`}
        >
          <Link
            href={`/${locale}/obras/${book.slug}`}
            className={`${styles.bookTitle} ${!book.img ? styles.titleMarked : ""}`}
          >
            <span className={styles.wordBg}>{title}</span>
          </Link>
          <p className={styles.bookDesc}>
            <span className={styles.wordBg}>{desc}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function ObrasClientPage() {
  const t = useT();
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const sectionEls = container.querySelectorAll<HTMLElement>("[data-section]");

    const handleScroll = () => {
      const mid = window.innerHeight / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      sectionEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = Number(el.getAttribute("data-section"));
        }
      });
      setActiveIndex(bestIdx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.pageTitle}>{t("ObrasPage.title")}</h1>
      <div ref={containerRef} className={styles.sectionsContainer}>
        {BOOKS.map((book, i) => (
          <div
            key={book.slug}
            data-section={i}
            className={i === 0 ? styles.firstSection : ""}
          >
            <BookSection
              book={book}
              locale={locale}
              t={t}
              index={i}
              active={i === activeIndex}
            />
          </div>
        ))}
        <div>
          <section className={styles.bookSection}>
            <img src="/images/obras/grafo/background.webp" alt="" className={styles.bookBg} />
            <div className={styles.bookOverlay} />
            <div className={styles.bookContent}>
              <div className={`${styles.bookTextBlock} ${styles.textCenter}`}>
                <Link
                  href={`/${locale}/obras/grafo`}
                  className={styles.bookTitle}
                >
                  <span className={styles.wordBg}>{t("ObrasPage.grafoTitle")}</span>
                </Link>
                <p className={styles.bookDesc}>
                  <span className={styles.wordBg}>{t("ObrasPage.grafoDesc")}</span>
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}