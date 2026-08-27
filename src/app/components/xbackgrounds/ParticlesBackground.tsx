"use client";

import { useEffect } from "react";
import { XParticles } from "@xscriptor/xbackgrounds";

const ParticlesBackground = () => {
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      root.classList.toggle("dark", isDark);
      root.classList.toggle("light", !isDark);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return (
    <XParticles
      particleCount={1200}
      trailOpacity={0.07}
      speed={0.8}
      lightBg="255,255,255"
      darkBg="10,10,10"
    />
  );
};

export default ParticlesBackground;
