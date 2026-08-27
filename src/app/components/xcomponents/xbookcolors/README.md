# XBookColors / XHomeColors — Problemas resueltos

## 1. Blur no se quitaba al hacer clic

**Síntoma:** palabras `blur1`/`blur2` no se revelaban al clicar `underline`/`button`.

**Causa:** `filter` y `opacity` definidos en clases del CSS module. React actualizaba `className` pero la cascada CSS no aplicaba correctamente el cambio.

**Solución:** mover `filter`/`opacity` a **inline styles**:
```tsx
const blurHidden = isBlur && (type === "blur1" ? !active1 : !active2);
style={{ ...(blurHidden ? { filter: "blur(10px)", opacity: 0.3 } : {}) }}
```
La transición suave se mantiene con `transition: filter 0.7s, opacity 0.7s` en `.wordBase`.

---

## 2. Poemas cortos sin palabras interactivas

**Síntoma:** poemas de 1-3 chunks no tenían ni `underline` ni `blur`. Clicar no hacía nada.

**Causa:** el fallback `requiredTypes` sobreescribía tipos en bucle. En 1 chunk, el último tipo (`blur2`) ganaba, dejando la palabra atrapada en blur sin botón.

**Solución:** asignación explícita para poemas de ≤3 chunks:
| chunks | distribución |
|--------|-------------|
| 1 | `underline` |
| 2 | `underline` + `blur1` |
| 3 | `underline` + `blur1` + `button` |
| 4+ | fallback normal con `requiredTypes` |

---

## 3. Duplicación de texto

**Síntoma:** palabras aparecían repetidas (`PrimaveraPrimavera`).

**Causa:** `XDecryptedText` renderiza un `<span class="sr-only">` (screen reader) y otro visible. Si `sr-only` no está definido o falla la cascada, ambos se ven.

**Solución:** verificar que `sr-only` está definido en `globals.css`. Es correcto: `position: absolute; width: 1px; clip: rect(0,0,0,0)`.

---

## 4. Títulos en números romanos

**Síntoma:** `I`, `II`, `III` no se renderizaban como página de sección.

**Causa:** `DEFAULT_SECTION_NAMES` solo tenía títulos literales (LUCIÉRNAGAS, etc.). Los números romanos del `XCompleteBook` original estaban ausentes.

**Solución:** añadir `"I", "II", "III", "IV", "V"` a `DEFAULT_SECTION_NAMES` en todos los locales.

---

## 5. Decrypt secuencial

**Síntoma:** el texto aparecía de golpe, sin animación carácter por carácter.

**Solución:** `XDecryptedText` implementa el **same-stream reveal**: un `setInterval` va añadiendo caracteres reales de izquierda a derecha mientras los ocultos se muestran con caracteres aleatorios. Al terminar todos los caracteres, `clearInterval` detiene la animación. El intervalo se captura en variable local (`let interval`) para evitar side-effects dentro de state updaters.

---

## 6. Detección de tema

**Síntoma:** el componente no respondía al toggle claro/oscuro.

**Causa:** `useDetectTheme` usaba `prefers-color-scheme` como fallback. El navbar pone `data-theme="dark"` en oscuro y **elimina el atributo** en claro. El fallback del sistema podía sobreescribir la elección del usuario.

**Solución:** si `data-theme !== "dark"` → `"light"`. Sin fallback de sistema. `MutationObserver` en `documentElement` para cambios.

---

## 7. Ciclo de colores por palabra

`WORD_COLORS` alterna claves (`"c1"`, `null`, `null`, …) con `COLOR_INTERVAL=2`. Cada palabra resuelve `wordHex[key]` y aplica `color` + `--c-word` inline. Las palabras sin clave (`null`) heredan el color del tema global (blanco en oscuro, negro en claro).

---
*Última actualización: Junio 2026*
