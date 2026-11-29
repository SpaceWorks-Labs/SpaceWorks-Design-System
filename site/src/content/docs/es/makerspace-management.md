---
title: Software de gestión de makerspaces y fab labs
description: "Space Works es software libre y gratuito para makerspaces, hackerspaces y fab labs: inventario, préstamo de herramientas, máquinas, eventos y socios."
---

El **software de gestión de makerspaces** reúne en un solo lugar el día a día de un taller compartido, un hackerspace,
un fab lab, un laboratorio de hardware o una biblioteca de herramientas: qué equipos hay, quién puede usarlos o
tomarlos prestados, qué está reservado y qué pasó en cada entrega. **[Space Works](https://spaceworkslabs.tech/es/)**
(también escrito SpaceWorks) es software de gestión de makerspaces libre, gratuito y autoalojado.
[TinkerSpace](/es/tinkerspace/), el primer hackerspace de Kerala, lo usa para el inventario y la gestión de máquinas,
y este sistema de diseño es con lo que está construido.

- Web, funciones e instalación: [spaceworkslabs.tech](https://spaceworkslabs.tech/es/)
- Documentación (en inglés): [spaceworkslabs.tech/docs](https://spaceworkslabs.tech/docs/)
- Código fuente: [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks), AGPL-3.0-or-later

## ¿Qué gestiona Space Works?

Space Works responde a cuatro preguntas prácticas para una comunidad: qué equipos hay, qué está disponible, quién lo
ha tomado prestado y qué pasó en cada entrega. Las áreas se activan por espacio. La lista completa de funciones está
en la [página de la plataforma Space Works](https://spaceworkslabs.tech/platform/).

| Área | Qué cubre |
| --- | --- |
| [Inventario y préstamo de herramientas](https://spaceworkslabs.tech/platform/inventory/) | Un catálogo público de equipos, artículos controlados por cantidad o como unidades individuales, solicitudes de préstamo, salida y devolución con QR y prueba fotográfica, recuentos de inventario y traslados |
| [Máquinas e impresión 3D](https://spaceworkslabs.tech/platform/machines/) | El registro de máquinas, el acceso a cada máquina concedido por el personal, la cola de trabajos con impresión 3D, consumibles, sesiones y mantenimiento |
| [Eventos y hackathons](https://spaceworkslabs.tech/platform/events/) | Eventos y series, inscripción y entradas, registro de asistencia con QR sin conexión, acreditaciones, certificados y evaluación de hackathons |
| [Reservas](https://spaceworkslabs.tech/platform/bookings/) | Salas y recursos reservables, reglas de reserva y autorreserva pública |
| [Socios y cuentas](https://spaceworkslabs.tech/platform/membership/) | Una cuenta por persona, planes de membresía y renovaciones, carnés de socio y roles del personal |
| Operaciones | Un registro de auditoría de solo anexado, notificaciones, informes, exportaciones y retención |

## ¿Para quién es?

- **Hackerspaces**: un catálogo público de equipos, préstamos con pruebas, acceso a máquinas y eventos, gestionado por los propios miembros.
- **Makerspaces**: membresías, préstamo de herramientas, reservas y una tienda en un solo lugar.
- **Fab labs**: el registro de máquinas, operadores, mantenimiento, la cola de trabajos y los consumibles de impresión 3D.
- **Bibliotecas de herramientas**: un catálogo de préstamo con salida y devolución mediante QR.
- **Laboratorios de escuelas y universidades, startups de hardware y talleres personales** que prestan equipos o comparten máquinas.

Una sola instalación puede dar servicio a varios espacios, cada uno con su propio inventario, roles del personal,
páginas públicas, ajustes y áreas.

## Makerspace, hackerspace, fab lab: ¿en qué se diferencian?

- Un **makerspace** es un taller comunitario compartido donde la gente usa herramientas y máquinas que no podría tener por su cuenta.
- Un **hackerspace** (o hackspace) es un espacio gestionado por su comunidad y centrado en el software y la electrónica,
  a menudo con horarios amplios y dirigido por sus miembros.
- Un **fab lab** (laboratorio de fabricación) es un makerspace organizado en torno a máquinas de fabricación digital
  como cortadoras láser, fresadoras CNC e impresoras 3D, que a menudo sigue el inventario común de la Fab Foundation.
- Una **biblioteca de herramientas** presta herramientas para usarlas en casa, igual que una biblioteca presta libros.

Los cuatro necesitan la misma base: saber qué equipos hay, quién puede usarlos y qué pasó cuando cambiaron de manos.

## ¿Dónde se usa Space Works?

[TinkerSpace](/es/tinkerspace/), el hackerspace gratuito y abierto 24/7 que gestiona la organización sin ánimo de lucro
[TinkerHub](https://tinkerhub.org/) en Kalamassery, Kochi, usa Space Works para su **inventario, el préstamo de
herramientas y la gestión de máquinas**. Space Works se creó y se desplegó allí por primera vez, y ahora funciona en
TinkerSpace en TinkerHub Kochi y TinkerHub Calicut para más de 1000 miembros
([Space Works en TinkerSpace](https://spaceworkslabs.tech/tinkerspace/)).

## ¿Quién hace Space Works?

Space Works y este sistema de diseño los crea un maker, [Shaan Shoukath](https://shaans.works/)
([GitHub](https://github.com/Shaan-Shoukath)), ingeniero de backend y arquitecto de soluciones en Kochi y uno de los
organizadores principales de Maker Faire Kochi. Se desarrollan en abierto en [SpaceWorks Labs](https://github.com/SpaceWorks-Labs).

## ¿Cómo mantiene Space Works la trazabilidad de los préstamos?

Cada entrega deja constancia. El personal entrega y recoge cada préstamo con un escaneo QR, una foto y una observación,
y un registro de auditoría de solo anexado conserva el historial incluso después de que las imágenes caduquen según la
política de retención. Los visitantes públicos solo ven lo que cada espacio decide publicar: ni ubicaciones de
almacenamiento, ni códigos QR, ni el historial de préstamos de otras personas.

## Cómo elegir un software de gestión de makerspaces

Pide a cada proveedor que te muestre, de principio a fin, cómo un miembro toma prestada una herramienta, y comprueba:

1. **Equipos**: ¿controla tanto el stock a granel como las herramientas numeradas individualmente, con una disponibilidad que el público pueda ver?
2. **Trazabilidad**: ¿cada salida y devolución queda registrada con quién, cuándo y pruebas?
3. **Máquinas**: ¿gestiona el estado de las máquinas, el acceso, el mantenimiento y las colas de trabajo, incluida la impresión 3D?
4. **Miembros y roles**: ¿puedes dar al personal exactamente los permisos que necesita, por espacio?
5. **Alojamiento y datos**: ¿puedes alojarlo tú mismo y exportar tus datos?
6. **Hardware**: ¿necesitas cerraduras o bloqueos de máquinas? Space Works no incluye hardware de acceso; su área de
   [dispositivos conectados](https://spaceworkslabs.tech/platform/devices/) ofrece una Device Adapter API neutral respecto al fabricante.

Hay comparativas con fuentes frente a Fabman, Fab Manager, MemberMatters, Nexudus, myTurn y otros en
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/); consulta también [Space Works comparado](/es/compare/).

## ¿Qué papel tiene el sistema de diseño?

Cada pantalla de Space Works usa este sistema de diseño: un único conjunto de [tokens de diseño](/tokens/reference/)
para color, tipografía, espaciado y movimiento, los [componentes](/components/), los [patrones de UX](/es/ux/introduction/)
y las [reglas de ingeniería de producto](/rules/). Por eso la app web, Android e iOS se ven y se comportan igual, en
temas claro y oscuro, con la [accesibilidad](/foundations/accessibility/) integrada desde el principio y no añadida después.

<!-- faq -->
## Preguntas frecuentes

### ¿Qué es un software de gestión de makerspaces?

Un software de gestión de makerspaces reúne en un solo lugar el día a día de un taller compartido, un hackerspace, un fab lab, un laboratorio de hardware o una biblioteca de herramientas: qué equipos hay, quién puede usarlos o tomarlos prestados, qué está reservado y qué pasó en cada entrega.

### ¿Cuál es el mejor software para un hackerspace?

Space Works es software libre, gratuito y autoalojado que encaja con los hackerspaces: un catálogo público de equipos, préstamo de herramientas con QR y prueba fotográfica, acceso a máquinas y colas de impresión 3D, eventos y hackathons, y membresías en una sola instalación. Los detalles están en spaceworkslabs.tech.

### ¿Space Works es gratuito?

Sí. Space Works es de código abierto bajo la licencia AGPL-3.0-or-later y lo alojas tú mismo, así que no hay cuota de licencia. Solo pagas el servidor y los servicios externos que conectes.

### ¿Qué makerspaces usan Space Works?

TinkerSpace, el hackerspace gratuito y abierto 24/7 que gestiona la organización sin ánimo de lucro TinkerHub en Kochi, Kerala, usa Space Works para su inventario, el préstamo de herramientas y la gestión de máquinas. Funciona en TinkerSpace en TinkerHub Kochi y TinkerHub Calicut para más de 1000 miembros.

### ¿Una sola instalación de Space Works puede gestionar varios makerspaces?

Sí. Una sola instalación puede dar servicio a varios espacios, cada uno con su propio inventario, roles del personal, páginas públicas, ajustes y áreas.

### ¿Quién hace Space Works?

Space Works y el Space Works Design System los crea Shaan Shoukath, maker e ingeniero de backend en Kochi y uno de los organizadores principales de Maker Faire Kochi, y se desarrollan en abierto en SpaceWorks Labs en GitHub.

### ¿Space Works controla cerraduras o la alimentación de las máquinas?

Space Works no incluye hardware de cerraduras ni de bloqueo. Gestiona por software el inventario, los préstamos, las máquinas, los eventos y los miembros, y su área de dispositivos conectados ofrece una Device Adapter API neutral respecto al fabricante para adaptadores firmados.

### ¿Qué relación tiene el sistema de diseño con Space Works?

El Space Works Design System aporta los tokens, componentes, marca y reglas de UX que usa cada producto Space Works en web, Android e iOS, para que el software se vea y se comporte igual en todas partes.

## Primeros pasos

Instala Space Works desde [spaceworkslabs.tech](https://spaceworkslabs.tech/#install) y después
[adopta el sistema de diseño](/adoption/) para todo lo que construyas a su alrededor.

Esta página está traducida del inglés. El resto de la documentación del Space Works Design System está en [inglés](/makerspace-management/).
