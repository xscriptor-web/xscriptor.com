"use client";

import {
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import styles from "./XGlassNavbar.module.css";

// ─── Types (mirroring @xscriptor/xcomponents XNavbar) ───────────────

export type NavLinkItem = {
  /** Ruta destino */
  url: string;
  /** Texto visible */
  title: string;
  /** Si es true abre en pestaña nueva y muestra el indicador ↗ */
  external?: boolean;
  /** Muestra el indicador ↗ (default: true si external es true) */
  showExternalIcon?: boolean;
};

/**
 * ReactNode estático O función de render (size, color?) => ReactNode.
 */
export type IconRenderer =
  | ReactNode
  | ((size: number, color?: string) => ReactNode);

export type ThemeToggleIcons = {
  /** Ícono/renderer hacia tema oscuro (ReactNode o función) */
  toDark: IconRenderer;
  /** Ícono/renderer hacia tema claro (ReactNode o función) */
  toLight: IconRenderer;
};

export type XGlassNavbarProps = {
  /** Links a la izquierda del logo en desktop */
  linksLeft?: NavLinkItem[];
  /** Links a la derecha del logo en desktop */
  linksRight?: NavLinkItem[];
  /** Contenido del botón central (texto o JSX). Por defecto: "X" */
  logo?: ReactNode;
  /** Si true el logo actúa como toggle de tema. Default: true */
  logoAsThemeToggle?: boolean;
  /** Callback custom si logoAsThemeToggle es false */
  onLogoClick?: () => void;
  /** Íconos para el toggle de tema */
  themeIcons?: ThemeToggleIcons;
  /** Tema inicial. Default: "light" */
  defaultTheme?: "light" | "dark";
  /** Key de localStorage para persistencia del tema. Default: "theme" */
  storageKey?: string;
  /** Color base de los enlaces. Default: var(--text) */
  linkColor?: string;
  /** Color al hacer hover sobre los enlaces */
  linkHoverColor?: string;
  /** Color del borde inferior del enlace activo */
  linkActiveColor?: string;
  /** Color base de los íconos */
  iconColor?: string;
  /** Color de los íconos al hacer hover sobre el logo */
  iconHoverColor?: string;
  /** Tamaño en px que se pasa a IconRenderer cuando es función. Default: 22 */
  iconSize?: number;
  /** Color de las 3 barras (y la X de cierre móvil). Default: currentColor */
  hamburgerColor?: string;
  /** Ancho de las barras. Cualquier unidad CSS. Default: "1.25rem" */
  hamburgerBarWidth?: string;
  /** Grosor (altura) de las barras. Cualquier unidad CSS. Default: "2px" */
  hamburgerBarThickness?: string;
  /** Variables CSS extra inyectadas en el style del <header> */
  cssVars?: Record<string, string>;
  /** aria-label del botón hamburguesa cuando está cerrado. Default: "Abrir menú" */
  labelOpen?: string;
  /** aria-label del botón hamburguesa cuando está abierto. Default: "Cerrar menú" */
  labelClose?: string;
  /** Texto del botón de tema oscuro en menú móvil. Default: "Oscuro" */
  labelDark?: string;
  /** Texto del botón de tema claro en menú móvil. Default: "Claro" */
  labelLight?: string;
  /** aria-label del <nav> desktop */
  navLabel?: string;
  /** aria-label del menú mobile overlay */
  menuLabel?: string;
  /** Prefijo del aria-label en cada link. Default: "Ir a " */
  linkLabelPrefix?: string;
  /** Función que retorna el aria-label del logo (theme-toggle). Recibe el tema actual */
  themeToggleAriaLabel?: (theme: "light" | "dark") => string;
  /** Función que retorna el title del logo (theme-toggle). Recibe el tema actual */
  themeToggleTitle?: (theme: "light" | "dark") => string;
  /** className extra que se añade al contenedor nav */
  className?: string;
};

// ─── Helpers ────────────────────────────────────────────────────────

function renderIconElement(
  icon: IconRenderer | undefined,
  size: number,
  color?: string,
): ReactNode {
  if (icon === undefined) return null;
  if (typeof icon === "function") {
    return icon(size, color);
  }
  return icon;
}

// ─── Component ──────────────────────────────────────────────────────

export default function XGlassNavbar({
  linksLeft = [],
  linksRight = [],
  logo = "X",
  logoAsThemeToggle = true,
  onLogoClick,
  themeIcons,
  defaultTheme = "light",
  storageKey = "theme",
  linkColor = "var(--text)",
  linkHoverColor,
  linkActiveColor = "var(--accent)",
  iconColor,
  iconHoverColor,
  iconSize = 22,
  hamburgerColor,
  hamburgerBarWidth = "1.25rem",
  hamburgerBarThickness = "2px",
  cssVars,
  labelOpen = "Abrir menú",
  labelClose = "Cerrar menú",
  labelDark = "Oscuro",
  labelLight = "Claro",
  navLabel = "Navegación principal",
  menuLabel = "Menú de navegación",
  linkLabelPrefix = "Ir a ",
  themeToggleAriaLabel,
  themeToggleTitle,
  className = "",
}: XGlassNavbarProps) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">(defaultTheme);
  const [themeReady, setThemeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // ── Sync theme from localStorage after hydration ─────────────
  // El estado arranca con el default (idéntico en server y client para no
  // romper la hidratación). Aquí, tras el paint, se sincroniza con el valor
  // guardado. El <head> (script beforeInteractive) ya aplicó data-theme antes
  // del paint, así que no hay flash de tema.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === "light" || stored === "dark") {
        setTheme(stored);
      }
    } catch {
      // localStorage not available (SSR / static export edge case)
    }
    setThemeReady(true);
  }, [storageKey]);

  // ── Apply data-theme attribute + persist (solo tras hidratar) ─
  useEffect(() => {
    if (!themeReady) return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // localStorage not available
    }
  }, [themeReady, theme, storageKey]);

  // ── Body scroll lock when mobile menu is open ────────────────
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  // ── Close menu on route change ───────────────────────────────
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // ── Close menu on Escape key ─────────────────────────────────
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  // ── Theme toggle ─────────────────────────────────────────────
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const handleLogoClick = useCallback(() => {
    if (logoAsThemeToggle) {
      toggleTheme();
    }
    onLogoClick?.();
  }, [logoAsThemeToggle, onLogoClick, toggleTheme]);

  // ── Active link detection ────────────────────────────────────
  const isActive = useCallback(
    (url: string): boolean => {
      if (!pathname) return false;
      // Normalise trailing slashes
      const normalizedUrl = url.replace(/\/$/, "");
      const normalizedPath = pathname.replace(/\/$/, "");
      // Exact match
      if (normalizedPath === normalizedUrl) return true;
      // Avoid matching "/" or bare locale (e.g. "/es") against everything
      if (normalizedUrl === "") return false;
      if (/^\/[a-z]{2}$/.test(normalizedUrl)) return false;
      // For sub-routes, ensure the match is at a path boundary
      return normalizedPath.startsWith(normalizedUrl + "/");
    },
    [pathname],
  );

  // ── Render helper ────────────────────────────────────────────
  const renderLink = (item: NavLinkItem, mobile = false) => {
    const active = isActive(item.url);
    const classList = mobile
      ? `${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`
      : `${styles.link} ${active ? styles.linkActive : ""}`;

    return (
      <a
        key={item.url + item.title}
        href={item.url}
        className={classList}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        aria-label={
          item.external
            ? `${linkLabelPrefix}${item.title} (${item.url})`
            : `${linkLabelPrefix}${item.title}`
        }
        onClick={() => {
          if (mobile) setMenuOpen(false);
        }}
        style={{ color: active ? linkActiveColor : linkColor }}
      >
        {item.title}
        {item.external && (item.showExternalIcon !== false) && (
          <span className={styles.externalIcon} aria-hidden="true">
            ↗
          </span>
        )}
      </a>
    );
  };

  // ── Current theme icon to display ────────────────────────────
  const currentThemeIcon =
    theme === "light"
      ? themeIcons?.toDark
      : themeIcons?.toLight;

  // ── Build cssVars style ──────────────────────────────────────
  const navStyle: Record<string, string> = {
    ...(cssVars ?? {}),
  };
  if (hamburgerColor) {
    navStyle["--hamburger-color"] = hamburgerColor;
  }
  if (hamburgerBarWidth) {
    navStyle["--hamburger-width"] = hamburgerBarWidth;
  }
  if (hamburgerBarThickness) {
    navStyle["--hamburger-thickness"] = hamburgerBarThickness;
  }


  return (
    <>
      {/* ── Fixed outer wrapper ─────────────────────────────── */}
      <div className={styles.outer}>
        <header
          className={`${styles.nav} ${className}`}
          style={Object.keys(navStyle).length > 0 ? navStyle : undefined}
        >
          {/* ── Left links (desktop) ─────────────────────────── */}
          <div className={styles.sectionLeft} role="list">
            {linksLeft.map((item) => renderLink(item, false))}
          </div>

          {/* ── Logo / Theme toggle ─────────────────────────── */}
          <button
            type="button"
            className={styles.logoBtn}
            onClick={handleLogoClick}
            aria-label={
              themeToggleAriaLabel
                ? themeToggleAriaLabel(theme)
                : `${theme === "light" ? labelDark : labelLight}`
            }
            title={
              themeToggleTitle
                ? themeToggleTitle(theme)
                : `${theme === "light" ? labelDark : labelLight}`
            }
          >
            <span className={styles.logoIconLeft}>
              {renderIconElement(themeIcons?.toLight, iconSize, iconColor)}
            </span>
            {logo}
            <span className={styles.logoIconRight}>
              {renderIconElement(themeIcons?.toDark, iconSize, iconColor)}
            </span>
          </button>

          {/* ── Right links (desktop) ────────────────────────── */}
          <div className={styles.sectionRight} role="list">
            {linksRight.map((item) => renderLink(item, false))}
          </div>
        </header>
      </div>

      {/* ── Hamburger / close button (above everything) ──────── */}
      <button
        type="button"
        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? labelClose : labelOpen}
        aria-expanded={menuOpen}
        aria-controls="xglassnav-mobile-menu"
      >
        <span className={styles.hamburgerInner}>
          <span className={styles.hamburgerBar} />
          <span className={styles.hamburgerBar} />
          <span className={styles.hamburgerBar} />
        </span>
      </button>

      {/* ── Mobile menu overlay ─────────────────────────────── */}
      <nav
        id="xglassnav-mobile-menu"
        aria-label={menuLabel}
        className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ""}`}
        role="navigation"
      >
        {[...linksLeft, ...linksRight].map((item) => renderLink(item, true))}

        {/* ── Theme toggle in mobile menu ──────────────────── */}
        {themeIcons && (
          <div className={styles.mobileTheme}>
            <button
              type="button"
              className={styles.mobileThemeBtn}
              onClick={toggleTheme}
              aria-label={
                themeToggleAriaLabel
                  ? themeToggleAriaLabel(theme)
                  : `${theme === "light" ? labelDark : labelLight}`
              }
            >
              {renderIconElement(
                theme === "light"
                  ? themeIcons.toDark
                  : themeIcons.toLight,
                iconSize - 4,
                iconColor,
              )}
              <span>{theme === "light" ? labelDark : labelLight}</span>
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
