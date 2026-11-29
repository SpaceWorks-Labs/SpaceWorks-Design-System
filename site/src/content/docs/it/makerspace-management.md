---
title: Gestionale per makerspace, hackerspace e fab lab
description: "Space Works è un gestionale per makerspace, hackerspace e fab lab gratuito e open source: inventario, prestito attrezzi, macchine, eventi e soci."
---

Un **gestionale per makerspace** gestisce in un unico posto le attività quotidiane di un laboratorio condiviso, un
hackerspace, un fab lab, un laboratorio hardware o una biblioteca degli attrezzi: quali attrezzature ci sono, chi può
usarle o prenderle in prestito, cosa è prenotato e cosa è successo a ogni passaggio di mano.
**[Space Works](https://spaceworkslabs.tech/it/)** (scritto anche SpaceWorks) è un software di gestione per makerspace
gratuito, open source e self-hosted. [TinkerSpace](/it/tinkerspace/), il primo hackerspace del Kerala, lo usa per
l’inventario e la gestione delle macchine, e questo design system è ciò con cui è costruito.

- Sito, funzionalità e installazione: [spaceworkslabs.tech](https://spaceworkslabs.tech/it/)
- Documentazione (in inglese): [spaceworkslabs.tech/docs](https://spaceworkslabs.tech/docs/)
- Codice sorgente: [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks), AGPL-3.0-or-later

## Cosa gestisce Space Works?

Space Works risponde a quattro domande pratiche per una comunità: quali attrezzature esistono, cosa è disponibile, chi
l’ha preso in prestito e cosa è successo a ogni passaggio di mano. Le aree si attivano spazio per spazio. L’elenco
completo delle funzionalità è nella [pagina della piattaforma Space Works](https://spaceworkslabs.tech/platform/).

| Area | Cosa comprende |
| --- | --- |
| [Inventario e prestito attrezzi](https://spaceworkslabs.tech/platform/inventory/) | Un catalogo pubblico delle attrezzature, articoli gestiti per quantità o come singole unità, richieste di prestito, check-out e restituzione con QR e prova fotografica, inventari periodici e trasferimenti |
| [Macchine e stampa 3D](https://spaceworkslabs.tech/platform/machines/) | Il registro delle macchine, l’accesso alle macchine concesso dallo staff macchina per macchina, la coda dei lavori con la stampa 3D, materiali di consumo, sessioni e manutenzione |
| [Eventi e hackathon](https://spaceworkslabs.tech/platform/events/) | Eventi e serie, iscrizioni e biglietti, check-in con QR anche offline, badge, attestati e valutazione degli hackathon |
| [Prenotazioni](https://spaceworkslabs.tech/platform/bookings/) | Sale e risorse prenotabili, regole di prenotazione e prenotazione pubblica in autonomia |
| [Soci e account](https://spaceworkslabs.tech/platform/membership/) | Un account per persona, piani di iscrizione e rinnovi, tessere soci e ruoli dello staff |
| Operatività | Un registro di audit in sola aggiunta, notifiche, report, esportazioni e conservazione dei dati |

## A chi è rivolto?

- **Hackerspace**: un catalogo pubblico delle attrezzature, prestiti documentati, accesso alle macchine ed eventi, gestiti dai soci.
- **Makerspace**: iscrizioni, prestito attrezzi, prenotazioni e un negozio in un unico posto.
- **Fab lab**: il registro delle macchine, gli operatori, la manutenzione, la coda dei lavori e i materiali per la stampa 3D.
- **Biblioteche degli attrezzi**: un catalogo dei prestiti con check-out e restituzione tramite QR.
- **Laboratori di scuole e università, startup hardware e laboratori personali** che prestano attrezzature o condividono macchine.

Una sola installazione può servire più spazi, ciascuno con il proprio inventario, ruoli dello staff, pagine pubbliche,
impostazioni e aree.

## Makerspace, hackerspace, fab lab: che differenza c’è?

- Un **makerspace** è un laboratorio comunitario condiviso dove le persone usano strumenti e macchine che da sole non
  potrebbero possedere.
- Un **hackerspace** (o hackspace) è uno spazio gestito dalla comunità con un’attenzione a software ed elettronica,
  spesso aperto a lungo e gestito dai soci.
- Un **fab lab** (laboratorio di fabbricazione) è un makerspace costruito attorno a macchine di fabbricazione digitale
  come tagliatrici laser, frese CNC e stampanti 3D, spesso seguendo l’inventario comune della Fab Foundation.
- Una **biblioteca degli attrezzi** presta strumenti da usare a casa, come una biblioteca presta i libri.

Tutti e quattro hanno bisogno della stessa base: sapere quali attrezzature esistono, chi può usarle e cosa è successo
quando sono passate di mano.

## Dove si usa Space Works?

[TinkerSpace](/it/tinkerspace/), l’hackerspace gratuito aperto 24/7 gestito dall’organizzazione non profit
[TinkerHub](https://tinkerhub.org/) a Kalamassery, Kochi, usa Space Works per **inventario, prestito attrezzi e
gestione delle macchine**. Space Works è stato costruito e messo in funzione lì per la prima volta, e oggi è in uso in
tutto TinkerSpace presso TinkerHub Kochi e TinkerHub Calicut per oltre 1.000 soci
([Space Works a TinkerSpace](https://spaceworkslabs.tech/tinkerspace/)).

## Chi crea Space Works?

Space Works e questo design system sono creati da un maker, [Shaan Shoukath](https://shaans.works/)
([GitHub](https://github.com/Shaan-Shoukath)), backend engineer e solution architect a Kochi e organizzatore principale
della Maker Faire Kochi. Sono sviluppati apertamente da [SpaceWorks Labs](https://github.com/SpaceWorks-Labs).

## Come rende tracciabili i prestiti Space Works?

Ogni passaggio di mano lascia una prova. Lo staff consegna e ritira ogni prestito con una scansione QR, una foto e una
nota, e un registro di audit in sola aggiunta conserva la traccia anche dopo che i file immagine scadono secondo la
politica di conservazione. I visitatori pubblici vedono solo ciò che uno spazio sceglie di pubblicare: niente
collocazioni, codici QR o storico dei prestiti di altre persone.

## Come scegliere un gestionale per makerspace

Chiedi a ogni fornitore di accompagnare un socio nel prestito di un attrezzo, dall’inizio alla fine, e verifica:

1. **Attrezzature**: gestisce sia le scorte sfuse sia gli strumenti numerati singolarmente, con una disponibilità visibile al pubblico?
2. **Tracciabilità**: ogni check-out e restituzione viene registrato con chi, quando e una prova?
3. **Macchine**: gestisce stato, accesso, manutenzione e code di lavoro delle macchine, compresa la stampa 3D?
4. **Soci e ruoli**: puoi dare allo staff esattamente i permessi di cui ha bisogno, spazio per spazio?
5. **Hosting e dati**: puoi ospitarlo da te ed esportare i tuoi dati?
6. **Hardware**: ti servono serrature o interblocchi per le macchine? Space Works non fornisce hardware di accesso; la
   sua area [dispositivi connessi](https://spaceworkslabs.tech/platform/devices/) espone una Device Adapter API
   indipendente dal fornitore.

Confronti documentati con Fabman, Fab Manager, MemberMatters, Nexudus, myTurn e altri sono su
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/); vedi anche [Space Works a confronto](/it/compare/).

## Come si inserisce il design system?

Ogni schermata di Space Works usa questo design system: un unico insieme di [design token](/tokens/reference/) per
colore, caratteri, spaziature e motion, i [componenti](/components/), i [pattern UX](/it/ux/introduction/) e le
[regole di ingegneria del prodotto](/rules/). Per questo la web app, Android e iOS hanno lo stesso aspetto e lo stesso
comportamento, nei temi chiaro e scuro, con l’[accessibilità](/foundations/accessibility/) integrata fin dall’inizio
anziché aggiunta dopo.

<!-- faq -->
## Domande frequenti

### Che cos’è un gestionale per makerspace?

Un gestionale per makerspace gestisce in un unico posto le attività quotidiane di un laboratorio condiviso, un hackerspace, un fab lab, un laboratorio hardware o una biblioteca degli attrezzi: quali attrezzature ci sono, chi può usarle o prenderle in prestito, cosa è prenotato e cosa è successo a ogni passaggio di mano.

### Qual è il miglior software per un hackerspace?

Space Works è un software gratuito, open source e self-hosted adatto agli hackerspace: un catalogo pubblico delle attrezzature, prestito attrezzi con QR e prova fotografica, accesso alle macchine e code di stampa 3D, eventi e hackathon, e iscrizioni in un’unica installazione. I dettagli sono su spaceworkslabs.tech.

### Space Works è gratuito?

Sì. Space Works è open source con licenza AGPL-3.0-or-later e lo ospiti tu, quindi non c’è alcun costo di licenza. Paghi solo il server e gli eventuali servizi esterni che colleghi.

### Quali makerspace usano Space Works?

TinkerSpace, l’hackerspace gratuito aperto 24/7 gestito dall’organizzazione non profit TinkerHub a Kochi, in Kerala, usa Space Works per inventario, prestito attrezzi e gestione delle macchine. È in uso in tutto TinkerSpace presso TinkerHub Kochi e TinkerHub Calicut per oltre 1.000 soci.

### Una sola installazione di Space Works può gestire più makerspace?

Sì. Una sola installazione può servire più spazi, ciascuno con il proprio inventario, ruoli dello staff, pagine pubbliche, impostazioni e aree.

### Chi crea Space Works?

Space Works e il Space Works Design System sono creati da Shaan Shoukath, maker e backend engineer a Kochi e organizzatore principale della Maker Faire Kochi, e sono sviluppati apertamente da SpaceWorks Labs su GitHub.

### Space Works controlla serrature o l’alimentazione delle macchine?

Space Works non fornisce hardware per serrature o interblocchi. Gestisce via software inventario, prestiti, macchine, eventi e soci, e la sua area dispositivi connessi espone una Device Adapter API indipendente dal fornitore per adattatori firmati.

### Che rapporto c’è tra il design system e Space Works?

Il Space Works Design System fornisce i token, i componenti, il brand e le regole UX che ogni prodotto Space Works usa sul web, su Android e su iOS, così il software ha lo stesso aspetto e lo stesso comportamento ovunque.

## Per iniziare

Installa Space Works da [spaceworkslabs.tech](https://spaceworkslabs.tech/#install), poi
[adotta il design system](/adoption/) per tutto ciò che costruisci attorno.

Questa pagina è tradotta dall’inglese. Il resto della documentazione del Space Works Design System è in [inglese](/makerspace-management/).
