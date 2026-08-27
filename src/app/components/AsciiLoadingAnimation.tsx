"use client";

import { useState, useEffect } from "react";
import frames from "./ascii-frames.json";

export default function AsciiLoadingAnimation({ onDone }: { onDone?: () => void }) {
  const [index, setIndex] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (index >= frames.length - 1) {
      setClosing(true);
      const t = setTimeout(() => onDone?.(), 250);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex(index + 1), 35);
    return () => clearTimeout(t);
  }, [index, onDone]);

  useEffect(() => {
    const t = setTimeout(() => {
      setClosing(true);
      setTimeout(() => onDone?.(), 250);
    }, 4000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center
                  bg-(--bg) transition-opacity duration-200
                  ${closing ? "opacity-0" : "opacity-100"}`}
      aria-busy="true"
      aria-live="polite"
    >
      <pre
        aria-hidden="true"
        style={{
          margin: 0,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
          fontSize: "min(100vw / 150, 100vh / 84)",
          lineHeight: 1,
          letterSpacing: 0,
          color: "var(--text)",
          whiteSpace: "pre",
          overflow: "hidden",
          textAlign: "center",
          userSelect: "none",
        }}
      >
        {frames[index]}
      </pre>
    </div>
  );
}
