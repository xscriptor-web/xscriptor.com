---
title: "Indice di Ricerca di Kyber (ML-KEM)"
description: "Indice della ricerca completa su Kyber (ML-KEM), lo standard post-quantistico FIPS 203"
keywords: ["crittografia", "post-quantistica", "Kyber", "ML-KEM", "NIST", "ricerca", "Xscriptor"]
author: "Xscriptor — Óscar Preciado"
date: "2026-07-15"
categories: ["Tecnologia", "Crittografia", "Ricerca"]
image: "/images/blog/distancia-del-secreto-1.webp"
---

# Indice di Ricerca di Kyber (ML-KEM)

Questa directory contiene la ricerca sul meccanismo di incapsulamento di chiavi (KEM) post-quantistico Kyber, ora standardizzato come **ML-KEM (FIPS 203)** da NIST.

## Argomenti

| File | Argomento | Stato |
|------|-----------|-------|
| [fondamenti-lwe](../fundamentos-lwe) | **Fondamenti di LWE e reticoli** — la base matematica di Kyber | Completo |
| [struttura-kem](../estructura-kem) | **Struttura del KEM** — generazione, incapsulamento, disincapsulamento | Completo |
| [parametri-sicurezza](../parametros-seguridad) | **Parametri e livelli di sicurezza** — ML-KEM-512/768/1024 | Completo |
| [implementazione](../implementacion) | **Implementazione** — dettagli algoritmici, Compress/Decompress, FO transform | Completo |
| [implementazione-dart](../implementacion-dart) | **Implementazione in Dart** — codice estratto da xkyber_crypto, confronto con FIPS 203 | Completo |
| [tempo-costante-dart](../constante-tiempo-dart) | **Tempo costante in Dart** — limitazioni della VM, punti critici identificati | Completo |
| [attacchi](../ataques) | **Attacchi conosciuti** — crittoanalisi classica e quantistica contro LWE/Kyber | Completo |
| [standardizzazione](../estandarizacion) | **Standardizzazione** — processo NIST, competizione, adozione | Completo |
| [conclusioni](../conclusiones) | **Conclusioni** — analisi integrata, implicazioni, ciò che rimane aperto | Completo |

## Struttura della Conoscenza

La ricerca segue il flusso logico:

1. **Fondamenti** (LWE, reticoli, problema della decisione vs ricerca)
2. **Meccanismo** (come funziona Kyber passo dopo passo)
3. **Sicurezza** (parametri, livelli NIST, robustezza equivalente)
4. **Implementazione** (Compress, FO transform, ottimizzazioni)
5. **Attacchi** (classici, quantistici, side-channel, ibridi)
6. **Contesto** (processo NIST, competitori, adozione reale)
7. **Implementazione Dart** (estratti da xkyber_crypto, confronto con riferimento C)
8. **Sicurezza in Dart** (tempo costante, limitazioni della VM, punti critici)

## Documenti Correlati

- [Obscura — Conclusioni](../../../obscura/research/conclusions) — parallelismo: Kyber e il fingerprinting condividono la stessa asimmetria difensore-attaccante
- [Chat Control — Crittografia Omomorfica](../../../chat-control/criptografia-homorfica) — altre tecniche post-quantistiche e la loro relazione con la sorveglianza
- [xKyber Crypto](https://github.com/xscriptor-legacy/xkyber_crypto) — Implementazione personale di Kyber in Dart/Flutter durante la fase di apprendimento dell'algoritmo, archiviata dopo aver concluso che la gestione sicura della crittografia post-quantistica nell'ecosistema Dart è impraticabile senza garanzie di tempo costante a livello di VM

## Riferimenti

- [FIPS 203 (ML-KEM) — NIST, agosto 2024](https://csrc.nist.gov/pubs/fips/203/final)
- [CRYSTALS-Kyber — Pagina ufficiale del team](https://crystals-kyber.github.io/)
- [NIST Post-Quantum Cryptography Standardization](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Bos et al. — CRYSTALS-Kyber: A CCA-Secure Module-Lattice-Based KEM (EuroS&P 2018)](https://eprint.iacr.org/2017/634)
- [Schwabe et al. — Implementazioni di riferimento e ottimizzate](https://github.com/pq-crystals/kyber)
