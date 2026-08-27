---
title: "Forschungsindex zu Kyber (ML-KEM)"
description: "Index der vollständigen Forschung zu Kyber (ML-KEM), dem Post-Quanten-Standard FIPS 203"
keywords: ["Kryptographie", "Post-Quanten", "Kyber", "ML-KEM", "NIST", "Forschung", "Xscriptor"]
author: "Xscriptor — Óscar Preciado"
date: "2026-07-15"
categories: ["Technologie", "Kryptographie", "Forschung"]
image: "/images/blog/distancia-del-secreto-1.webp"
---

# Forschungsindex zu Kyber (ML-KEM)

Dieses Verzeichnis enthält Forschung zum Post-Quanten-Schlüsseleinkapselungsmechanismus (KEM) Kyber, jetzt standardisiert als **ML-KEM (FIPS 203)** vom NIST.

## Themen

| Datei | Thema | Status |
|-------|-------|--------|
| [grundlagen-lwe](../fundamentos-lwe) | **Grundlagen von LWE und Gittern** — die mathematische Basis von Kyber | Vollständig |
| [struktur-kem](../estructura-kem) | **Struktur des KEM** — Generierung, Einkapselung, Entkapselung | Vollständig |
| [sicherheitsparameter](../parametros-seguridad) | **Parameter und Sicherheitsstufen** — ML-KEM-512/768/1024 | Vollständig |
| [implementierung](../implementacion) | **Implementierung** — algorithmische Details, Compress/Decompress, FO-Transform | Vollständig |
| [implementierung-dart](../implementacion-dart) | **Implementierung in Dart** — Code aus xkyber_crypto extrahiert, Kontrast mit FIPS 203 | Vollständig |
| [konstante-zeit-dart](../constante-tiempo-dart) | **Konstante Zeit in Dart** — Einschränkungen der VM, identifizierte kritische Punkte | Vollständig |
| [angriffe](../ataques) | **Bekannte Angriffe** — klassische und quantenbasierte Kryptoanalyse gegen LWE/Kyber | Vollständig |
| [standardisierung](../estandarizacion) | **Standardisierung** — NIST-Prozess, Wettbewerb, Adoption | Vollständig |
| [schlussfolgerungen](../conclusiones) | **Schlussfolgerungen** — integrierte Analyse, Implikationen, was offen bleibt | Vollständig |

## Wissensstruktur

Die Forschung folgt dem logischen Fluss:

1. **Grundlagen** (LWE, Gitter, Entscheidungs- vs. Suchproblem)
2. **Mechanismus** (wie Kyber Schritt für Schritt funktioniert)
3. **Sicherheit** (Parameter, NIST-Stufen, äquivalente Stärke)
4. **Implementierung** (Compress, FO-Transform, Optimierungen)
5. **Angriffe** (klassische, quantenbasierte, Seitenkanal, hybride)
6. **Kontext** (NIST-Prozess, Wettbewerber, tatsächliche Adoption)
7. **Dart-Implementierung** (Auszüge aus xkyber_crypto, Kontrast mit C-Referenz)
8. **Sicherheit in Dart** (Konstante Zeit, VM-Einschränkungen, kritische Punkte)

## Verwandte Dokumente

- [Obscura — Schlussfolgerungen](../../../obscura/research/conclusions) — Parallelität: Kyber und Fingerprinting teilen dieselbe Verteidiger-Angreifer-Asymmetrie
- [Chat Control — Homomorphe Kryptographie](../../../chat-control/criptografia-homorfica) — andere Post-Quanten-Techniken und ihre Beziehung zur Überwachung
- [xKyber Crypto](https://github.com/xscriptor-legacy/xkyber_crypto) — Persönliche Implementierung von Kyber in Dart/Flutter während der Lernphase des Algorithmus, archiviert nach dem Schluss, dass die sichere Verwaltung von Post-Quanten-Kryptographie im Dart-Ökosystem ohne zeitkonstante Garantien auf VM-Ebene nicht durchführbar ist

## Referenzen

- [FIPS 203 (ML-KEM) — NIST, August 2024](https://csrc.nist.gov/pubs/fips/203/final)
- [CRYSTALS-Kyber — Offizielle Seite des Teams](https://crystals-kyber.github.io/)
- [NIST Post-Quantum Cryptography Standardization](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Bos et al. — CRYSTALS-Kyber: A CCA-Secure Module-Lattice-Based KEM (EuroS&P 2018)](https://eprint.iacr.org/2017/634)
- [Schwabe et al. — Referenz- und optimierte Implementierungen](https://github.com/pq-crystals/kyber)
