# Estructura del proyecto

Este documento describe la organización del código de **xscriptor.com**. La aplicación es un sitio estático construido con Next.js (App Router) y exportado con `output: "export"`.

## Árbol principal

```text
xscriptor.com/
├── src/
│   ├── app/                          # Código de la aplicación (App Router)
│   │   ├── layout.tsx                # Layout raíz: tema, i18n, transiciones, footer
│   │   ├── page.tsx                  # Redirección / wrapper del inicio
│   │   ├── globals.css               # Estilos globales y temas claro/oscuro
│   │   ├── i18n-provider.tsx         # Contexto de traducciones
│   │   ├── not-found.tsx             # Página 404
│   │   ├── [locale]/                 # Rutas localizadas (es, en, de, it, fr)
│   │   │   ├── layout.tsx            # Layout por idioma (provee mensajes)
│   │   │   ├── page.tsx              # Inicio
│   │   │   ├── blog/                 # Listado y detalle de artículos
│   │   │   ├── contacto/             # Página de contacto + clave pública
│   │   │   ├── info/                 # Página de información
│   │   │   ├── links/                # Enlaces del autor
│   │   │   ├── obras/                # Libros (una ruta por obra)
│   │   │   └── terminos-y-condiciones/
│   │   ├── content/                  # Contenido de los libros (MDX por idioma)
│   │   │   ├── asintota/
│   │   │   ├── boulevard/
│   │   │   ├── cielos-de-alquitran/
│   │   │   ├── colaterales/
│   │   │   ├── la-danza-de-las-amapolas/
│   │   │   ├── primavera-en-el-desierto/
│   │   │   └── articulos/            # Artículos del blog (por idioma)
│   │   ├── components/               # Componentes de la aplicación
│   │   │   ├── AsciiLoadingAnimation.tsx   # Intro ASCII (sustituye al Lottie)
│   │   │   ├── ascii-frames.json     # Frames ASCII precalculados del intro
│   │   │   ├── clientcomponenthome.tsx     # Sección principal del inicio
│   │   │   ├── LenisProvider.tsx     # Scroll suave (lenis)
│   │   │   ├── transitionProvider.tsx      # Transiciones + navbar + selector de idioma
│   │   │   ├── Xtexts/               # Texto con cifrado/descifrado
│   │   │   ├── blog/                 # Cliente del listado de artículos
│   │   │   ├── icons/                # Iconos del navbar
│   │   │   ├── layout/               # Footer, separadores condicionales
│   │   │   ├── publickey/            # Tarjeta de clave pública PGP
│   │   │   ├── socialgrid/           # Enlaces sociales
│   │   │   ├── xbackgrounds/         # Fondo de partículas
│   │   │   └── xcomponents/          # Copia local de @xscriptor/xcomponents
│   │   └── lib/                      # Utilidades (artículos, i18n)
│   ├── lib/                          # Utilidades compartidas
├── messages/                         # Archivos de traducción JSON por idioma
├── public/                           # Assets públicos (imágenes, fuentes, firma)
├── docs/                             # Documentación del proyecto
│   ├── STRUCTURE.md                  # Este documento
│   └── xcomponents-fixes.md          # Parches aplicados sobre xcomponents
├── next.config.ts                    # Configuración de Next.js (export estático)
├── next-sitemap.config.js            # Configuración del sitemap
├── postcss.config.mjs
├── eslint.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

## Rutas y localización

La aplicación es multilingüe. Existe una versión por idioma de cada página bajo `[locale]`:

- `/[locale]/` — inicio
- `/[locale]/blog` — listado de artículos
- `/[locale]/blog/[...slug]` — detalle de un artículo (descifrado progresivo)
- `/[locale]/contacto` — contacto y clave pública PGP
- `/[locale]/info` — información
- `/[locale]/links` — enlaces
- `/[locale]/obras/...` — una ruta por obra publicada
- `/[locale]/terminos-y-condiciones`

Los mensajes de interfaz viven en `messages/` (`es.json`, `en.json`, `de.json`, `it.json`, `fr.json`) y se inyectan mediante `I18nProvider`.

## Contenido

- **Libros**: archivos `MDX` por idioma en `src/app/content/<obra>/<locale>.mdx`. Cada ruta de `obras` lee su propio archivo (con fallback a español).
- **Artículos del blog**: markdown en `src/app/content/articulos/<locale>/...`, procesados con `remark`/`rehype` (GFM, matemáticas KaTeX, resaltado de sintaxis).

## Temas claro y oscuro

El tema se controla con el atributo `data-theme` sobre `<html>` y se persiste en `localStorage` bajo la clave `theme`:

- Un `<script>` en el `head` (ver `src/app/layout.tsx`) aplica el tema antes del renderizado para evitar el parpadeo.
- El navbar (`XGlassNavbar`) sincroniza el estado y persiste el cambio.

Detalles y parches aplicados: ver `docs/xcomponents-fixes.md`.

## Componentes locales `xcomponents`

`src/app/components/xcomponents/` es una copia local del paquete `@xscriptor/xcomponents` (npm). Los cambios que se hacen aquí se documentan en `docs/xcomponents-fixes.md` para poder re-aplicarlos cuando se actualice el paquete.

## Despliegue

El sitio se genera como export estático (`output: "export"`) y el sitemap se produce en el paso `postbuild` con `next-sitemap`. El resultado final queda en `out/`.
