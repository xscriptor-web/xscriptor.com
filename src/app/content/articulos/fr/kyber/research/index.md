---
title: "Index de Recherche de Kyber (ML-KEM)"
description: "Index de la recherche complète sur Kyber (ML-KEM), le standard post-quantique FIPS 203"
keywords: ["cryptographie", "post-quantique", "Kyber", "ML-KEM", "NIST", "recherche", "Xscriptor"]
author: "Xscriptor — Óscar Preciado"
date: "2026-07-15"
categories: ["Technologie", "Cryptographie", "Recherche"]
image: "/images/blog/distancia-del-secreto-1.webp"
---

# Index de Recherche de Kyber (ML-KEM)

Ce dossier contient la recherche sur le mécanisme d'encapsulation de clés (KEM) post-quantique Kyber, désormais standardisé sous le nom **ML-KEM (FIPS 203)** par le NIST.

## Thèmes

| Fichier | Thème | Statut |
|---------|-------|--------|
| [fondements-lwe](../fundamentos-lwe) | **Fondements de LWE et réseaux** — la base mathématique de Kyber | Complet |
| [structure-kem](../estructura-kem) | **Structure du KEM** — génération, encapsulation, désencapsulation | Complet |
| [paramètres-sécurité](../parametros-seguridad) | **Paramètres et niveaux de sécurité** — ML-KEM-512/768/1024 | Complet |
| [implémentation](../implementacion) | **Implémentation** — détails algorithmiques, Compress/Decompress, FO transform | Complet |
| [implémentation-dart](../implementacion-dart) | **Implémentation en Dart** — code extrait de xkyber_crypto, contraste avec FIPS 203 | Complet |
| [temps-constant-dart](../constante-tiempo-dart) | **Temps constant en Dart** — limitations de la VM, points critiques identifiés | Complet |
| [attaques](../ataques) | **Attaques connues** — cryptanalyse classique et quantique contre LWE/Kyber | Complet |
| [standardisation](../estandarizacion) | **Standardisation** — processus NIST, compétition, adoption | Complet |
| [conclusions](../conclusiones) | **Conclusions** — analyse intégrée, implications, ce qui reste ouvert | Complet |

## Structure des Connaissances

La recherche suit le flux logique :

1. **Fondements** (LWE, réseaux, problème de la décision vs recherche)
2. **Mécanisme** (comment fonctionne Kyber pas à pas)
3. **Sécurité** (paramètres, niveaux NIST, robustesse équivalente)
4. **Implémentation** (Compress, FO transform, optimisations)
5. **Attaques** (classiques, quantiques, canaux auxiliaires, hybrides)
6. **Contexte** (processus NIST, compétiteurs, adoption réelle)
7. **Implémentation Dart** (extractions de xkyber_crypto, contraste avec référence C)
8. **Sécurité en Dart** (temps constant, limitations de VM, points critiques)

## Documents Connexes

- [Obscura — Conclusions](../../../obscura/research/conclusions) — parallélisme : Kyber et le fingerprinting partagent la même asymétrie défenseur-attaquant
- [Chat Control — Cryptographie Homomorphe](../../../chat-control/criptografia-homorfica) — autres techniques post-quantiques et leur relation avec la surveillance
- [xKyber Crypto](https://github.com/xscriptor-legacy/xkyber_crypto) — Implémentation personnelle de Kyber en Dart/Flutter pendant la phase d'apprentissage de l'algorithme, archivée après avoir conclu que la gestion sécurisée de la cryptographie post-quantique dans l'écosystème Dart est irréalisable sans garanties de temps constant au niveau de la VM

## Références

- [FIPS 203 (ML-KEM) — NIST, août 2024](https://csrc.nist.gov/pubs/fips/203/final)
- [CRYSTALS-Kyber — Page officielle de l'équipe](https://crystals-kyber.github.io/)
- [NIST Post-Quantum Cryptography Standardization](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Bos et al. — CRYSTALS-Kyber: A CCA-Secure Module-Lattice-Based KEM (EuroS&P 2018)](https://eprint.iacr.org/2017/634)
- [Schwabe et al. — Implémentations de référence et optimisées](https://github.com/pq-crystals/kyber)
