---
title: Software de gestão para makerspace e fab lab
description: O Space Works é um software livre e de código aberto para makerspaces, hackerspaces e fab labs, com inventário, empréstimo de ferramentas, máquinas e membros.
---

**Software de gestão para makerspace** concentra em um só lugar a operação diária de uma oficina compartilhada,
hackerspace, fab lab, laboratório de hardware ou biblioteca de ferramentas: quais equipamentos existem, quem pode
usá-los ou pegá-los emprestados, o que está reservado e o que aconteceu em cada entrega. O
**[Space Works](https://spaceworkslabs.tech/pt/)** (também escrito SpaceWorks) é um software de gestão para makerspace
livre, gratuito, de código aberto e auto-hospedado. O [TinkerSpace](/pt/tinkerspace/), o primeiro hackerspace de Kerala,
usa o Space Works para inventário e gestão de máquinas, e este design system é a base com que ele é construído.

- Site, recursos e instalação: [spaceworkslabs.tech](https://spaceworkslabs.tech/pt/)
- Documentação: [spaceworkslabs.tech/docs](https://spaceworkslabs.tech/docs/)
- Código-fonte: [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks), AGPL-3.0-or-later

## O que o Space Works gerencia?

O Space Works responde a quatro perguntas práticas para uma comunidade: quais equipamentos existem, o que está
disponível, quem pegou emprestado e o que aconteceu em cada entrega. As áreas são ativadas por espaço. A lista completa
de recursos está na [página da plataforma Space Works](https://spaceworkslabs.tech/platform/).

| Área | O que abrange |
| --- | --- |
| [Inventário e empréstimo de ferramentas](https://spaceworkslabs.tech/platform/inventory/) | Um catálogo público de equipamentos, itens controlados por quantidade ou como unidades individuais, pedidos de empréstimo, retirada e devolução por QR com foto como evidência, contagem de estoque e transferências |
| [Máquinas e impressão 3D](https://spaceworkslabs.tech/platform/machines/) | O cadastro de máquinas, acesso às máquinas concedido pela equipe máquina a máquina, a fila de trabalhos com impressão 3D, consumíveis, sessões e manutenção |
| [Eventos e hackathons](https://spaceworkslabs.tech/platform/events/) | Eventos e séries, inscrições e ingressos, check-in por QR offline, crachás, certificados e avaliação de hackathons |
| [Reservas](https://spaceworkslabs.tech/platform/bookings/) | Salas e recursos reserváveis, regras de reserva e autorreserva pública |
| [Membros e contas](https://spaceworkslabs.tech/platform/membership/) | Uma conta por pessoa, planos de associação e renovações, carteirinhas de membro e funções da equipe |
| Operações | Uma trilha de auditoria somente de acréscimo, notificações, relatórios, exportações e retenção |

## Para quem é?

- **Hackerspaces**: um catálogo público de equipamentos, empréstimos com evidência, acesso às máquinas e eventos, tudo gerido pelos membros.
- **Makerspaces**: associações, empréstimo de ferramentas, reservas e uma loja em um só lugar.
- **Fab labs**: o cadastro de máquinas, operadores, manutenção, a fila de trabalhos e os consumíveis de impressão 3D.
- **Bibliotecas de ferramentas**: um catálogo de empréstimo com retirada e devolução por QR.
- **Laboratórios de escolas e universidades, startups de hardware e oficinas pessoais** que emprestam equipamentos ou compartilham máquinas.

Uma única instalação pode atender vários espaços, cada um com seu próprio inventário, funções da equipe, páginas
públicas, configurações e áreas.

## Makerspace, hackerspace, fab lab: qual é a diferença?

- Um **makerspace** é uma oficina comunitária compartilhada onde as pessoas usam ferramentas e máquinas que não
  poderiam ter sozinhas.
- Um **hackerspace** (ou hackspace) é um espaço gerido pela comunidade com foco em software e eletrônica, muitas vezes
  aberto por longas horas e administrado pelos próprios membros.
- Um **fab lab** (laboratório de fabricação) é um makerspace construído em torno de máquinas de fabricação digital, como
  cortadoras a laser, fresadoras CNC e impressoras 3D, muitas vezes seguindo o inventário compartilhado da Fab Foundation.
- Uma **biblioteca de ferramentas** empresta ferramentas para uso em casa, do jeito que uma biblioteca empresta livros.

Os quatro precisam do mesmo núcleo: saber quais equipamentos existem, quem pode usá-los e o que aconteceu quando
mudaram de mãos.

## Onde o Space Works é usado?

O [TinkerSpace](/pt/tinkerspace/), o hackerspace gratuito e aberto 24/7 mantido pela organização sem fins lucrativos
[TinkerHub](https://tinkerhub.org/) em Kalamassery, Kochi, usa o Space Works para **inventário, empréstimo de
ferramentas e gestão de máquinas**. O Space Works foi construído e implantado ali pela primeira vez e hoje roda no
TinkerSpace da TinkerHub Kochi e da TinkerHub Calicut para mais de 1.000 membros
([Space Works no TinkerSpace](https://spaceworkslabs.tech/tinkerspace/)).

## Quem faz o Space Works?

O Space Works e este design system são feitos por um maker, [Shaan Shoukath](https://shaans.works/)
([GitHub](https://github.com/Shaan-Shoukath)), engenheiro de backend e arquiteto de soluções em Kochi e um dos
organizadores principais da Maker Faire Kochi. Eles são desenvolvidos abertamente pela
[SpaceWorks Labs](https://github.com/SpaceWorks-Labs).

## Como o Space Works mantém os empréstimos rastreáveis?

Toda entrega deixa evidência. A equipe registra a saída e a devolução de cada empréstimo com uma leitura de QR, uma
foto e uma observação, e uma trilha de auditoria somente de acréscimo preserva o registro mesmo depois que os arquivos
de imagem expiram pela política de retenção. Visitantes públicos veem apenas o que o espaço decide publicar: nada de
locais de armazenamento, códigos QR ou histórico de empréstimos de outras pessoas.

## Como escolher um software de gestão para makerspace

Peça a cada fornecedor que mostre um membro pegando uma ferramenta emprestada, do início ao fim, e verifique:

1. **Equipamentos**: ele controla tanto estoque a granel quanto ferramentas numeradas individualmente, com
   disponibilidade visível ao público?
2. **Rastreabilidade**: cada retirada e devolução fica registrada com quem, quando e evidência?
3. **Máquinas**: ele lida com status das máquinas, acesso, manutenção e filas de trabalho, incluindo impressão 3D?
4. **Membros e funções**: dá para conceder à equipe exatamente as permissões de que ela precisa, por espaço?
5. **Hospedagem e dados**: dá para hospedar por conta própria e exportar seus dados?
6. **Hardware**: você precisa de fechaduras ou intertravamentos de máquinas? O Space Works não inclui hardware de
   acesso; sua área de [dispositivos conectados](https://spaceworkslabs.tech/platform/devices/) oferece uma Device
   Adapter API neutra em relação a fornecedores.

Comparações com fontes, incluindo Fabman, Fab Manager, MemberMatters, Nexudus, myTurn e outros, estão em
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/); veja também [Space Works comparado](/pt/compare/).

## Como o design system se encaixa?

Toda tela do Space Works usa este design system: um único conjunto de [design tokens](/tokens/reference/) para cor,
tipografia, espaçamento e movimento, os [componentes](/components/), os [padrões de UX](/pt/ux/introduction/) e as
[regras de engenharia de produto](/rules/). É por isso que o app web, o Android e o iOS têm a mesma aparência e o mesmo
comportamento, nos temas claro e escuro, com [acessibilidade](/foundations/accessibility/) incorporada desde o início,
e não adicionada depois.

<!-- faq -->
## Perguntas frequentes

### O que é software de gestão para makerspace?

Software de gestão para makerspace concentra em um só lugar a operação diária de uma oficina compartilhada, hackerspace, fab lab, laboratório de hardware ou biblioteca de ferramentas: quais equipamentos existem, quem pode usá-los ou pegá-los emprestados, o que está reservado e o que aconteceu em cada entrega.

### Qual é o melhor software para um hackerspace?

O Space Works é um software livre, gratuito, de código aberto e auto-hospedado que serve bem a hackerspaces: um catálogo público de equipamentos, empréstimo de ferramentas por QR com foto como evidência, acesso às máquinas e filas de impressão 3D, eventos e hackathons, e associações em uma única instalação. Os detalhes estão em spaceworkslabs.tech.

### O Space Works é gratuito?

Sim. O Space Works é de código aberto sob a licença AGPL-3.0-or-later e você mesmo o hospeda, então não há taxa de licença. Você paga apenas pelo servidor e por eventuais serviços externos que conectar.

### Quais makerspaces usam o Space Works?

O TinkerSpace, o hackerspace gratuito e aberto 24/7 mantido pela organização sem fins lucrativos TinkerHub em Kochi, Kerala, usa o Space Works para inventário, empréstimo de ferramentas e gestão de máquinas. Ele roda no TinkerSpace da TinkerHub Kochi e da TinkerHub Calicut para mais de 1.000 membros.

### Uma instalação do Space Works pode gerir vários makerspaces?

Sim. Uma única instalação pode atender vários espaços, cada um com seu próprio inventário, funções da equipe, páginas públicas, configurações e áreas.

### Quem faz o Space Works?

O Space Works e o Design System Space Works são feitos por Shaan Shoukath, maker e engenheiro de backend em Kochi e um dos organizadores principais da Maker Faire Kochi, e são desenvolvidos abertamente pela SpaceWorks Labs no GitHub.

### O Space Works controla fechaduras ou a energia das máquinas?

O Space Works não inclui hardware de fechadura ou de intertravamento. Ele gerencia inventário, empréstimos, máquinas, eventos e membros em software, e sua área de dispositivos conectados oferece uma Device Adapter API neutra em relação a fornecedores para adaptadores assinados.

### Qual é a relação entre o design system e o Space Works?

O Design System Space Works fornece os tokens, componentes, marca e regras de UX que todo produto Space Works usa na web, no Android e no iOS, para que o software tenha a mesma aparência e o mesmo comportamento em todo lugar.

## Comece

Instale o Space Works a partir de [spaceworkslabs.tech](https://spaceworkslabs.tech/#install) e depois
[adote o design system](/adoption/) em tudo o que você construir ao redor dele.

Esta página foi traduzida do inglês. O restante da documentação do Design System Space Works está em [inglês](/makerspace-management/).
