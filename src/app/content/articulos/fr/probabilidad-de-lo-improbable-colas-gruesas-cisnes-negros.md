---
title: "La probabilité de l'improbable : queues épaisses, cygnes noirs et la superposition de circonstances"
description: "Une exploration de la façon dont les événements de faible probabilité et de fort impact défient le modèle de superposition et révèlent les limites de la projection humaine."
keywords: ["superposition de circonstances", "cygnes noirs", "queues épaisses", "Taleb", "probabilité", "incertitude", "événements rares", "philosophie existentielle", "Xscriptor", "Óscar Preciado"]
author: "Xscriptor — Óscar Preciado"
date: "2026-06-15"
categories: ["Philosophie", "Science", "Mathématiques", "Probabilité", "Essai", "Superposition de circonstances"]
image: "/images/blog/probabilidad-improbable.webp"
---

# La probabilité de l'improbable : queues épaisses, cygnes noirs et la superposition de circonstances

Dans le formalisme de la superposition, nous avons établi que la totalité des projections du sujet se normalise à l'unité :

$$
\sum_{i=1}^n |\alpha_i|^2 = 1
$$

Cette condition est nécessaire pour que le modèle soit cohérent : le sujet distribue son attention, son désir et sa crainte parmi les circonstances possibles, et la somme de ces projections épuise son espace existentiel. Mais il y a un problème que cette équation ne résout pas : qu'advient-il de ces circonstances dont la probabilité est si faible que le sujet ne les envisage même pas, mais dont l'impact, si elles surviennent, est si grand qu'il transforme radicalement l'état du système ?

Ce sont les **cygnes noirs** de Nassim Nicholas Taleb : des événements rares, à fort impact et qui, rétrospectivement, semblent explicables.

---

## La tyrannie de la normalisation

Lorsque le sujet assigne des coefficients $\alpha_i$, il le fait sur un ensemble fini de circonstances qu'il *peut imaginer*. Son espace de Hilbert existentiel est limité par sa connaissance, son expérience et sa capacité de projection. Mais l'univers des circonstances possibles ne coïncide pas avec l'univers des circonstances imaginables.

Il existe une classe de circonstances $|\phi_\epsilon\rangle$ dont le coefficient $\alpha_\epsilon$ est si petit que le sujet les ignore dans sa normalisation :

$$
\sum_{i=1}^n |\alpha_i|^2 + \sum_{j \in \mathcal{E}} |\alpha_{\epsilon_j}|^2 = 1
$$

où $\mathcal{E}$ est l'ensemble des circonstances que le sujet *ne considère pas pertinentes*. En pratique, le sujet opère comme si :

$$
\sum_{i=1}^n |\alpha_i|^2 \approx 1
$$

négligeant la queue de la distribution. Et cette approximation fonctionne... jusqu'à ce qu'elle cesse de fonctionner.

> **Nassim Nicholas Taleb :** _« Les cygnes noirs sont le résultat du fait que ce que nous ne savons pas est plus pertinent que ce que nous savons. »_

---

## Distributions à queue épaisse dans l'espace existentiel

Dans une distribution gaussienne, les événements extrêmes sont si improbables qu'on peut les ignorer sans grand risque. Leur contribution à la variance totale est négligeable. Mais les distributions qui régissent les phénomènes humains — guerres, crises financières, découvertes, rencontres fortuites — ne sont pas gaussiennes. Ce sont des distributions à **queue épaisse** (fat tails), où la probabilité des événements extrêmes est de plusieurs ordres de grandeur supérieure à ce qu'une courbe en cloche prédirait.

Dans notre modèle, cela signifie que l'ensemble $\mathcal{E}$ n'est pas négligeable. Sa contribution à la normalisation totale peut être faible en termes de *fréquence*, mais énorme en termes d'*impact existentiel*. Un seul $|\phi_{\epsilon_k}\rangle$ avec $|\alpha_{\epsilon_k}|^2 \ll 1$ peut, en se collapseant, transformer complètement la trajectoire du sujet.

Nous pouvons caractériser cette asymétrie par le **moment existentiel d'ordre supérieur** :

$$
\mu_k = \sum_{i=1}^n |\alpha_i|^2 \cdot \mathcal{I}(\phi_i)^k
$$

