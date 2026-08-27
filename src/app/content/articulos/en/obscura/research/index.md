# Obscura Research Index

This directory contains research on browser fingerprinting techniques and countermeasures, written in English.

## Vector Catalog

The complete fingerprint vector catalog is in [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/)  the definitive reference listing all known vectors.

## Topics

| File | Topic | Status |
|------|-------|--------|
| [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/) | **Complete catalog of all fingerprint vectors** | Complete |
| [canvas-webgl-fingerprinting.md](../canvas-webgl-fingerprinting/) | Canvas, WebGL and WebGPU fingerprinting | Complete |
| [audio-fingerprinting.md](../audio-fingerprinting/) | AudioContext fingerprinting | Complete |
| [tls-fingerprinting.md](../tls-fingerprinting/) | TLS/HTTPS fingerprint (JA3, JA4, HTTP/2) | Complete |
| [network-fingerprinting.md](../network-fingerprinting/) | TCP/IP, QUIC, timing-based fingerprints | Complete |
| [http-header-spoofing.md](../http-header-spoofing/) | HTTP header signals and spoofing | Complete |
| [js-api-fingerprinting.md](../js-api-fingerprinting/) | Browser JS API fingerprint vectors | Complete |
| [web-fingerprinting.md](../web-fingerprinting/) | Web features, fonts, behavior fingerprints | Complete |
| [dns-tracking.md](../dns-tracking/) | DNS-level tracking and blocking | Complete |
| [mitm-approaches.md](../mitm-approaches/) | MITM proxy approaches and trade-offs | Complete |
| [existing-solutions.md](../existing-solutions/) | Analysis of existing anti-fingerprinting tools | Complete |
| [conclusions.md](../conclusions/) | Cumulative technical conclusions | Complete |

## Uncontrollable Vectors (Beyond Proxy Scope)

These vectors cannot be fully spoofed at the network/proxy level. A dedicated research paper and per-topic analysis are available in the [uncontrollable/](../uncontrollable/) folder.

| File | Topic | Status |
|------|-------|--------|
| [uncontrollable/index.md](../uncontrollable/) | **Main paper**: comprehensive analysis of all uncontrollable vectors | Complete |
| [uncontrollable/gpu-rendering.md](../uncontrollable/gpu-rendering/) | GPU/Canvas/WebGL/WebGPU rendering  cannot proxy-spoof | Complete |
| [uncontrollable/audio-hardware.md](../uncontrollable/audio-hardware/) | Audio hardware fingerprint  cannot proxy-spoof | Complete |
| [uncontrollable/cpu-platform.md](../uncontrollable/cpu-platform/) | CPU/FPU/Wasm feature detection  cannot proxy-spoof | Complete |
| [uncontrollable/browser-features-quirks.md](../uncontrollable/browser-features-quirks/) | Browser engine features & quirks  inherent, cannot change | Complete |
| [uncontrollable/behavioral-biometrics.md](../uncontrollable/behavioral-biometrics/) | Mouse/keystroke/scroll/touch  user behavior, cannot control | Complete |
| [uncontrollable/residual-network.md](../uncontrollable/residual-network/) | TCP/IP, RTT, clock skew, HTTP/2  inherited from container | Complete |
| [uncontrollable/proxy-detection.md](../uncontrollable/proxy-detection/) | Cross-layer inconsistency detection  meta-detection | Complete |

## Reference

- [FingerprintJS](https://github.com/fingerprintjs/fingerprintjs)  Open-source fingerprinting library (27.7k stars, 44 entropy sources)
- [Cover Your Tracks (EFF)](https://coveryourtracks.eff.org/)  Browser fingerprint test and research project
- [BrowserLeaks](https://browserleaks.com/)  15+ fingerprint testing tools
- [Tor Browser design](https://2019.www.torproject.org/projects/torbrowser/design/)  Anti-fingerprinting architecture reference
- [FingerprintJS v4 entropy sources paper](https://fingerprintjs.com/blog/browser-fingerprinting-techniques/)  Techniques overview
- [How Unique Is Your Browser? (EFF/PETS 2010)](https://coveryourtracks.eff.org/browser-uniqueness.pdf)  Landmark study on browser uniqueness
