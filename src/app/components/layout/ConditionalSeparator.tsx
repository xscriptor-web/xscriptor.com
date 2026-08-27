"use client";

import { XSeparator } from "@xscriptor/xcomponents";
import { usePathname } from "next/navigation";

const LOCALES = ["es", "en", "de", "it", "fr"];
const HOME_PATHS = ["/", ...LOCALES.flatMap((l) => [`/${l}/`, `/${l}`])];
const OBRAS_PATHS = ["/obras", "/obras/", ...LOCALES.flatMap((l) => [`/${l}/obras`, `/${l}/obras/`])];
const BLOG_PATHS = ["/blog", "/blog/", ...LOCALES.flatMap((l) => [`/${l}/blog`, `/${l}/blog/`])];
const GRAFO_PATHS = ["/obras/grafo", ...LOCALES.flatMap((l) => [`/${l}/obras/grafo`])];
const CONTACTO_PATHS = ["/contacto", "/contacto/", ...LOCALES.flatMap((l) => [`/${l}/contacto`, `/${l}/contacto/`])];
const ALL_HIDDEN = [...HOME_PATHS, ...OBRAS_PATHS, ...BLOG_PATHS, ...GRAFO_PATHS, ...CONTACTO_PATHS];

export default function ConditionalSeparator() {
  const pathname = usePathname();
  const clean = pathname.replace(/\/+/g, "/").replace(/\/$/, "");
  if (ALL_HIDDEN.includes(clean) || ALL_HIDDEN.includes(clean + "/")) return null;
  if (clean.includes("/asintota") || clean.includes("/asíntota") || clean.includes("/cielos-de-alquitran") || clean.includes("/la-danza-de-las-amapolas")) return null;
  return (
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
      className="my-8"
    />
  );
}