où $\mathcal{I}(\phi_i)$ est une fonction d'impact existentiel. Les distributions à queue épaisse se caractérisent par le fait que $\mu_k$ diverge pour $k$ suffisamment élevé : les moments d'ordre supérieur ne sont pas bornés, ce qui signifie que l'impact des circonstances dans la queue peut dominer l'expérience vécue du sujet.

Tout ceci n'est, vu autrement, qu'un support analytique à une intuition millénaire :

> **Heráclito :** _« Si tu n'attends pas l'inattendu, tu ne le reconnaîtras pas quand il arrivera. »_

---

## L'impossibilité d'anticiper le cygne noir depuis la superposition

Un cygne noir n'est pas simplement un événement improbable. C'est un événement qui, de surcroît, n'était pas représenté dans l'espace de Hilbert du sujet avant qu'il ne survienne. Formellement :

$$
|\phi_{BN}\rangle \notin \mathcal{H}_S(t^-)
$$

où $\mathcal{H}_S(t^-)$ est l'espace de Hilbert du sujet avant l'événement. La circonstance $|\phi_{BN}\rangle$ n'existait pas comme vecteur dans la superposition antérieure. Le collapse, dans ce cas, *crée* un nouvel état de base qui n'était pas présent auparavant dans la base du système.

Cela soulève une paradoxe intéressant : l'équation fondamentale de la superposition suppose un ensemble fixe $\{|\phi_i\rangle\}$ de circonstances possibles. Mais le cygne noir démontre que cet ensemble n'est pas fixe. L'espace des possibilités s'élargit avec l'expérience.

Une formulation plus réaliste nécessiterait un espace de Hilbert *dynamique* dont la dimensionnalité peut augmenter :

$$
\dim(\mathcal{H}_S(t^+)) > \dim(\mathcal{H}_S(t^-))
$$

Le collapse d'un cygne noir ne sélectionne pas seulement une circonstance : *il élargit l'espace du possible*, car il révèle qu'il existait des possibilités que le sujet n'avait pas envisagées.

---

## Collapse de la queue : comment les événements rares redéfinissent l'identité

Lorsqu'un cygne noir se collapse, ses effets ne se limitent pas à la transition $|\Psi\rangle \rightarrow |\phi_{BN}\rangle$. La renormalisation ultérieure est dramatique : tous les coefficients $\alpha_i$ préalablement établis perdent leur validité, et le sujet doit reconstruire son espace de projections à partir de zéro.

C'est, en substance, une *seconde naissance*. L'identité antérieure au cygne noir et l'identité postérieure sont séparées par une discontinuité qu'aucun opérateur unitaire ne peut franchir :

$$
|\Psi(t^+)\rangle \neq U(t) |\Psi(t^-)\rangle \quad \text{pour aucun } U(t)
$$

Le cygne noir impose une **non-unitairité existentielle**. Le sujet ne peut pas mapper continûment son état antérieur à son état postérieur. Il n'existe pas de fonction d'onde qui relie celui qu'il était avant à celui qu'il est après. Il y a, simplement, une fracture.

> **Paul Tillich :** _« Le courage d'être est la capacité d'affirmer son propre être malgré la menace du non-être. »_

Cette menace du non-être — la dissolution de l'identité antérieure — est précisément ce que le cygne noir matérialise. Et le courage d'être, la capacité de reconstruire l'espace de Hilbert après la fracture.

---

## **Conclusion**

La superposition de circonstances, dans sa formulation actuelle, opère sur un espace de positions connu. Les cygnes noirs nous rappellent que cette connaissance est toujours partielle et que la queue de la distribution — ce que nous ignorons, ce que nous n'imaginons pas, ce que nous considérons impossible — peut avoir un poids existentiel plus grand que tout le centre de la distribution combiné.

Intégrer cette asymétrie au modèle n'invalide pas sa structure, mais la complète. La condition $\sum |\alpha_i|^2 = 1$ reste valide, mais nous devons reconnaître que $n$ est une variable dynamique, que $\mathcal{E}$ (l'ensemble de ce qui est ignoré) peut contenir plus de réalité que $\mathcal{H}_S$, et que le collapse d'un cygne noir ne se contente pas de transformer le sujet : *il élargit son univers*.

Le véritable risque n'est pas que l'improbable se produise. C'est que se produise ce que nous n'avons même pas envisagé.

---

**Documents connexes :**

- [Concept — La superposition de circonstances](../concepto-la-superposicion-de-circunstancias)
- [Le poids du collapse](../el-peso-del-colapso)
