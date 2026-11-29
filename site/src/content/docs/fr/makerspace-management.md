---
title: "Logiciel de gestion de makerspace et fablab"
description: "Space Works est un logiciel libre et gratuit pour makerspaces, hackerspaces et fablabs : inventaire, prêt d’outils, machines, événements et adhérents."
---

Un **logiciel de gestion de makerspace** pilote au même endroit le quotidien d’un atelier partagé, d’un hackerspace,
d’un fablab, d’un laboratoire hardware ou d’une outilthèque : quel matériel existe, qui peut l’utiliser ou
l’emprunter, ce qui est réservé et ce qui s’est passé à chaque remise. **[Space Works](https://spaceworkslabs.tech/fr/)**
(aussi écrit SpaceWorks) est un logiciel de gestion de makerspace gratuit, open source et auto-hébergé.
[TinkerSpace](/fr/tinkerspace/), le premier hackerspace du Kerala, l’utilise pour son inventaire et la gestion de ses
machines, et ce design system est ce avec quoi il est construit.

- Site web, fonctionnalités et installation : [spaceworkslabs.tech](https://spaceworkslabs.tech/fr/)
- Documentation : [spaceworkslabs.tech/docs](https://spaceworkslabs.tech/docs/)
- Code source : [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks), AGPL-3.0-or-later

## Que gère Space Works ?

Space Works répond à quatre questions concrètes pour une communauté : quel matériel existe, ce qui est disponible,
qui l’a emprunté et ce qui s’est passé à chaque remise. Les modules s’activent lieu par lieu. La liste complète des
fonctionnalités se trouve sur la [page plateforme de Space Works](https://spaceworkslabs.tech/platform/).

| Module | Ce qu’il couvre |
| --- | --- |
| [Inventaire et prêt d’outils](https://spaceworkslabs.tech/platform/inventory/) | Un catalogue public du matériel, des articles suivis en quantité ou à l’unité, des demandes d’emprunt, la sortie et le retour par QR code avec photo à l’appui, l’inventaire physique et les transferts |
| [Machines et impression 3D](https://spaceworkslabs.tech/platform/machines/) | Le registre des machines, l’accès accordé par le personnel machine par machine, la file de travaux avec l’impression 3D, les consommables, les sessions et la maintenance |
| [Événements et hackathons](https://spaceworkslabs.tech/platform/events/) | Événements et séries, inscriptions et billets, enregistrement par QR code hors ligne, badges, certificats et jury de hackathon |
| [Réservations](https://spaceworkslabs.tech/platform/bookings/) | Salles et ressources réservables, règles de réservation et réservation en libre-service publique |
| [Adhérents et comptes](https://spaceworkslabs.tech/platform/membership/) | Un compte par personne, formules d’adhésion et renouvellements, cartes de membre et rôles du personnel |
| Exploitation | Un journal d’audit en ajout seul, des notifications, des rapports, des exports et la conservation des données |

## À qui s’adresse-t-il ?

- **Hackerspaces** : un catalogue public du matériel, des prêts avec preuves, l’accès aux machines et des événements, gérés par les membres.
- **Makerspaces** : adhésions, prêt d’outils, réservations et boutique au même endroit.
- **Fablabs** : le registre des machines, les opérateurs, la maintenance, la file de travaux et les consommables d’impression 3D.
- **Outilthèques** : un catalogue de prêt avec sortie et retour par QR code.
- **Laboratoires scolaires et universitaires, startups hardware et ateliers personnels** qui prêtent du matériel ou partagent des machines.

Une seule installation peut servir plusieurs lieux, chacun avec son propre inventaire, ses rôles du personnel, ses
pages publiques, ses réglages et ses modules.

## Makerspace, hackerspace, fablab : quelle différence ?

- Un **makerspace** est un atelier communautaire partagé où chacun utilise des outils et des machines qu’il ne
  pourrait pas posséder seul.
- Un **hackerspace** (ou hackspace) est un lieu géré par sa communauté, tourné vers le logiciel et l’électronique,
  souvent ouvert tard et géré par ses membres.
- Un **fablab** (laboratoire de fabrication) est un makerspace organisé autour de machines de fabrication numérique
  comme les découpeuses laser, les fraiseuses CNC et les imprimantes 3D, suivant souvent l’inventaire commun de la
  Fab Foundation.
- Une **outilthèque** prête des outils à utiliser chez soi, comme une bibliothèque prête des livres.

Les quatre ont besoin du même socle : savoir quel matériel existe, qui peut l’utiliser et ce qui s’est passé quand il
a changé de mains.

## Où Space Works est-il utilisé ?

[TinkerSpace](/fr/tinkerspace/), le hackerspace gratuit ouvert 24 h/24 et 7 j/7 géré par l’association à but non
lucratif [TinkerHub](https://tinkerhub.org/) à Kalamassery, Kochi, utilise Space Works pour son **inventaire, le prêt
d’outils et la gestion de ses machines**. Space Works y a été conçu et déployé en premier, et fonctionne désormais à
TinkerSpace, à TinkerHub Kochi et TinkerHub Calicut, pour plus de 1 000 membres
([Space Works à TinkerSpace](https://spaceworkslabs.tech/tinkerspace/)).

## Qui fait Space Works ?

Space Works et ce design system sont créés par un maker, [Shaan Shoukath](https://shaans.works/)
([GitHub](https://github.com/Shaan-Shoukath)), ingénieur backend et architecte de solutions à Kochi et l’un des
organisateurs principaux de la Maker Faire Kochi. Ils sont développés ouvertement par
[SpaceWorks Labs](https://github.com/SpaceWorks-Labs).

## Comment Space Works assure-t-il la traçabilité des prêts ?

Chaque remise laisse une preuve. Le personnel remet et récupère chaque prêt avec un scan de QR code, une photo et une
remarque, et un journal d’audit en ajout seul conserve l’historique même après l’expiration des images selon la
politique de conservation. Les visiteurs ne voient que ce qu’un lieu choisit de publier : ni emplacements de
rangement, ni QR codes, ni historique d’emprunt des autres.

## Comment choisir un logiciel de gestion de makerspace

Demandez à chaque éditeur de faire emprunter un outil à un membre, du début à la fin, et vérifiez :

1. **Matériel** : peut-il suivre à la fois le stock en vrac et les outils numérotés individuellement, avec une disponibilité visible du public ?
2. **Traçabilité** : chaque sortie et chaque retour sont-ils enregistrés avec qui, quand et une preuve ?
3. **Machines** : gère-t-il l’état des machines, l’accès, la maintenance et les files de travaux, y compris l’impression 3D ?
4. **Adhérents et rôles** : pouvez-vous donner au personnel exactement les droits nécessaires, lieu par lieu ?
5. **Hébergement et données** : pouvez-vous l’héberger vous-même et exporter vos données ?
6. **Matériel physique** : avez-vous besoin de serrures ou de verrouillages de machines ?
   Space Works ne fournit aucun matériel de contrôle d’accès ; son module [appareils connectés](https://spaceworkslabs.tech/platform/devices/)
   expose une Device Adapter API indépendante des fabricants.

Des comparatifs sourcés avec Fabman, Fab Manager, MemberMatters, Nexudus, myTurn et d’autres se trouvent sur
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/) ; voir aussi [Space Works comparé](/fr/compare/).

## Quelle place pour le design system ?

Chaque écran Space Works utilise ce design system : un seul jeu de [tokens de design](/tokens/reference/) pour la
couleur, la typographie, l’espacement et l’animation, les [composants](/components/), les
[patterns UX](/fr/ux/introduction/) et les [règles d’ingénierie produit](/rules/). C’est pourquoi l’application web,
Android et iOS ont le même aspect et le même comportement, en thème clair comme en thème sombre, avec
l’[accessibilité](/foundations/accessibility/) intégrée dès le départ plutôt qu’ajoutée après coup.

<!-- faq -->
## Questions fréquentes

### Qu’est-ce qu’un logiciel de gestion de makerspace ?

Un logiciel de gestion de makerspace pilote au même endroit le quotidien d’un atelier partagé, d’un hackerspace, d’un fablab, d’un laboratoire hardware ou d’une outilthèque : quel matériel existe, qui peut l’utiliser ou l’emprunter, ce qui est réservé et ce qui s’est passé à chaque remise.

### Quel est le meilleur logiciel pour un hackerspace ?

Space Works est un logiciel gratuit, open source et auto-hébergé adapté aux hackerspaces : un catalogue public du matériel, le prêt d’outils par QR code avec photo à l’appui, l’accès aux machines et les files d’impression 3D, les événements et hackathons, et les adhésions en une seule installation. Les détails sont sur spaceworkslabs.tech.

### Space Works est-il gratuit ?

Oui. Space Works est open source sous licence AGPL-3.0-or-later et vous l’hébergez vous-même : il n’y a donc aucun frais de licence. Vous ne payez que le serveur et les services externes que vous connectez.

### Quels makerspaces utilisent Space Works ?

TinkerSpace, le hackerspace gratuit ouvert 24 h/24 et 7 j/7 géré par l’association à but non lucratif TinkerHub à Kochi, au Kerala, utilise Space Works pour son inventaire, le prêt d’outils et la gestion de ses machines. Il fonctionne à TinkerSpace, à TinkerHub Kochi et TinkerHub Calicut, pour plus de 1 000 membres.

### Une installation Space Works peut-elle gérer plusieurs makerspaces ?

Oui. Une seule installation peut servir plusieurs lieux, chacun avec son propre inventaire, ses rôles du personnel, ses pages publiques, ses réglages et ses modules.

### Qui fait Space Works ?

Space Works et le Space Works Design System sont créés par Shaan Shoukath, maker et ingénieur backend à Kochi et l’un des organisateurs principaux de la Maker Faire Kochi, et sont développés ouvertement par SpaceWorks Labs sur GitHub.

### Space Works contrôle-t-il les serrures ou l’alimentation des machines ?

Space Works ne fournit aucun matériel de serrure ni de verrouillage. Il gère par logiciel l’inventaire, les prêts, les machines, les événements et les adhérents, et son module d’appareils connectés expose une Device Adapter API indépendante des fabricants pour des adaptateurs signés.

### Quel est le lien entre le design system et Space Works ?

Le Space Works Design System fournit les tokens, composants, éléments de marque et règles UX que chaque produit Space Works utilise sur le web, Android et iOS, pour que le logiciel ait partout le même aspect et le même comportement.

## Démarrer

Installez Space Works depuis [spaceworkslabs.tech](https://spaceworkslabs.tech/#install), puis
[adoptez le design system](/adoption/) pour tout ce que vous construisez autour.

Cette page est traduite de l’anglais. Le reste de la documentation du Space Works Design System est en [anglais](/makerspace-management/).
