# Obscura Forschungsindex

Dieses Verzeichnis enthält Forschungsergebnisse zu Browser-Fingerprinting-Techniken und Gegenmaßnahmen, verfasst auf Deutsch.

## Vektorkatalog

Der vollständige Fingerprint-Vektorkatalog befindet sich in [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/) – die definitive Referenz mit allen bekannten Vektoren.

## Themen

| Datei | Thema | Status |
|------|-------|--------|
| [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/) | **Vollständiger Katalog aller Fingerprint-Vektoren** | Abgeschlossen |
| [canvas-webgl-fingerprinting.md](../canvas-webgl-fingerprinting/) | Canvas-, WebGL- und WebGPU-Fingerprinting | Abgeschlossen |
| [audio-fingerprinting.md](../audio-fingerprinting/) | AudioContext-Fingerprinting | Abgeschlossen |
| [tls-fingerprinting.md](../tls-fingerprinting/) | TLS/HTTPS-Fingerprint (JA3, JA4, HTTP/2) | Abgeschlossen |
| [network-fingerprinting.md](../network-fingerprinting/) | TCP/IP-, QUIC- und zeitbasierte Fingerprints | Abgeschlossen |
| [http-header-spoofing.md](../http-header-spoofing/) | HTTP-Header-Signale und Spoofing | Abgeschlossen |
| [js-api-fingerprinting.md](../js-api-fingerprinting/) | Browser-JS-API-Fingerprint-Vektoren | Abgeschlossen |
| [web-fingerprinting.md](../web-fingerprinting/) | Web-Features, Schriften, Verhaltens-Fingerprints | Abgeschlossen |
| [dns-tracking.md](../dns-tracking/) | DNS-Tracking und -Blockierung | Abgeschlossen |
| [mitm-approaches.md](../mitm-approaches/) | MITM-Proxy-Ansätze und Abwägungen | Abgeschlossen |
| [existing-solutions.md](../existing-solutions/) | Analyse bestehender Anti-Fingerprinting-Tools | Abgeschlossen |
| [conclusions.md](../conclusions/) | Technische Gesamtfazits | Abgeschlossen |

## Unkontrollierbare Vektoren (Jenseits des Proxy-Bereichs)

Diese Vektoren können auf Netzwerk-/Proxy-Ebene nicht vollständig gefälscht werden. Ein dediziertes Forschungspapier und themenspezifische Analysen sind im Ordner [uncontrollable/](../uncontrollable/) verfügbar.

| Datei | Thema | Status |
|------|-------|--------|
| [uncontrollable/index.md](../uncontrollable/) | **Hauptpapier**: umfassende Analyse aller unkontrollierbaren Vektoren | Abgeschlossen |
| [uncontrollable/gpu-rendering.md](../uncontrollable/gpu-rendering/) | GPU/Canvas/WebGL/WebGPU-Rendering – nicht proxy-spoofbar | Abgeschlossen |
| [uncontrollable/audio-hardware.md](../uncontrollable/audio-hardware/) | Audio-Hardware-Fingerprint – nicht proxy-spoofbar | Abgeschlossen |
| [uncontrollable/cpu-platform.md](../uncontrollable/cpu-platform/) | CPU/FPU/Wasm-Feature-Erkennung – nicht proxy-spoofbar | Abgeschlossen |
| [uncontrollable/browser-features-quirks.md](../uncontrollable/browser-features-quirks/) | Browser-Engine-Features und Eigenarten – inhärent, nicht änderbar | Abgeschlossen |
| [uncontrollable/behavioral-biometrics.md](../uncontrollable/behavioral-biometrics/) | Maus/Tastatur/Scroll/Berührung – Nutzerverhalten, nicht kontrollierbar | Abgeschlossen |
| [uncontrollable/residual-network.md](../uncontrollable/residual-network/) | TCP/IP, RTT, Clock Skew, HTTP/2 – vom Container geerbt | Abgeschlossen |
| [uncontrollable/proxy-detection.md](../uncontrollable/proxy-detection/) | Schichtübergreifende Inkonsistenzerkennung – Meta-Erkennung | Abgeschlossen |

## Referenzen

- [FingerprintJS](https://github.com/fingerprintjs/fingerprintjs) – Open-Source-Fingerprinting-Bibliothek (27,7k Sterne, 44 Entropiequellen)
- [Cover Your Tracks (EFF)](https://coveryourtracks.eff.org/) – Browser-Fingerprint-Test und Forschungsprojekt
- [BrowserLeaks](https://browserleaks.com/) – 15+ Fingerprint-Testwerkzeuge
- [Tor Browser Design](https://2019.www.torproject.org/projects/torbrowser/design/) – Anti-Fingerprinting-Architektur-Referenz
- [FingerprintJS v4 Entropiequellen-Papier](https://fingerprintjs.com/blog/browser-fingerprinting-techniques/) – Techniken-Überblick
- [How Unique Is Your Browser? (EFF/PETS 2010)](https://coveryourtracks.eff.org/browser-uniqueness.pdf) – Grundlagenstudie zur Browser-Einzigartigkeit
