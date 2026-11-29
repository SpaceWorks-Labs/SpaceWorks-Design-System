---
title: Space Works frente a otros sistemas de diseño
description: Cómo se compara el Space Works Design System con Material, Carbon, Polaris, Atlassian, Primer y GOV.UK, y dónde comparar el software Space Works.
---

El **Space Works Design System** es un sistema de diseño de código abierto (AGPL-3.0-or-later) hecho para una familia
de productos: [Space Works](https://spaceworkslabs.tech/es/), software gratuito de gestión de makerspaces, hackerspaces
y fab labs. Incluye tokens de diseño para web, Android e iOS, dos temas claro y oscuro en igualdad, componentes con
nombre, un kit de movimiento y las reglas de producto que sigue cada repositorio de Space Works. Esta página lo compara
con seis sistemas de diseño públicos muy conocidos y remite a [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/)
para las comparativas del propio software.

## ¿Cómo se compara con otros sistemas de diseño?

| Sistema de diseño | Propietario | Licencia del código | Plataformas | Tokens de diseño | Tema oscuro |
| --- | --- | --- | --- | --- | --- |
| **Space Works Design System** | Space Works | AGPL-3.0-or-later | Web (CSS, preset de Tailwind), Android (Compose), iOS (SwiftUI) | Propiedades personalizadas de CSS, JSON y exportaciones nativas con sumas de verificación | Sí, claro y oscuro son temas en igualdad |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android (Jetpack Compose), Flutter; bibliotecas de Android Views, web e iOS en modo de mantenimiento | Sí: tokens de referencia, de sistema y de componente | Sí |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React, Web Components | Sí: variables de Sass y propiedades personalizadas de CSS | Sí: temas g90 y g100 |
| [Polaris](https://polaris.shopify.com/) | Shopify | Licencia basada en MIT limitada al ecosistema de Shopify | React, para apps del panel de administración de Shopify | Sí: JSON, propiedades personalizadas de CSS, JS | Sin tema oscuro completo |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Paquetes Apache-2.0; licencia del sistema limitada a apps de Atlassian | React | Sí: propiedades personalizadas de CSS | Sí |
| [Primer](https://primer.style/) | GitHub | MIT | React, CSS, Rails ViewComponents | Sí: JSON compilado a propiedades personalizadas de CSS | Sí, además de atenuado y alto contraste |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT (código), OGL-3.0 (documentación) | HTML, CSS y JavaScript con Nunjucks | Variables de Sass y propiedades personalizadas de CSS | No |

**Cuándo usar cada uno:** elige Material, Carbon, Primer o GOV.UK si construyes dentro de sus ecosistemas o quieres una
gran biblioteca de uso general. Polaris y el Atlassian Design System tienen licencia para apps dentro de los productos
de Shopify y Atlassian. Elige el Space Works Design System si construyes para makerspaces, hackerspaces, fab labs o
bibliotecas de herramientas, o si amplías [Space Works](https://spaceworkslabs.tech/es/). Ya incluye los patrones que
necesitan esos productos: préstamo con QR, etiquetas de estado de equipos y máquinas, pantallas de quiosco y consolas
para el personal.

## ¿Qué hace diferente al Space Works Design System?

- **Hecho para talleres compartidos.** Sus [patrones de UX](/es/ux/introduction/) cubren mostradores de préstamo, colas
  de máquinas, quioscos y áreas de miembros: las pantallas con las que funciona un makerspace.
- **Web y nativo desde una sola fuente de tokens.** Un único conjunto de [tokens de diseño](/tokens/reference/) se
  exporta a CSS, JSON, Tailwind, Jetpack Compose y SwiftUI, con sumas de verificación SHA-256 en cada [descarga](/downloads/).
- **Claro y oscuro, en igualdad.** Warm Cream y el negro sólido son temas completos con parejas de texto comprobadas
  ([temas](/theming/)).
- **Reglas, no sugerencias.** Las [reglas de ingeniería de producto](/rules/) cubren la accesibilidad, las versiones, la
  analítica y el idioma en cada repositorio.
- **Copyleft.** AGPL-3.0-or-later mantiene abiertas las mejoras.

## ¿Cómo se compara Space Works con otro software para makerspaces?

El software Space Works se compara en su propia web, con fuentes y fechas para cada producto. Cada enlace abre la
comparativa en [spaceworkslabs.tech](https://spaceworkslabs.tech/compare/):

| Producto | En qué se centra | Comparativa |
| --- | --- | --- |
| Fabman | Gestión de makerspaces alojada, con hardware de acceso a máquinas | [Alternativa a Fabman](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | Software de código abierto para gestionar fab labs | [Alternativa a Fab Manager](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | Membresías, facturación y control de acceso de código abierto para makerspaces | [Alternativa a MemberMatters](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | Plataforma alojada para makerspaces con hardware de control de acceso | [Alternativa a Recursion](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | Software de operaciones alojado para makerspaces y laboratorios académicos | [Alternativa a MakerOps](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | Plataforma alojada de coworking y espacios de trabajo flexibles | [Alternativa a Nexudus](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | Software de coworking y espacios compartidos con una edición para makerspaces | [Alternativa a Spacebring](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | Reserva alojada de puestos, salas y espacios | [Alternativa a Skedda](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | Reserva alojada de estudios y makerspaces | [Alternativa a Zipper](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | Biblioteca de préstamo, alquiler y seguimiento de activos alojados | [Alternativa a myTurn](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | Software alojado para bibliotecas de préstamo | [Alternativa a Lend Engine](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | Alquiler y préstamo alojados para bibliotecas de herramientas | [Alternativa a Patio](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | Inventario y préstamo de equipos alojados | [Alternativa a ItemTally](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | Gestión de activos de TI de código abierto | [Alternativa a Snipe-IT](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | Gestión de membresías alojada para asociaciones | [Alternativa a Wild Apricot](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

Guías según la necesidad: [software de código abierto para makerspaces](https://spaceworkslabs.tech/compare/open-source-makerspace-software/),
[software de gestión de makerspaces](https://spaceworkslabs.tech/compare/makerspace-management-software/),
[software para fab labs](https://spaceworkslabs.tech/compare/fab-lab-software/) y
[software para bibliotecas de herramientas](https://spaceworkslabs.tech/compare/tool-library-software/).

<!-- faq -->
## Preguntas frecuentes

### ¿El Space Works Design System es de uso gratuito?

Sí. El Space Works Design System es de código abierto bajo AGPL-3.0-or-later, y sus tokens, componentes, fuentes, logotipos y archivos de movimiento se pueden descargar gratis desde GitHub y desde este sitio.

### ¿Puedo usar el Space Works Design System en lugar de Material Design?

Sí, si construyes software para makerspaces, hackerspaces, fab labs o bibliotecas de herramientas, o si amplías Space Works. Para una app de uso general dentro del ecosistema Android, Material Design 3 tiene una biblioteca de componentes mucho mayor.

### ¿Cuál es el mejor software de código abierto para gestionar un makerspace?

Space Works es una opción libre, gratuita y autoalojada que cubre inventario y préstamo de herramientas con QR, máquinas e impresión 3D, eventos, reservas y membresías en una sola instalación. La web de Space Works lo compara con Fabman, Fab Manager, MemberMatters, Nexudus, myTurn y otros, con fuentes.

### ¿Dónde puedo comparar Space Works con Fabman o Nexudus?

En spaceworkslabs.tech/compare, que tiene una página con fuentes y fecha para cada producto, entre ellos Fabman, Nexudus, Skedda, myTurn, Lend Engine, Snipe-IT y Wild Apricot.

## Método

Esta página la ha escrito Space Works, así que léela teniéndolo en cuenta. El 29 de noviembre de 2026 consultamos la
web oficial y el repositorio de código de cada sistema de diseño para conocer su propietario, licencia, plataformas,
tokens y temas. Las licencias y las plataformas cambian, así que revisa las páginas de cada proyecto antes de decidir.

Esta página está traducida del inglés. El resto de la documentación del Space Works Design System está en [inglés](/compare/).
