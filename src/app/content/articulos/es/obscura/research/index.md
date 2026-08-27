# Índice de Investigación de Obscura

Este directorio contiene investigación sobre técnicas de fingerprinting de navegadores y contramedidas.

## Catálogo de Vectores

El catálogo completo de vectores de fingerprinting está en [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/), la referencia definitiva que enumera todos los vectores conocidos.

## Temas

| Archivo | Tema | Estado |
|------|-------|--------|
| [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/) | **Catálogo completo de todos los vectores de fingerprint** | Completo |
| [canvas-webgl-fingerprinting.md](../canvas-webgl-fingerprinting/) | Fingerprinting de Canvas, WebGL y WebGPU | Completo |
| [audio-fingerprinting.md](../audio-fingerprinting/) | Fingerprinting de AudioContext | Completo |
| [tls-fingerprinting.md](../tls-fingerprinting/) | Fingerprint TLS/HTTPS (JA3, JA4, HTTP/2) | Completo |
| [network-fingerprinting.md](../network-fingerprinting/) | Fingerprints TCP/IP, QUIC, basados en tiempo | Completo |
| [http-header-spoofing.md](../http-header-spoofing/) | Señales HTTP header y spoofing | Completo |
| [js-api-fingerprinting.md](../js-api-fingerprinting/) | Vectores de fingerprint de APIs JS del navegador | Completo |
| [web-fingerprinting.md](../web-fingerprinting/) | Funcionalidades web, fuentes, fingerprints de comportamiento | Completo |
| [dns-tracking.md](../dns-tracking/) | Rastreo y bloqueo a nivel DNS | Completo |
| [mitm-approaches.md](../mitm-approaches/) | Enfoques de proxy MITM y compensaciones | Completo |
| [existing-solutions.md](../existing-solutions/) | Análisis de herramientas anti-fingerprinting existentes | Completo |
| [conclusions.md](../conclusions/) | Conclusiones técnicas acumulativas | Completo |

## Vectores Incontrolables (Más Allá del Alcance del Proxy)

Estos vectores no pueden ser completamente falsificados a nivel de red/proxy. Un documento de investigación dedicado y análisis por tema están disponibles en la carpeta [uncontrollable/](../uncontrollable/).

| Archivo | Tema | Estado |
|------|-------|--------|
| [uncontrollable/index.md](../uncontrollable/) | **Documento principal**: análisis completo de todos los vectores incontrolables | Completo |
| [uncontrollable/gpu-rendering.md](../uncontrollable/gpu-rendering/) | Renderizado GPU/Canvas/WebGL/WebGPU — no se puede falsificar por proxy | Completo |
| [uncontrollable/audio-hardware.md](../uncontrollable/audio-hardware/) | Fingerprint de hardware de audio — no se puede falsificar por proxy | Completo |
| [uncontrollable/cpu-platform.md](../uncontrollable/cpu-platform/) | Detección de características CPU/FPU/Wasm — no se puede falsificar por proxy | Completo |
| [uncontrollable/browser-features-quirks.md](../uncontrollable/browser-features-quirks/) | Características y rarezas del motor del navegador — inherentes, no se pueden cambiar | Completo |
| [uncontrollable/behavioral-biometrics.md](../uncontrollable/behavioral-biometrics/) | Ratón/teclado/desplazamiento/táctil — comportamiento del usuario, no se puede controlar | Completo |
| [uncontrollable/residual-network.md](../uncontrollable/residual-network/) | TCP/IP, RTT, clock skew, HTTP/2 — heredados del contenedor | Completo |
| [uncontrollable/proxy-detection.md](../uncontrollable/proxy-detection/) | Detección de inconsistencias entre capas — meta-detección | Completo |

## Referencias

- [FingerprintJS](https://github.com/fingerprintjs/fingerprintjs) — Librería de fingerprinting de código abierto (27.7k estrellas, 44 fuentes de entropía)
- [Cover Your Tracks (EFF)](https://coveryourtracks.eff.org/) — Proyecto de prueba e investigación de fingerprint de navegadores
- [BrowserLeaks](https://browserleaks.com/) — 15+ herramientas de prueba de fingerprinting
- [Tor Browser design](https://2019.www.torproject.org/projects/torbrowser/design/) — Referencia de arquitectura anti-fingerprinting
- [FingerprintJS v4 entropy sources paper](https://fingerprintjs.com/blog/browser-fingerprinting-techniques/) — Resumen de técnicas
- [How Unique Is Your Browser? (EFF/PETS 2010)](https://coveryourtracks.eff.org/browser-uniqueness.pdf) — Estudio pionero sobre la unicidad de los navegadores
