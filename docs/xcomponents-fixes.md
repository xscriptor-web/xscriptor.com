# XComponents — Fixes aplicados localmente

## 1. XGlassNavbar — `isActive` marcaba siempre "Inicio" como activo

**Archivo:** `src/app/components/xcomponents/xglassnavbar/XGlassNavbar.tsx`  
**Líneas afectadas:** `isActive` (antes líneas 215–228)

### Síntoma
Al navegar a cualquier página (ej: `/es/obras`), el link "Inicio" seguía resaltado como activo. El link "Obras" también se activaba, pero "Inicio" nunca perdía el estado activo.

### Causa
El navbar recibe links con URLs tipo `/{locale}` (ej: `/es`, `/en`). La función `isActive` usaba `startsWith` para detectar sub-rutas:

```ts
return normalizedPath.startsWith(normalizedUrl);
```

Como "Inicio" apunta a `/es`, y todas las rutas bajo ese locale empiezan con `/es` (ej: `/es/obras`, `/es/blog`, etc.), `startsWith` devolvía `true` siempre.

### Fix (aplicado)

```ts
const isActive = useCallback(
  (url: string): boolean => {
    if (!pathname) return false;

    const normalizedUrl = url.replace(/\/$/, "");
    const normalizedPath = pathname.replace(/\/$/, "");

    // Exact match
    if (normalizedPath === normalizedUrl) return true;

    // NO hacer startsWith si es "/" o "/{locale}"
    if (normalizedUrl === "") return false;
    if (/^\/[a-z]{2}$/.test(normalizedUrl)) return false;

    // Para sub-rutas normales, respetar boundary con "/"
    return normalizedPath.startsWith(normalizedUrl + "/");
  },
  [pathname],
);
```

**Puntos clave:**
1. `exact match` → captura cuando realmente estamos en la página de inicio (`/es`).
2. `return false` para `""` (el `/` raíz sin locale) o para `/xx` (patrón de solo locale) → evita que el home se active con `startsWith`.
3. `startsWith(normalizedUrl + "/")` para sub-rutas → evita falsos positivos (ej: `/es/obras` no matchearía `/es/obrasasintota`).
4. El resto de links (`/es/obras`, `/es/obras/asintota`, etc.) se comportan igual que antes gracias al `startsWith` con `/`.

### Cuando toque actualizar `@xscriptor/xcomponents`
Este fix está aplicado sobre la copia local en `src/app/components/xcomponents/`. Si en el futuro sacas una nueva versión de `@xscriptor/xcomponents`, tendrás que **re-aplicar este mismo parche** en el `XGlassNavbar.tsx` de la librería (la función `isActive`).

Una forma más limpia sería mover esta lógica al paquete `@xscriptor/xcomponents` directamente y así evitar el parche local. Te paso el código listo para copiar:

```ts
const isActive = useCallback(
  (url: string): boolean => {
    if (!pathname) return false;
    const normalizedUrl = url.replace(/\/$/, "");
    const normalizedPath = pathname.replace(/\/$/, "");
    if (normalizedPath === normalizedUrl) return true;
    if (normalizedUrl === "") return false;
    if (/^\/[a-z]{2}$/.test(normalizedUrl)) return false;
    return normalizedPath.startsWith(normalizedUrl + "/");
  },
  [pathname],
);
```

## 2. XGlassNavbar — el tema no persistía (saltaba a claro al navegar al blog)

**Archivo:** `src/app/components/xcomponents/xglassnavbar/XGlassNavbar.tsx`  
**Líneas afectadas:** init/apply de tema (antes líneas 148–173)

### Síntoma
Con el tema oscuro seleccionado, al navegar desde cualquier página al blog (o a cualquier ruta, al ser navegación completa con `<a>`) la página cargaba en claro: el HTML estático no trae `data-theme` y había una carrera en el mount que sobrescribía `localStorage["theme"]` de `"dark"` a `"light"` antes de corregirse.

### Causa
El estado de tema se inicializaba con el default `"light"` y se leía `localStorage` recién en un `useEffect`. Al montar:
1. `useEffect` de init leía `"dark"` y llamaba `setTheme("dark")`.
2. El `useEffect` de apply corría **antes** del re-render con `theme = "light"` → hacía `localStorage.setItem("theme", "light")` (piso el valor guardado) y eliminaba `data-theme`.
3. Recién en el re-render siguiente se corregía a `"dark"`.

Sumado a que el navbar usa `<a href>` (recarga completa en cada navegación), el modo claro se veía cada vez y el oscuro parecía no persistir.

**Nota:** no se puede leer `localStorage` en el *lazy initializer* del `useState` porque el servidor renderiza el default y el cliente el valor guardado → `Hydration mismatch` en el botón del tema. Por eso se lee en un `useEffect` post-hidratación con un gate (`themeReady`).

### Fix (aplicado)

```ts
const [theme, setTheme] = useState<"light" | "dark">(defaultTheme);
const [themeReady, setThemeReady] = useState(false);

// Sync con localStorage DESPUÉS de hidratar (server y client renderizan el mismo default)
useEffect(() => {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    }
  } catch {
    // localStorage not available
  }
  setThemeReady(true);
}, [storageKey]);

// Apply data-theme + persist SOLO tras hidratar (nunca pisa "dark" con el default "light")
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
```

**Puntos clave:**
1. El estado arranca con `defaultTheme` en **ambos** lados (server y client) → no rompe la hidratación.
2. La lectura de `localStorage` se hace en un `useEffect` posterior al paint; mientras tanto el script del `<head>` ya aplicó `data-theme` visualmente.
3. El `useEffect` de apply no escribe nada hasta que `themeReady === true`, así el default `"light"` jamás sobrescribe el valor guardado.

**Complemento en la app (`src/app/layout.tsx`):**
- `<Script id="theme-init" strategy="beforeInteractive">` (de `next/script`) aplica `data-theme="dark"` desde `localStorage` antes del paint → evita el flash de claro en cada carga completa. Se usa `next/script` en vez de `<script dangerouslySetInnerHTML>` para que React no avise "Encountered a script tag while rendering React component".
- `<html lang="es" suppressHydrationWarning>` → ignora la diferencia de `data-theme` entre el HTML estático y el cliente (patrón de `next-themes`).

### Cuando toque actualizar `@xscriptor/xcomponents`
Re-aplicar este mismo parche en el `XGlassNavbar.tsx` del paquete (sync post-hidratación + gate `themeReady` en el apply), y mantener en la app el `Script beforeInteractive` del `<head>` + `suppressHydrationWarning` en `<html>`.
