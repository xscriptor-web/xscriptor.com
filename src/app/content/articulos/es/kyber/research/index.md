---
title: "Índice de Investigación de Kyber (ML-KEM)"
description: "Índice de la investigación completa sobre Kyber (ML-KEM), el estándar post-cuántico FIPS 203"
keywords: ["criptografía", "post-cuántica", "Kyber", "ML-KEM", "NIST", "investigación", "Xscriptor"]
author: "Xscriptor — Óscar Preciado"
date: "2026-07-15"
categories: ["Tecnología", "Criptografía", "Investigación"]
image: "/images/blog/distancia-del-secreto-1.webp"
---

# Índice de Investigación de Kyber (ML-KEM)

Este directorio contiene investigación sobre el mecanismo de encapsulamiento de claves (KEM) post-cuántico Kyber, ahora estandarizado como **ML-KEM (FIPS 203)** por NIST.

## Temas

| Archivo | Tema | Estado |
|---------|------|--------|
| [fundamentos-lwe](../fundamentos-lwe) | **Fundamentos de LWE y retículos** — la base matemática de Kyber | Completo |
| [estructura-kem](../estructura-kem) | **Estructura del KEM** — generación, encapsulación, desencapsulación | Completo |
| [parametros-seguridad](../parametros-seguridad) | **Parámetros y niveles de seguridad** — ML-KEM-512/768/1024 | Completo |
| [implementacion](../implementacion) | **Implementación** — detalles algorítmicos, Compress/Decompress, FO transform | Completo |
| [implementacion-dart](../implementacion-dart) | **Implementación en Dart** — código extraído de xkyber_crypto, contraste con FIPS 203 | Completo |
| [constante-tiempo-dart](../constante-tiempo-dart) | **Tiempo constante en Dart** — limitaciones de la VM, puntos críticos identificados | Completo |
| [ataques](../ataques) | **Ataques conocidos** — criptoanálisis clásico y cuántico contra LWE/Kyber | Completo |
| [estandarizacion](../estandarizacion) | **Estandarización** — proceso NIST, competencia, adopción | Completo |
| [conclusiones](../conclusiones) | **Conclusiones** — análisis integrado, implicaciones, lo que queda abierto | Completo |

## Estructura del Conocimiento

La investigación sigue el flujo lógico:

1. **Fundamentos** (LWE, retículos, problema de la decisión vs búsqueda)
2. **Mecanismo** (cómo funciona Kyber paso a paso)
3. **Seguridad** (parámetros, niveles NIST, fortaleza equivalente)
4. **Implementación** (Compress, FO transform, optimizaciones)
5. **Ataques** (clásicos, cuánticos, side-channel, híbridos)
6. **Contexto** (proceso NIST, competidores, adopción real)
7. **Implementación Dart** (extracciones de xkyber_crypto, contraste con referencia C)
8. **Seguridad en Dart** (tiempo constante, limitaciones de VM, puntos críticos)

## Documentos Relacionados

- [Obscura — Conclusiones](../../../obscura/research/conclusions) — paralelismo: Kyber y el fingerprinting comparten la misma asimetría defensor-atacante
- [Chat Control — Criptografía Homomórfica](../../../chat-control/criptografia-homorfica) — otras técnicas post-cuánticas y su relación con la vigilancia
- [xKyber Crypto](https://github.com/xscriptor-legacy/xkyber_crypto) — Implementación personal de Kyber en Dart/Flutter durante la fase de aprendizaje del algoritmo, archivada tras concluir que la gestión segura de criptografía post-cuántica en el ecosistema Dart es inviable sin garantías de tiempo constante a nivel de VM

## Referencias

- [FIPS 203 (ML-KEM) — NIST, agosto 2024](https://csrc.nist.gov/pubs/fips/203/final)
- [CRYSTALS-Kyber — Página oficial del equipo](https://crystals-kyber.github.io/)
- [NIST Post-Quantum Cryptography Standardization](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Bos et al. — CRYSTALS-Kyber: A CCA-Secure Module-Lattice-Based KEM (EuroS&P 2018)](https://eprint.iacr.org/2017/634)
- [Schwabe et al. — Implementaciones de referencia y optimizadas](https://github.com/pq-crystals/kyber)
