# Indice della Ricerca Obscura

Questa directory contiene ricerche sulle tecniche di fingerprinting del browser e le relative contromisure, scritte in italiano.

## Catalogo dei Vettori

Il catalogo completo dei vettori di fingerprint è in [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/): il riferimento definitivo che elenca tutti i vettori noti.

## Argomenti

| File | Argomento | Stato |
|------|-----------|-------|
| [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/) | **Catalogo completo di tutti i vettori di fingerprint** | Completo |
| [canvas-webgl-fingerprinting.md](../canvas-webgl-fingerprinting/) | Fingerprinting Canvas, WebGL e WebGPU | Completo |
| [audio-fingerprinting.md](../audio-fingerprinting/) | Fingerprinting AudioContext | Completo |
| [tls-fingerprinting.md](../tls-fingerprinting/) | Fingerprint TLS/HTTPS (JA3, JA4, HTTP/2) | Completo |
| [network-fingerprinting.md](../network-fingerprinting/) | Fingerprint TCP/IP, QUIC, basati su temporizzazione | Completo |
| [http-header-spoofing.md](../http-header-spoofing/) | Segnali HTTP header e spoofing | Completo |
| [js-api-fingerprinting.md](../js-api-fingerprinting/) | Vettori di fingerprint delle API JS del browser | Completo |
| [web-fingerprinting.md](../web-fingerprinting/) | Funzionalità web, font, fingerprint comportamentali | Completo |
| [dns-tracking.md](../dns-tracking/) | Tracciamento e blocco a livello DNS | Completo |
| [mitm-approaches.md](../mitm-approaches/) | Approcci proxy MITM e compromessi | Completo |
| [existing-solutions.md](../existing-solutions/) | Analisi degli strumenti anti-fingerprinting esistenti | Completo |
| [conclusions.md](../conclusions/) | Conclusioni tecniche cumulative | Completo |

## Vettori Incontrollabili (Oltre lo Scopo del Proxy)

Questi vettori non possono essere completamente falsificati a livello di rete/proxy. Un documento di ricerca dedicato e analisi per argomento sono disponibili nella cartella [uncontrollable/](../uncontrollable/).

| File | Argomento | Stato |
|------|-----------|-------|
| [uncontrollable/index.md](../uncontrollable/) | **Documento principale**: analisi completa di tutti i vettori incontrollabili | Completo |
| [uncontrollable/gpu-rendering.md](../uncontrollable/gpu-rendering/) | Rendering GPU/Canvas/WebGL/WebGPU: non falsificabile dal proxy | Completo |
| [uncontrollable/audio-hardware.md](../uncontrollable/audio-hardware/) | Fingerprint hardware audio: non falsificabile dal proxy | Completo |
| [uncontrollable/cpu-platform.md](../uncontrollable/cpu-platform/) | Rilevamento funzionalità CPU/FPU/Wasm: non falsificabile dal proxy | Completo |
| [uncontrollable/browser-features-quirks.md](../uncontrollable/browser-features-quirks/) | Funzionalità e stranezze del motore del browser: inerente, non modificabile | Completo |
| [uncontrollable/behavioral-biometrics.md](../uncontrollable/behavioral-biometrics/) | Mouse/tastiera/scroll/touch: comportamento utente, non controllabile | Completo |
| [uncontrollable/residual-network.md](../uncontrollable/residual-network/) | TCP/IP, RTT, clock skew, HTTP/2: ereditati dal container | Completo |
| [uncontrollable/proxy-detection.md](../uncontrollable/proxy-detection/) | Rilevamento incoerenze tra livelli: meta-rilevamento | Completo |

## Riferimenti

- [FingerprintJS](https://github.com/fingerprintjs/fingerprintjs): Libreria di fingerprinting open-source (27.7k stelle, 44 fonti di entropia)
- [Cover Your Tracks (EFF)](https://coveryourtracks.eff.org/): Test di fingerprint del browser e progetto di ricerca
- [BrowserLeaks](https://browserleaks.com/): 15+ strumenti di test per fingerprinting
- [Tor Browser design](https://2019.www.torproject.org/projects/torbrowser/design/): Riferimento architetturale anti-fingerprinting
- [FingerprintJS v4 entropy sources paper](https://fingerprintjs.com/blog/browser-fingerprinting-techniques/): Panoramica delle tecniche
- [How Unique Is Your Browser? (EFF/PETS 2010)](https://coveryourtracks.eff.org/browser-uniqueness.pdf): Studio fondamentale sull'unicità del browser
