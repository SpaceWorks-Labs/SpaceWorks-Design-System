---
title: Space Works im Vergleich mit anderen Designsystemen
description: Wie sich das Space Works Design System von Material, Carbon, Polaris, Atlassian, Primer und GOV.UK unterscheidet und wo die Makerspace-Software verglichen wird.
---

Das **Space Works Design System** ist ein quelloffenes Designsystem (AGPL-3.0-or-later) für eine einzige
Produktfamilie: [Space Works](https://spaceworkslabs.tech/de/), kostenlose Verwaltungssoftware für Makerspaces,
Hackerspaces und FabLabs. Es liefert Design-Tokens für Web, Android und iOS, zwei gleichwertige helle und dunkle
Designs, benannte Komponenten, ein Motion-Kit und die Produktregeln, denen jedes Space Works Repository folgt. Diese
Seite vergleicht es mit sechs bekannten öffentlichen Designsystemen und verweist für Vergleiche der Software selbst
auf [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/).

## Wie schneidet es im Vergleich mit anderen Designsystemen ab?

| Designsystem | Eigentümer | Code-Lizenz | Plattformen | Design-Tokens | Dunkles Design |
| --- | --- | --- | --- | --- | --- |
| **Space Works Design System** | Space Works | AGPL-3.0-or-later | Web (CSS, Tailwind-Preset), Android (Compose), iOS (SwiftUI) | CSS Custom Properties, JSON und native Exporte mit Prüfsummen | Ja, Hell und Dunkel sind gleichwertige Designs |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android (Jetpack Compose), Flutter; Bibliotheken für Android Views, Web und iOS im Wartungsmodus | Ja: Referenz-, System- und Komponenten-Tokens | Ja |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React, Web Components | Ja: Sass-Variablen und CSS Custom Properties | Ja: Designs g90 und g100 |
| [Polaris](https://polaris.shopify.com/) | Shopify | MIT-basierte Lizenz, beschränkt auf das Shopify-Ökosystem | React, für Apps im Shopify-Admin | Ja: JSON, CSS Custom Properties, JS | Kein vollständiges dunkles Design |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Apache-2.0-Pakete; Systemlizenz beschränkt auf Atlassian-Apps | React | Ja: CSS Custom Properties | Ja |
| [Primer](https://primer.style/) | GitHub | MIT | React, CSS, Rails ViewComponents | Ja: JSON, zu CSS Custom Properties gebaut | Ja, dazu gedimmt und hoher Kontrast |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT (Code), OGL-3.0 (Doku) | HTML, CSS und JavaScript mit Nunjucks | Sass-Variablen und CSS Custom Properties | Nein |

**Wann welches:** Nimm Material, Carbon, Primer oder GOV.UK, wenn du in deren Ökosystemen baust oder eine große
Allzweck-Bibliothek suchst. Polaris und das Atlassian Design System sind für Apps innerhalb von Shopify- und
Atlassian-Produkten lizenziert. Nimm das Space Works Design System, wenn du für Makerspaces, Hackerspaces, FabLabs
oder Werkzeugbibliotheken baust oder [Space Works](https://spaceworkslabs.tech/de/) erweiterst. Es enthält bereits die
Muster, die solche Produkte brauchen: Ausleihe per QR-Code, Status-Pills für Ausrüstung und Maschinen, Kiosk-Anzeigen
und Team-Konsolen.

## Was macht das Space Works Design System anders?

- **Gemacht für gemeinschaftliche Werkstätten.** Seine [UX-Muster](/de/ux/introduction/) decken Ausleihtheken,
  Maschinenwarteschlangen, Kiosks und Mitgliederbereiche ab, die Bildschirme, mit denen ein Makerspace läuft.
- **Web und nativ aus einer Token-Quelle.** Ein Satz [Design-Tokens](/tokens/reference/) wird nach CSS, JSON,
  Tailwind, Jetpack Compose und SwiftUI exportiert, mit SHA-256-Prüfsummen bei jedem [Download](/downloads/).
- **Hell und Dunkel sind gleichwertig.** Warm Cream und reines Schwarz sind beides vollständige Designs mit geprüften
  Textpaaren ([Designs](/theming/)).
- **Regeln statt Empfehlungen.** Die [Produkt-Engineering-Regeln](/rules/) decken Barrierefreiheit, Releases,
  Analytics und Sprache für jedes Repository ab.
- **Copyleft.** AGPL-3.0-or-later hält Verbesserungen offen.

## Wie schneidet Space Works im Vergleich mit anderer Makerspace-Software ab?

Die Space Works Software wird auf ihrer eigenen Website verglichen, mit Quellen und Datum für jedes Produkt. Jeder
Link öffnet den Vergleich auf [spaceworkslabs.tech](https://spaceworkslabs.tech/compare/):

| Produkt | Schwerpunkt | Vergleich |
| --- | --- | --- |
| Fabman | Gehostete Makerspace-Verwaltung mit Hardware für Maschinenzugang | [Alternative zu Fabman](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | Quelloffene Software zur FabLab-Verwaltung | [Alternative zu Fab Manager](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | Quelloffene Mitgliederverwaltung, Abrechnung und Zugangskontrolle für Makerspaces | [Alternative zu MemberMatters](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | Gehostete Makerspace-Plattform mit Hardware für Zugangskontrolle | [Alternative zu Recursion](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | Gehostete Betriebssoftware für Makerspaces und Hochschullabore | [Alternative zu MakerOps](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | Gehostete Plattform für Coworking und flexible Arbeitsräume | [Alternative zu Nexudus](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | Software für Coworking und geteilte Räume mit einer Makerspace-Edition | [Alternative zu Spacebring](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | Gehostete Buchung von Arbeitsplätzen, Räumen und Flächen | [Alternative zu Skedda](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | Gehostete Buchung von Studios und Makerspaces | [Alternative zu Zipper](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | Gehostete Verleihbibliothek, Vermietung und Anlagenverfolgung | [Alternative zu myTurn](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | Gehostete Software für Verleihbibliotheken | [Alternative zu Lend Engine](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | Gehostete Vermietung und Ausleihe für Werkzeugbibliotheken | [Alternative zu Patio](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | Gehostete Inventar- und Geräteausleihe | [Alternative zu ItemTally](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | Quelloffene IT-Asset-Verwaltung | [Alternative zu Snipe-IT](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | Gehostete Mitgliederverwaltung für Vereine und Verbände | [Alternative zu Wild Apricot](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

Ratgeber nach Bedarf: [quelloffene Makerspace-Software](https://spaceworkslabs.tech/compare/open-source-makerspace-software/),
[Makerspace-Verwaltungssoftware](https://spaceworkslabs.tech/compare/makerspace-management-software/),
[FabLab-Software](https://spaceworkslabs.tech/compare/fab-lab-software/) und
[Software für Werkzeugbibliotheken](https://spaceworkslabs.tech/compare/tool-library-software/).

<!-- faq -->
## Häufig gestellte Fragen

### Ist das Space Works Design System kostenlos nutzbar?

Ja. Das Space Works Design System ist Open Source unter AGPL-3.0-or-later; Tokens, Komponenten, Schriften, Logos und Bewegungsdateien lassen sich kostenlos von GitHub und von dieser Website herunterladen.

### Kann ich das Space Works Design System statt Material Design verwenden?

Ja, wenn du Software für Makerspaces, Hackerspaces, FabLabs oder Werkzeugbibliotheken baust oder Space Works erweiterst. Für eine Allzweck-App im Android-Ökosystem hat Material Design 3 eine deutlich größere Komponentenbibliothek.

### Was ist die beste quelloffene Makerspace-Software?

Space Works ist eine kostenlose, quelloffene, selbst gehostete Option, die Inventar und Werkzeugverleih per QR-Code, Maschinen und 3D-Druck, Events, Buchungen und Mitgliedschaften in einer Installation abdeckt. Die Space Works Website vergleicht sie mit Belegen mit Fabman, Fab Manager, MemberMatters, Nexudus, myTurn und anderen.

### Wo kann ich Space Works mit Fabman oder Nexudus vergleichen?

Auf spaceworkslabs.tech/compare, mit einer belegten, datierten Seite für jedes Produkt, darunter Fabman, Nexudus, Skedda, myTurn, Lend Engine, Snipe-IT und Wild Apricot.

## Methode

Diese Seite stammt von Space Works selbst, lies sie also mit diesem Wissen. Am 29. November 2026 haben wir die
offizielle Website und das Quellcode-Repository jedes Designsystems auf Eigentümer, Lizenz, Plattformen, Tokens und
Designs hin gelesen. Lizenzen und Plattformen ändern sich, prüfe also vor deiner Entscheidung die Seiten der
jeweiligen Projekte.

Diese Seite ist aus dem Englischen übersetzt. Die übrige Dokumentation des Space Works Design System ist auf
[Englisch](/compare/).
