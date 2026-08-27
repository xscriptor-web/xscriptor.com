"use client";
import { useT } from "@/app/i18n-provider";
import { XSeparator } from "@xscriptor/xcomponents";
import ParticlesBackground from "@/app/components/xbackgrounds/ParticlesBackground";
import PublicKeyCard from "@/app/components/publickey/PublicKeyCard";
import styles from "@/app/contacto/ContactPage.module.css";

export default function ContactoClientPage() {
  const cl = useT("ContactPage");

  return (
    <div className={styles.pageContainer}>
      <ParticlesBackground />
      <div className={styles.content}>
        <XSeparator
          orientation="horizontal"
          variant="dashed"
          hasX
          color="var(--accent)"
          xColor="var(--accent)"
          thickness="1px"
          gap="2rem"
          isFaded
          xBg="var(--bg)"
        />
        <h1>{cl("title")}</h1>
        <PublicKeyCard />
        <XSeparator
          orientation="horizontal"
          variant="dashed"
          hasX
          color="var(--accent)"
          xColor="var(--accent)"
          thickness="1px"
          gap="2rem"
          isFaded
          xBg="var(--bg)"
        />
      </div>
    </div>
  );
}
