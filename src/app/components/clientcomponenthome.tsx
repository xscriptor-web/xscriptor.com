"use client";

import { useEffect, useState } from "react";
import { useT } from "@/app/i18n-provider";
import AsciiLoadingAnimation from "./AsciiLoadingAnimation";
import styles from "./ClientComponentHome.module.css";

import { XZigZagLayoutVideo, XHomeColors } from "./xcomponents";
import type { WordConfig } from "@xscriptor/xcomponents/content";


export default function Clientcomponenthome() {
  const [loading, setLoading] = useState(true);
  const hp = useT("HomePhrases");

  const primerafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase1");
  const segundafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase2");
  const tercerafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase3");
  const cuartafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase4");
  const quintafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase5");
  const sextafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase6");
  const septimafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase7");
  const octavafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase8");
  const novenafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase9");
  const decimafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase10");
  const onceavafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase11");
  const doceavafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase12");
  const treceavafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase13");
  const catorceavafrase: WordConfig[] = hp.raw<WordConfig[]>("phrase14");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={styles.container}>

      {loading && (
        <div className={styles.loadingOverlay}>
          <AsciiLoadingAnimation onDone={() => setLoading(false)} />
        </div>
      )}

      {!loading && (
        <div>

          {/* Zigzag con línea entre frases */}
          <div style={{ marginTop: "-4rem" }}>
          <XZigZagLayoutVideo startSide="left" textAlign="side" showLine={true} lineColor="var(--accent)" lineThickness={0.3} gap="1.5rem" imageSrc="/images/blog/conocerlamorfologiadeloindeterminado.webp">
            <XHomeColors words={primerafrase} tag="h1" />
            <XHomeColors words={segundafrase} tag="p" />
            <XHomeColors words={tercerafrase} tag="p" />
            <XHomeColors words={cuartafrase} tag="p" />
            <XHomeColors words={quintafrase} tag="p" />
            <XHomeColors words={sextafrase} tag="p" />
          </XZigZagLayoutVideo>
          </div>

          {/* Zigzag con línea entre frases (segunda tanda) */}
          <XZigZagLayoutVideo startSide="right" textAlign="side" showLine={true} lineColor="var(--accent)" lineThickness={0.3} gap="1.5rem" imageSrc="/images/colecciones/arte/arte006.webp">
            <XHomeColors words={septimafrase} tag="h2" />
            <XHomeColors words={doceavafrase} tag="p" />
            <XHomeColors words={treceavafrase} tag="p" />
            <XHomeColors words={novenafrase} tag="p" />
            <XHomeColors words={decimafrase} tag="p" />
            <XHomeColors words={onceavafrase} tag="p" />
            <XHomeColors words={catorceavafrase} tag="p" />
            <XHomeColors words={octavafrase} tag="p" />
          </XZigZagLayoutVideo>

        </div>
      )}
    </div>
  );
}
