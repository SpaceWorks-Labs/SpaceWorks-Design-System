---
title: 创客空间管理系统：黑客空间与 Fab Lab 管理软件
description: Space Works 是免费开源的创客空间管理软件，适用于创客空间、黑客空间和 Fab Lab：库存、工具借还、设备、活动和会员管理。
---

**创客空间管理软件**把共享工坊、黑客空间、Fab Lab、硬件实验室或工具图书馆的日常运营集中到一处：有哪些设备、
谁可以使用或借用、预约了什么，以及每次交接时发生了什么。**[Space Works](https://spaceworkslabs.tech/zh/)**（也写作 SpaceWorks）是免费、
开源、可自托管的创客空间管理软件。Kerala 第一家黑客空间 [TinkerSpace](/zh/tinkerspace/)
用它来管理库存和设备，而这套设计系统正是 Space Works 的构建基础。

- 官网、功能介绍和安装：[spaceworkslabs.tech](https://spaceworkslabs.tech/zh/)
- 文档：[spaceworkslabs.tech/docs](https://spaceworkslabs.tech/docs/)
- 源代码：[SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks)，AGPL-3.0-or-later

## Space Works 能管理什么？

Space Works 为社区回答四个实际问题：有哪些设备、哪些可用、谁借走了，以及每次交接时发生了什么。各功能区可以按空间单独开启。
完整功能列表见 [Space Works 平台页面](https://spaceworkslabs.tech/platform/)。

| 功能区 | 涵盖内容 |
| --- | --- |
| [库存与工具借还](https://spaceworkslabs.tech/platform/inventory/) | 公开的设备目录，按数量或按单件跟踪物品，借用申请，带照片凭证的扫码借出与归还，盘点和调拨 |
| [设备与 3D 打印](https://spaceworkslabs.tech/platform/machines/) | 设备登记、由工作人员按台授予的设备使用权限、含 3D 打印的任务队列、耗材、使用时段和维护 |
| [活动与黑客松](https://spaceworkslabs.tech/platform/events/) | 活动与系列活动、报名和门票、离线扫码签到、胸牌、证书和黑客松评审 |
| [预约](https://spaceworkslabs.tech/platform/bookings/) | 可预约的房间和资源、预约规则以及公开自助预约 |
| [会员与账户](https://spaceworkslabs.tech/platform/membership/) | 每人一个账户、会员方案与续费、会员卡和工作人员角色 |
| 运营 | 只可追加的审计记录、通知、报表、导出和数据保留 |

## 适合谁使用？

- **黑客空间**：公开的设备目录、有凭证的借用、设备使用权限和活动，由成员自主运营。
- **创客空间**：会员、工具借还、预约和商店集中在一处。
- **Fab Lab**：设备登记、操作员、维护、任务队列和 3D 打印耗材。
- **工具图书馆**：支持扫码借出和归还的借用目录。
- **中小学和高校实验室、硬件初创公司和个人工作室**，只要需要出借设备或共享机器。

一次安装可以服务多个空间，每个空间都有自己的库存、工作人员角色、公开页面、设置和功能区。

## 创客空间、黑客空间、Fab Lab 有什么区别？

- **创客空间**是共享的社区工坊，人们在这里使用自己单独无法拥有的工具和机器。
- **黑客空间**（hackerspace 或 hackspace）是由社区运营、侧重软件和电子的空间，通常开放时间很长，由成员自主管理。
- **Fab Lab**（数字制造实验室）是围绕激光切割机、CNC 铣床和 3D 打印机等数字制造设备建立的创客空间，
  通常遵循 Fab Foundation 的共享设备清单。
- **工具图书馆**出借工具供人带回家使用，就像图书馆出借图书一样。

这四类空间需要的核心能力相同：知道有哪些设备、谁可以使用，以及设备易手时发生了什么。

## Space Works 在哪里使用？

[TinkerSpace](/zh/tinkerspace/) 是非营利组织 [TinkerHub](https://tinkerhub.org/) 在
Kochi 的 Kalamassery 运营的免费 24/7 黑客空间，使用 Space Works 进行**库存、工具借还和设备管理**。Space Works 最早就是在这里
构建和部署的，如今在 TinkerHub Kochi 和 TinkerHub Calicut 的 TinkerSpace 运行，服务 1,000 多名
成员（[TinkerSpace 中的 Space Works](https://spaceworkslabs.tech/tinkerspace/)）。

## Space Works 由谁打造？

Space Works 和这套设计系统由一位创客 [Shaan Shoukath](https://shaans.works/)
（[GitHub](https://github.com/Shaan-Shoukath)）打造，他是 Kochi 的后端工程师和解决方案架构师，也是 Maker Faire Kochi 的核心
组织者。项目由 [SpaceWorks Labs](https://github.com/SpaceWorks-Labs) 公开开发。

## Space Works 如何让每次借用都有据可查？

每次交接都会留下凭证。工作人员通过扫码、拍照和备注办理每一笔借出与归还，只可追加的审计记录会一直保留，
即使图片文件已按数据保留策略过期。公众访客只能看到空间选择公开的内容：看不到存放位置、二维码或他人的借用记录。

## 如何选择创客空间管理软件

请每家供应商演示一位成员从头到尾借用一件工具的完整流程，并检查：

1. **设备**：能否同时跟踪批量库存和单独编号的工具，并让公众看到可用状态？
2. **可追溯**：每一次借出和归还是否都记录了经手人、时间和凭证？
3. **设备与机器**：能否处理设备状态、使用权限、维护和任务队列，包括 3D 打印？
4. **会员与角色**：能否按空间精确地为工作人员分配所需权限？
5. **托管与数据**：能否自行托管并导出数据？
6. **硬件**：你需要门禁锁或设备联锁吗？Space Works 不附带任何门禁硬件；它的
   [联网设备](https://spaceworkslabs.tech/platform/devices/) 功能区提供与厂商无关的 Device Adapter API。

与 Fabman、Fab Manager、MemberMatters、Nexudus、myTurn 等产品的有据可查的对比见
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/)；另请参阅 [Space Works 对比](/zh/compare/)。

## 设计系统在其中扮演什么角色？

每一个 Space Works 界面都使用这套设计系统：一套涵盖颜色、字体、间距和动效的 [设计令牌](/tokens/reference/)、
[组件](/components/)、[UX 设计模式](/zh/ux/introduction/) 和
[产品工程规范](/rules/)。正因如此，网页应用、Android 和 iOS 在浅色与深色主题下外观和行为都保持一致，
并且 [无障碍](/foundations/accessibility/) 是内置的，而不是事后补上。

<!-- faq -->
## 常见问题

### 什么是创客空间管理软件？

创客空间管理软件把共享工坊、黑客空间、Fab Lab、硬件实验室或工具图书馆的日常运营集中到一处：有哪些设备、谁可以使用或借用、预约了什么，以及每次交接时发生了什么。

### 黑客空间用什么软件最好？

Space Works 是免费、开源、可自托管的软件，很适合黑客空间：公开的设备目录、带照片凭证的扫码工具借还、设备使用权限和 3D 打印队列、活动和黑客松，以及会员管理，一次安装全部具备。详情见 spaceworkslabs.tech。

### Space Works 免费吗？

是的。Space Works 基于 AGPL-3.0-or-later 许可证开源，由你自行托管，因此没有许可费用。你只需支付服务器和所接入的外部服务的费用。

### 哪些创客空间在使用 Space Works？

TinkerSpace 是非营利组织 TinkerHub 在 Kerala 的 Kochi 运营的免费 24/7 黑客空间，使用 Space Works 管理库存、工具借还和设备。它在 TinkerHub Kochi 和 TinkerHub Calicut 的 TinkerSpace 运行，服务 1,000 多名成员。

### 一次 Space Works 安装能运营多个创客空间吗？

可以。一次安装可以服务多个空间，每个空间都有自己的库存、工作人员角色、公开页面、设置和功能区。

### Space Works 由谁打造？

Space Works 和 Space Works 设计系统由 Shaan Shoukath 打造，他是 Kochi 的创客和后端工程师，也是 Maker Faire Kochi 的核心组织者。项目由 SpaceWorks Labs 在 GitHub 上公开开发。

### Space Works 能控制门禁锁或设备电源吗？

Space Works 不附带门禁锁或联锁硬件。它以软件方式管理库存、借用、设备、活动和会员，其联网设备功能区提供与厂商无关的 Device Adapter API，供签名适配器使用。

### 设计系统和 Space Works 是什么关系？

Space Works 设计系统提供每一款 Space Works 产品在网页、Android 和 iOS 上使用的令牌、组件、品牌和 UX 规范，让软件在任何地方的外观和行为都保持一致。

## 开始使用

从 [spaceworkslabs.tech](https://spaceworkslabs.tech/#install) 安装 Space Works，然后为你围绕它构建的任何内容
[采用这套设计系统](/adoption/)。

本页译自英文。Space Works 设计系统的其余文档均为英文，请参阅 [English](/makerspace-management/) 原文。
