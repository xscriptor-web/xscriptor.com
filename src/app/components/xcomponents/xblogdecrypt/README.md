# XBlogDecrypt

A client component that renders blog article HTML with a **text decryption animation** applied to all non-LaTeX text nodes. KaTeX math is left untouched.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `contentHtml` | `string` | required | HTML output of the markdown→KaTeX pipeline |
| `title` | `string` | — | Article title (rendered as `<h1>` with decrypt) |
| `image` | `string` | — | Featured image URL |
| `author` | `string` | — | Author name |
| `date` | `string` | — | ISO date string |
| `categories` | `string[]` | — | Category pills |
| `keywords` | `string[]` | — | Keyword pills |
| `readingTime` | `string` | — | Reading-time label (already formatted, e.g. `"4 min de lectura"`) |
| `speed` | `number` | `50` | Milliseconds per character revealed |
| `revealColor` | `string` | `"var(--accent, #e3342f)"` | CSS color for decrypted characters |
| `scrambleColor` | `string` | `"#b8a8ff"` | CSS color for still-scrambling characters |
| `startDelay` | `number` | `450` | Milliseconds to wait before starting the reveal, so it plays **after** the route-transition overlay clears |

## Rendering order

1. Title (`<h1>` with decrypt)
2. Author / date / reading time
3. Categories + keywords pills
4. Featured image
5. Article body (all non-math text decrypts on scroll)

## How it works

### Why the `startDelay`
The site wraps every route in a full-viewport black **page-transition overlay** (`transitionProvider.tsx`) that animates from `100vh → 0` over ~0.4s on each navigation. If the decrypt started on mount it would run *behind* that overlay and finish before it cleared, so on client-side navigation (and on mobile) the effect looked like it "didn't run" — only a hard reload, whose extra hydration latency pushed the animation past the overlay, made it visible.

To fix this the component **wraps and scrambles the text immediately** (hidden under the overlay) but **arms the reveal only after `startDelay` ms**, so the decrypt always plays once the overlay is gone — first try, no reload, on every device.

### Why the body lives in a memoized subcomponent (`XBlogBody`)
The body decrypt mutates the DOM by hand (it replaces text nodes with wrapper spans). React **owns** the subtree rendered by `dangerouslySetInnerHTML`: whenever the parent re-renders — e.g. every tick of the title reveal calling `setTitleText` — React re-applies the `__html` and **wipes out the injected wrappers**, so the body looked scrambled-then-frozen (or showed no effect at all on `<p>` text).

The fix is to render the body in a `React.memo` child (`XBlogBody`) whose props (`contentHtml`, colours, `speed`, `startDelay`) are stable. Because memo bails out of re-rendering, React never reconciles that subtree again after mount, and the hand-injected spans survive. Title animation stays in the parent (React state), which only re-renders itself.

### Body animation
`XBlogBody` renders the article via `dangerouslySetInnerHTML`. A `useEffect` walks the DOM with a `TreeWalker` (`NodeFilter.SHOW_TEXT`), skipping any text node whose ancestor has class `katex`, `katex-display`, or `xblog-text`. Each accepted text node is replaced with a wrapper span containing:
- a `.sr-only` span (always readable by screen readers)
- an `[aria-hidden="true"]` span that holds the animated text, set to a fully-scrambled state up front

A **single** `IntersectionObserver` is shared across all wrappers. When armed (after `startDelay`), any wrapper already in the viewport starts revealing right away (checked with `getBoundingClientRect`, so it does not depend on the observer's flaky initial callback on mobile); the rest are observed and reveal on scroll. During animation revealed chars use `revealColor` and scrambled chars use `scrambleColor`; once fully revealed the span falls back to plain `textContent`.

The effect is **idempotent** (it reuses existing `.xblog-text` wrappers instead of re-wrapping) and cleans up its observer, timers, and intervals on unmount, so it is safe under React StrictMode double-invocation and repeated client-side navigation.

### Title animation
The title is managed through React state (`useState`). It scrambles on mount and, like the body, reveals after `startDelay` once in view (or on scroll), applying the same two-colour scheme via `dangerouslySetInnerHTML`.

## Stripped metadata

The `articles.ts` pipeline (`stripDuplicateLeadMeta`) removes the first `<h1>` (duplicate of the page-level title) and the `**Publicado por …**` author block from the markdown before rendering, so they don't appear inside the article body.

## Line-break handling

Markdown single newlines inside block elements (`<p>`, `<h1-6>`, `<blockquote>`, `<li>`, `<div>`) are converted to `<br>` after the unified pipeline, because `remark-rehype` does not produce `<br>` for soft breaks by default.
