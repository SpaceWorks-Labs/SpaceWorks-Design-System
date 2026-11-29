---
title: Space Works comparado a outros design systems
description: Como o Design System Space Works se compara a Material, Carbon, Polaris, Atlassian, Primer e GOV.UK, e onde comparar o software Space Works para makerspace.
---

O **Design System Space Works** é um design system de código aberto (AGPL-3.0-or-later) feito para uma família de
produtos: o [Space Works](https://spaceworkslabs.tech/pt/), software gratuito de gestão para makerspaces, hackerspaces
e fab labs. Ele inclui design tokens para web, Android e iOS, dois temas claro e escuro em pé de igualdade, componentes
com nome, um kit de movimento e as regras de produto que todo repositório Space Works segue. Esta página o compara com
seis design systems públicos conhecidos e indica [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/)
para comparações do próprio software.

## Como ele se compara a outros design systems?

| Design system | Responsável | Licença do código | Plataformas | Design tokens | Tema escuro |
| --- | --- | --- | --- | --- | --- |
| **Design System Space Works** | Space Works | AGPL-3.0-or-later | Web (CSS, preset do Tailwind), Android (Compose), iOS (SwiftUI) | Propriedades personalizadas CSS, JSON e exportações nativas com checksums | Sim, claro e escuro são temas equivalentes |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android (Jetpack Compose), Flutter; bibliotecas Android Views, web e iOS em modo de manutenção | Sim: tokens de referência, de sistema e de componente | Sim |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React, Web Components | Sim: variáveis Sass e propriedades personalizadas CSS | Sim: temas g90 e g100 |
| [Polaris](https://polaris.shopify.com/) | Shopify | Licença baseada na MIT, limitada ao ecossistema Shopify | React, para apps no admin da Shopify | Sim: JSON, propriedades personalizadas CSS, JS | Sem tema escuro completo |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Pacotes Apache-2.0; licença do sistema limitada a apps da Atlassian | React | Sim: propriedades personalizadas CSS | Sim |
| [Primer](https://primer.style/) | GitHub | MIT | React, CSS, Rails ViewComponents | Sim: JSON convertido em propriedades personalizadas CSS | Sim, além de dimmed e alto contraste |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT (código), OGL-3.0 (documentação) | HTML, CSS e JavaScript com Nunjucks | Variáveis Sass e propriedades personalizadas CSS | Não |

**Quando usar cada um:** escolha Material, Carbon, Primer ou GOV.UK se você constrói dentro desses ecossistemas ou
quer uma grande biblioteca de uso geral. Polaris e o Atlassian Design System são licenciados para apps dentro dos
produtos Shopify e Atlassian. Escolha o Design System Space Works se você constrói para makerspaces, hackerspaces,
fab labs ou bibliotecas de ferramentas, ou estende o [Space Works](https://spaceworkslabs.tech/pt/). Ele já reúne os
padrões de que esses produtos precisam: retirada por QR, pills de status de equipamentos e máquinas, telas de quiosque
e consoles da equipe.

## O que torna o Design System Space Works diferente?

- **Feito para oficinas compartilhadas.** Seus [padrões de UX](/pt/ux/introduction/) cobrem balcões de empréstimo,
  filas de máquinas, quiosques e áreas de membros, as telas com que um makerspace funciona.
- **Web e nativo a partir de uma única fonte de tokens.** Um único conjunto de [design tokens](/tokens/reference/)
  exporta para CSS, JSON, Tailwind, Jetpack Compose e SwiftUI, com checksums SHA-256 em cada [download](/downloads/).
- **Claro e escuro em pé de igualdade.** Warm Cream e preto sólido são temas completos, com pares de texto verificados
  ([temas](/theming/)).
- **Regras, não sugestões.** As [regras de engenharia de produto](/rules/) cobrem acessibilidade, releases, analytics
  e idioma em todo repositório.
- **Copyleft.** A AGPL-3.0-or-later mantém as melhorias abertas.

## Como o Space Works se compara a outros softwares para makerspace?

O software Space Works é comparado no seu próprio site, com fontes e datas para cada produto. Cada link abre a
comparação em [spaceworkslabs.tech](https://spaceworkslabs.tech/compare/):

| Produto | Foco | Comparação |
| --- | --- | --- |
| Fabman | Gestão de makerspace hospedada com hardware de acesso às máquinas | [Alternativa ao Fabman](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | Software de código aberto para gestão de fab labs | [Alternativa ao Fab Manager](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | Associações, cobrança e controle de acesso de código aberto para makerspaces | [Alternativa ao MemberMatters](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | Plataforma hospedada para makerspaces com hardware de controle de acesso | [Alternativa ao Recursion](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | Software hospedado de operações para makerspaces e laboratórios acadêmicos | [Alternativa ao MakerOps](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | Plataforma hospedada de coworking e espaços de trabalho flexíveis | [Alternativa ao Nexudus](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | Software de coworking e espaços compartilhados com uma edição para makerspaces | [Alternativa ao Spacebring](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | Reserva hospedada de mesas, salas e espaços | [Alternativa ao Skedda](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | Reserva hospedada de estúdios e makerspaces | [Alternativa ao Zipper](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | Biblioteca de empréstimos, aluguel e rastreamento de ativos hospedados | [Alternativa ao myTurn](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | Software hospedado para bibliotecas de empréstimo | [Alternativa ao Lend Engine](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | Aluguel e empréstimo hospedados para bibliotecas de ferramentas | [Alternativa ao Patio](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | Inventário e retirada de equipamentos hospedados | [Alternativa ao ItemTally](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | Gestão de ativos de TI de código aberto | [Alternativa ao Snipe-IT](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | Gestão hospedada de associados para associações | [Alternativa ao Wild Apricot](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

Guias por necessidade: [software de código aberto para makerspace](https://spaceworkslabs.tech/compare/open-source-makerspace-software/),
[software de gestão para makerspace](https://spaceworkslabs.tech/compare/makerspace-management-software/),
[software para fab lab](https://spaceworkslabs.tech/compare/fab-lab-software/) e
[software para biblioteca de ferramentas](https://spaceworkslabs.tech/compare/tool-library-software/).

<!-- faq -->
## Perguntas frequentes

### O Design System Space Works é gratuito?

Sim. O Design System Space Works é de código aberto sob a AGPL-3.0-or-later, com tokens, componentes, fontes, logotipos e arquivos de movimento que podem ser baixados gratuitamente do GitHub e deste site.

### Posso usar o Design System Space Works no lugar do Material Design?

Pode, se você constrói software para makerspace, hackerspace, fab lab ou biblioteca de ferramentas, ou estende o Space Works. Para um app de uso geral dentro do ecossistema Android, o Material Design 3 tem uma biblioteca de componentes muito maior.

### Qual é o melhor software de código aberto para gestão de makerspace?

O Space Works é uma opção livre, gratuita, de código aberto e auto-hospedada que cobre inventário e empréstimo de ferramentas por QR, máquinas e impressão 3D, eventos, reservas e associações em uma única instalação. O site do Space Works o compara com Fabman, Fab Manager, MemberMatters, Nexudus, myTurn e outros, com fontes.

### Onde posso comparar o Space Works com o Fabman ou o Nexudus?

Em spaceworkslabs.tech/compare, que tem uma página com fontes e data para cada produto, incluindo Fabman, Nexudus, Skedda, myTurn, Lend Engine, Snipe-IT e Wild Apricot.

## Método

Esta página foi escrita pelo Space Works, então leia-a sabendo disso. Em 29 de novembro de 2026, consultamos o site
oficial e o repositório de código de cada design system para saber o responsável, a licença, as plataformas, os tokens
e os temas. Licenças e plataformas mudam, então confira as páginas de cada projeto antes de decidir.

Esta página foi traduzida do inglês. O restante da documentação do Design System Space Works está em [inglês](/compare/).
