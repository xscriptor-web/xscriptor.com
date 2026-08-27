---
title: "Kyber (ML-KEM) Research Index"
description: "Index of the complete research on Kyber (ML-KEM), the post-quantum standard FIPS 203"
keywords: ["cryptography", "post-quantum", "Kyber", "ML-KEM", "NIST", "research", "Xscriptor"]
author: "Xscriptor — Óscar Preciado"
date: "2026-07-15"
categories: ["Technology", "Cryptography", "Research"]
image: "/images/blog/distancia-del-secreto-1.webp"
---

# Kyber (ML-KEM) Research Index

This directory contains research on the post-quantum key encapsulation mechanism (KEM) Kyber, now standardized as **ML-KEM (FIPS 203)** by NIST.

## Topics

| File | Topic | Status |
|------|-------|--------|
| [fundamentos-lwe](../fundamentos-lwe) | **LWE and Lattice Fundamentals** — the mathematical basis of Kyber | Complete |
| [estructura-kem](../estructura-kem) | **KEM Structure** — generation, encapsulation, decapsulation | Complete |
| [parametros-seguridad](../parametros-seguridad) | **Parameters and Security Levels** — ML-KEM-512/768/1024 | Complete |
| [implementacion](../implementacion) | **Implementation** — algorithmic details, Compress/Decompress, FO transform | Complete |
| [implementacion-dart](../implementacion-dart) | **Dart Implementation** — code extracted from xkyber_crypto, contrast with FIPS 203 | Complete |
| [constante-tiempo-dart](../constante-tiempo-dart) | **Constant Time in Dart** — VM limitations, identified critical points | Complete |
| [ataques](../ataques) | **Known Attacks** — classical and quantum cryptanalysis against LWE/Kyber | Complete |
| [estandarizacion](../estandarizacion) | **Standardization** — NIST process, competition, adoption | Complete |
| [conclusiones](../conclusiones) | **Conclusions** — integrated analysis, implications, open questions | Complete |

## Knowledge Structure

The research follows the logical flow:

1. **Fundamentals** (LWE, lattices, decision vs search problem)
2. **Mechanism** (how Kyber works step by step)
3. **Security** (parameters, NIST levels, equivalent strength)
4. **Implementation** (Compress, FO transform, optimizations)
5. **Attacks** (classical, quantum, side-channel, hybrid)
6. **Context** (NIST process, competitors, real-world adoption)
7. **Dart Implementation** (extractions from xkyber_crypto, contrast with C reference)
8. **Security in Dart** (constant time, VM limitations, critical points)

## Related Documents

- [Obscura — Conclusions](../../../obscura/research/conclusions) — parallelism: Kyber and fingerprinting share the same defender-attacker asymmetry
- [Chat Control — Homomorphic Cryptography](../../../chat-control/criptografia-homorfica) — other post-quantum techniques and their relation to surveillance
- [xKyber Crypto](https://github.com/xscriptor-legacy/xkyber_crypto) — Personal implementation of Kyber in Dart/Flutter during the algorithm learning phase, archived after concluding that secure management of post-quantum cryptography in the Dart ecosystem is unfeasible without constant-time guarantees at the VM level

## References

- [FIPS 203 (ML-KEM) — NIST, August 2024](https://csrc.nist.gov/pubs/fips/203/final)
- [CRYSTALS-Kyber — Official team page](https://crystals-kyber.github.io/)
- [NIST Post-Quantum Cryptography Standardization](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Bos et al. — CRYSTALS-Kyber: A CCA-Secure Module-Lattice-Based KEM (EuroS&P 2018)](https://eprint.iacr.org/2017/634)
- [Schwabe et al. — Reference and optimized implementations](https://github.com/pq-crystals/kyber)
