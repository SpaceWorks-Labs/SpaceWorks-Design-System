---
title: Space Works 设计系统与其他设计系统对比
description: Space Works 设计系统与 Material、Carbon、Polaris、Atlassian、Primer 和 GOV.UK 的对比，以及在哪里比较 Space Works 创客空间管理软件。
---

**Space Works 设计系统**是一套开源设计系统（AGPL-3.0-or-later），专为一个产品家族打造：
[Space Works](https://spaceworkslabs.tech/zh/)，一款免费的创客空间、黑客空间和 Fab Lab 管理软件。
它提供面向网页、Android 和 iOS 的设计令牌、同等完整的浅色与深色两套主题、命名组件、动效工具包，以及
每个 Space Works 代码仓库都遵循的产品规范。本页将它与六套知名的公开设计系统进行对比，
软件本身的对比请见 [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/)。

## 它与其他设计系统相比如何？

| 设计系统 | 所有者 | 代码许可证 | 平台 | 设计令牌 | 深色主题 |
| --- | --- | --- | --- | --- | --- |
| **Space Works 设计系统** | Space Works | AGPL-3.0-or-later | 网页（CSS、Tailwind 预设）、Android（Compose）、iOS（SwiftUI） | CSS 自定义属性、JSON 以及附校验和的原生导出 | 有，浅色与深色是同等的主题 |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android（Jetpack Compose）、Flutter；Android Views、网页和 iOS 库处于维护模式 | 有：参考令牌、系统令牌和组件令牌 | 有 |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React、Web Components | 有：Sass 变量和 CSS 自定义属性 | 有：g90 和 g100 主题 |
| [Polaris](https://polaris.shopify.com/) | Shopify | 基于 MIT、仅限 Shopify 生态使用的许可证 | React，用于 Shopify 后台中的应用 | 有：JSON、CSS 自定义属性、JS | 没有完整的深色主题 |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | 软件包为 Apache-2.0；系统许可证仅限 Atlassian 应用 | React | 有：CSS 自定义属性 | 有 |
| [Primer](https://primer.style/) | GitHub | MIT | React、CSS、Rails ViewComponents | 有：由 JSON 构建为 CSS 自定义属性 | 有，另有柔暗和高对比度主题 |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | 英国政府数字服务局（UK Government Digital Service） | MIT（代码），OGL-3.0（文档） | HTML、CSS 和 JavaScript，配合 Nunjucks | Sass 变量和 CSS 自定义属性 | 没有 |

**如何选择：** 如果你在 Material、Carbon、Primer 或 GOV.UK 的生态中开发，或需要一个大型通用组件库，就选它们。
Polaris 和 Atlassian Design System 的许可证仅适用于 Shopify 和 Atlassian 产品内的应用。如果你在为创客空间、黑客空间、Fab Lab 或工具
图书馆开发软件，或在扩展 [Space Works](https://spaceworkslabs.tech/zh/)，就选 Space Works 设计系统。它已经包含这些产品所需的设计模式：
扫码借出、设备与机器状态标签、自助终端显示和工作人员控制台。

## Space Works 设计系统有何不同？

- **为共享工坊而生。** 它的 [UX 设计模式](/zh/ux/introduction/) 涵盖借还台、设备队列、自助终端
  和成员区域，也就是一家创客空间日常运转所依赖的界面。
- **网页与原生共用一个令牌来源。** 一套 [设计令牌](/tokens/reference/) 可导出为 CSS、JSON、
  Tailwind、Jetpack Compose 和 SwiftUI，每个 [下载](/downloads/) 都附有 SHA-256 校验和。
- **浅色与深色同等重要。** Warm Cream 与纯黑都是完整的主题，文字配对都经过检查
  （[主题](/theming/)）。
- **是规范，不是建议。** [产品工程规范](/rules/) 为每个代码仓库规定了无障碍、发布、数据分析和
  语言要求。
- **Copyleft。** AGPL-3.0-or-later 确保改进始终保持开放。

## Space Works 与其他创客空间软件相比如何？

Space Works 软件的对比在它自己的官网上，每款产品都注明了来源和日期。以下每个链接都会打开
[spaceworkslabs.tech](https://spaceworkslabs.tech/compare/) 上的对比页面：

| 产品 | 侧重点 | 对比 |
| --- | --- | --- |
| Fabman | 托管式创客空间管理，配有设备门禁硬件 | [Fabman 替代方案](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | 开源的 Fab Lab 管理软件 | [Fab Manager 替代方案](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | 面向创客空间的开源会员、计费和门禁管理 | [MemberMatters 替代方案](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | 托管式创客空间平台，配有门禁硬件 | [Recursion 替代方案](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | 面向创客空间和学术实验室的托管式运营软件 | [MakerOps 替代方案](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | 托管式联合办公和灵活办公空间平台 | [Nexudus 替代方案](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | 联合办公和共享空间软件，提供创客空间版本 | [Spacebring 替代方案](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | 托管式工位、会议室和场地预约 | [Skedda 替代方案](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | 托管式工作室和创客空间预约 | [Zipper 替代方案](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | 托管式借用图书馆、租赁和资产跟踪 | [myTurn 替代方案](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | 面向借用图书馆的托管式软件 | [Lend Engine 替代方案](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | 面向工具图书馆的托管式租赁和借用 | [Patio 替代方案](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | 托管式库存和设备借出 | [ItemTally 替代方案](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | 开源 IT 资产管理 | [Snipe-IT 替代方案](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | 面向协会的托管式会员管理 | [Wild Apricot 替代方案](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

按需求分类的指南：[开源创客空间软件](https://spaceworkslabs.tech/compare/open-source-makerspace-software/)、
[创客空间管理软件](https://spaceworkslabs.tech/compare/makerspace-management-software/)、
[Fab Lab 软件](https://spaceworkslabs.tech/compare/fab-lab-software/) 和
[工具图书馆软件](https://spaceworkslabs.tech/compare/tool-library-software/)。

<!-- faq -->
## 常见问题

### Space Works 设计系统可以免费使用吗？

可以。Space Works 设计系统基于 AGPL-3.0-or-later 开源，令牌、组件、字体、标志和动效文件都可以从 GitHub 和本站免费下载。

### 我可以用 Space Works 设计系统代替 Material Design 吗？

如果你在开发创客空间、黑客空间、Fab Lab 或工具图书馆软件，或在扩展 Space Works，那就可以。如果是 Android 生态中的通用应用，Material Design 3 的组件库要大得多。

### 最好的开源创客空间管理软件是什么？

Space Works 是一个免费、开源、可自托管的选择，一次安装即涵盖库存与扫码工具借还、设备与 3D 打印、活动、预约和会员管理。Space Works 官网将它与 Fabman、Fab Manager、MemberMatters、Nexudus、myTurn 等产品进行了有据可查的对比。

### 在哪里可以比较 Space Works 与 Fabman 或 Nexudus？

在 spaceworkslabs.tech/compare，每款产品都有一个注明来源和日期的页面，包括 Fabman、Nexudus、Skedda、myTurn、Lend Engine、Snipe-IT 和 Wild Apricot。

## 方法说明

本页由 Space Works 撰写，阅读时请留意这一点。2026 年 11 月 29 日，我们查阅了每套设计系统的官方网站和源代码仓库，
核对其所有者、许可证、平台、令牌和主题。许可证和平台会变化，做决定前请查看各项目自己的页面。

本页译自英文。Space Works 设计系统的其余文档均为英文，请参阅 [English](/compare/) 原文。
