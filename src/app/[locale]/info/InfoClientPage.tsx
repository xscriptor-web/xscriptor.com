"use client";
import { useT } from "@/app/i18n-provider";
import Image from "next/image";
import ParticlesBackground from "@/app/components/xbackgrounds/ParticlesBackground";
import styles from "@/app/info/InfoPage.module.css";

export default function InfoClientPage() {
  const t = useT("InfoPage");

  const pressCards = t.raw<{ title: string; description: string; href: string }[]>("pressCards");
  const timeline = t.raw<{ date: string; event: string }[]>("timelineEntries");

  return (
    <div className={styles.page}>
      <ParticlesBackground />
      <div className={styles.content}>
        <h2>{t("bio")}</h2>
        <p className={styles.bioText}>{t("bioText1")}</p>

        <div className={styles.firma}>
          <Image src="/fop.png" alt={t("signature")} width={185} height={77} className={styles.firma} />
        </div>

        <h2>{t("pressTitle")}</h2>
        <div className={styles["card-container"]}>
          {pressCards.map((card, i) => (
            <a key={i} href={card.href} className={styles["card"]} target="_blank" rel="noopener noreferrer">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </a>
          ))}
        </div>

        <h2>{t("timeline")}</h2>
        <ul className={`${styles["timeline"]} ${styles.p}`}>
          {timeline.map((entry, i) => (
            <li key={i}>
              <strong>{entry.date}</strong> — <em>{entry.event}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}