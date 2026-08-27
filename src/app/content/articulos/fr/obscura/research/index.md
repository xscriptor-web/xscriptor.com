# Index de la Recherche Obscura

Ce répertoire contient des recherches sur les techniques d'empreinte navigateur et les contre-mesures, rédigées en anglais.

## Catalogue de Vecteurs

Le catalogue complet des vecteurs d'empreinte se trouve dans [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/) — la référence définitive listant tous les vecteurs connus.

## Sujets

| Fichier | Sujet | Statut |
|------|-------|--------|
| [fingerprint-vectors-catalog.md](../fingerprint-vectors-catalog/) | **Catalogue complet de tous les vecteurs d'empreinte** | Complété |
| [canvas-webgl-fingerprinting.md](../canvas-webgl-fingerprinting/) | Empreinte Canvas, WebGL et WebGPU | Complété |
| [audio-fingerprinting.md](../audio-fingerprinting/) | Empreinte AudioContext | Complété |
| [tls-fingerprinting.md](../tls-fingerprinting/) | Empreinte TLS/HTTPS (JA3, JA4, HTTP/2) | Complété |
| [network-fingerprinting.md](../network-fingerprinting/) | Empreintes TCP/IP, QUIC, temporelles | Complété |
| [http-header-spoofing.md](../http-header-spoofing/) | Signaux HTTP et usurpation d'en-têtes | Complété |
| [js-api-fingerprinting.md](../js-api-fingerprinting/) | Vecteurs d'empreinte des API JS navigateur | Complété |
| [web-fingerprinting.md](../web-fingerprinting/) | Fonctionnalités Web, polices, empreintes comportementales | Complété |
| [dns-tracking.md](../dns-tracking/) | Suivi et blocage au niveau DNS | Complété |
| [mitm-approaches.md](../mitm-approaches/) | Approches proxy MITM et compromis | Complété |
| [existing-solutions.md](../existing-solutions/) | Analyse des outils anti-empreinte existants | Complété |
| [conclusions.md](../conclusions/) | Conclusions techniques cumulatives | Complété |

## Vecteurs Incontrôlables (Hors Portée du Proxy)

Ces vecteurs ne peuvent pas être entièrement usurpés au niveau réseau/proxy. Un article de recherche dédié et une analyse par sujet sont disponibles dans le dossier [uncontrollable/](../uncontrollable/).

| Fichier | Sujet | Statut |
|------|-------|--------|
| [uncontrollable/index.md](../uncontrollable/) | **Article principal** : analyse complète de tous les vecteurs incontrôlables | Complété |
| [uncontrollable/gpu-rendering.md](../uncontrollable/gpu-rendering/) | Rendu GPU/Canvas/WebGL/WebGPU — ne peut être usurpé par proxy | Complété |
| [uncontrollable/audio-hardware.md](../uncontrollable/audio-hardware/) | Empreinte matérielle audio — ne peut être usurpé par proxy | Complété |
| [uncontrollable/cpu-platform.md](../uncontrollable/cpu-platform/) | Détection CPU/FPU/Wasm — ne peut être usurpé par proxy | Complété |
| [uncontrollable/browser-features-quirks.md](../uncontrollable/browser-features-quirks/) | Fonctionnalités et bizarreries du moteur navigateur — inhérent, ne peut changer | Complété |
| [uncontrollable/behavioral-biometrics.md](../uncontrollable/behavioral-biometrics/) | Souris/clavier/défilement/toucher — comportement utilisateur, ne peut être contrôlé | Complété |
| [uncontrollable/residual-network.md](../uncontrollable/residual-network/) | TCP/IP, RTT, dérive d'horloge, HTTP/2 — hérité du conteneur | Complété |
| [uncontrollable/proxy-detection.md](../uncontrollable/proxy-detection/) | Détection d'incohérences inter-couches — méta-détection | Complété |

## Références

- [FingerprintJS](https://github.com/fingerprintjs/fingerprintjs) — Bibliothèque d'empreinte open-source (27.7k étoiles, 44 sources d'entropie)
- [Cover Your Tracks (EFF)](https://coveryourtracks.eff.org/) — Test d'empreinte navigateur et projet de recherche
- [BrowserLeaks](https://browserleaks.com/) — 15+ outils de test d'empreinte
- [Tor Browser design](https://2019.www.torproject.org/projects/torbrowser/design/) — Référence d'architecture anti-empreinte
- [FingerprintJS v4 entropy sources paper](https://fingerprintjs.com/blog/browser-fingerprinting-techniques/) — Aperçu des techniques
- [How Unique Is Your Browser? (EFF/PETS 2010)](https://coveryourtracks.eff.org/browser-uniqueness.pdf) — Étude landmark sur l'unicité des navigateurs
