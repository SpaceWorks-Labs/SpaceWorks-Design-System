---
title: Space Works と他のデザインシステムの比較
description: Space Works デザインシステムを Material、Carbon、Polaris、Atlassian、Primer、GOV.UK と比較。Space Works ソフトウェア自体の比較先も案内します。
---

**Space Works デザインシステム**は、ひとつの製品ファミリーのためにつくられたオープンソースのデザインシステム（AGPL-3.0-or-later）です。
その製品とは、無料のメイカースペース・ハッカースペース・ファブラボ管理ソフト [Space Works](https://spaceworkslabs.tech/ja/) です。
ウェブ、Android、iOS 向けのデザイントークン、対等なライトとダークの2つのテーマ、名前付きコンポーネント、モーションキット、
そしてすべての Space Works リポジトリが従う製品ルールを提供しています。このページでは、よく知られた6つの公開デザインシステムと比較し、
ソフトウェア自体の比較については [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/) を案内します。

## 他のデザインシステムとどう違いますか？

| デザインシステム | 所有者 | コードのライセンス | プラットフォーム | デザイントークン | ダークテーマ |
| --- | --- | --- | --- | --- | --- |
| **Space Works デザインシステム** | Space Works | AGPL-3.0-or-later | ウェブ（CSS、Tailwind プリセット）、Android（Compose）、iOS（SwiftUI） | CSS カスタムプロパティ、JSON、チェックサム付きネイティブ向けエクスポート | あり。ライトとダークは対等なテーマ |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android（Jetpack Compose）、Flutter。Android Views、ウェブ、iOS のライブラリはメンテナンスモード | あり：リファレンス、システム、コンポーネントのトークン | あり |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React、Web Components | あり：Sass 変数と CSS カスタムプロパティ | あり：g90 と g100 テーマ |
| [Polaris](https://polaris.shopify.com/) | Shopify | Shopify エコシステムに限定された MIT ベースのライセンス | React（Shopify 管理画面内のアプリ向け） | あり：JSON、CSS カスタムプロパティ、JS | 完全なダークテーマはなし |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | パッケージは Apache-2.0。システムのライセンスは Atlassian アプリに限定 | React | あり：CSS カスタムプロパティ | あり |
| [Primer](https://primer.style/) | GitHub | MIT | React、CSS、Rails ViewComponents | あり：JSON から CSS カスタムプロパティを生成 | あり。dimmed と高コントラストも |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT（コード）、OGL-3.0（ドキュメント） | HTML、CSS、JavaScript と Nunjucks | Sass 変数と CSS カスタムプロパティ | なし |

**どれを使うべきか：** それぞれのエコシステムでつくる場合や、大規模な汎用ライブラリが欲しい場合は、Material、Carbon、Primer、GOV.UK を選びましょう。
Polaris と Atlassian Design System は、Shopify と Atlassian の製品内で動くアプリ向けのライセンスです。メイカースペース、ハッカースペース、
ファブラボ、工具ライブラリ向けにつくる場合や、[Space Works](https://spaceworkslabs.tech/ja/) を拡張する場合は、Space Works デザインシステムを選びましょう。
QR による貸し出し、機材と機械のステータスピル、キオスク表示、スタッフコンソールなど、そうした製品に必要なパターンがすでに揃っています。

## Space Works デザインシステムは何が違いますか？

- **共有工房のためにつくられている。** [UX パターン](/ja/ux/introduction/)は、貸し出しカウンター、機械のキュー、キオスク、
  会員エリアなど、メイカースペースの運営を支える画面をカバーしています。
- **ひとつのトークンソースからウェブとネイティブへ。** ひとつの[デザイントークン](/tokens/reference/)が CSS、JSON、
  Tailwind、Jetpack Compose、SwiftUI にエクスポートされ、すべての[ダウンロード](/downloads/)に SHA-256 チェックサムが付きます。
- **ライトとダークは対等。** Warm Cream とソリッドブラックは、どちらも検証済みのテキストペアを備えた完全なテーマです
  （[テーマ](/theming/)）。
- **提案ではなくルール。** [製品エンジニアリングのルール](/rules/)は、すべてのリポジトリについてアクセシビリティ、リリース、アナリティクス、
  言語を定めています。
- **コピーレフト。** AGPL-3.0-or-later により、改良はオープンなまま保たれます。

## Space Works ソフトウェアは他のメイカースペース管理ソフトとどう違いますか？

Space Works ソフトウェアは、自身のウェブサイトで、製品ごとに出典と日付を付けて比較されています。各リンクから
[spaceworkslabs.tech](https://spaceworkslabs.tech/compare/) の比較ページが開きます：

| 製品 | 主な用途 | 比較 |
| --- | --- | --- |
| Fabman | 機械アクセス用ハードウェア付きのホスト型メイカースペース管理 | [Fabman の代替](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | オープンソースのファブラボ管理ソフト | [Fab Manager の代替](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | メイカースペース向けのオープンソースの会員、請求、アクセス管理 | [MemberMatters の代替](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | アクセス管理ハードウェア付きのホスト型メイカースペースプラットフォーム | [Recursion の代替](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | メイカースペースと大学のラボ向けのホスト型運用ソフト | [MakerOps の代替](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | ホスト型のコワーキング・フレキシブルワークスペースプラットフォーム | [Nexudus の代替](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | メイカースペース版のあるコワーキング・共有スペース向けソフト | [Spacebring の代替](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | ホスト型のデスク、部屋、スペース予約 | [Skedda の代替](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | ホスト型のスタジオ・メイカースペース予約 | [Zipper の代替](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | ホスト型の貸し出しライブラリ、レンタル、資産管理 | [myTurn の代替](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | 貸し出しライブラリ向けのホスト型ソフト | [Lend Engine の代替](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | 工具ライブラリ向けのホスト型レンタル・貸し出し | [Patio の代替](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | ホスト型の在庫・機材貸し出し管理 | [ItemTally の代替](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | オープンソースの IT 資産管理 | [Snipe-IT の代替](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | 団体向けのホスト型会員管理 | [Wild Apricot の代替](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

目的別ガイド：[オープンソースのメイカースペースソフト](https://spaceworkslabs.tech/compare/open-source-makerspace-software/)、
[メイカースペース管理ソフト](https://spaceworkslabs.tech/compare/makerspace-management-software/)、
[ファブラボ向けソフト](https://spaceworkslabs.tech/compare/fab-lab-software/)、
[工具ライブラリ向けソフト](https://spaceworkslabs.tech/compare/tool-library-software/)。

<!-- faq -->
## よくある質問

### Space Works デザインシステムは無料で使えますか？

はい。Space Works デザインシステムは AGPL-3.0-or-later のオープンソースで、トークン、コンポーネント、フォント、ロゴ、モーションのファイルを GitHub とこのサイトから無料でダウンロードできます。

### Material Design の代わりに Space Works デザインシステムを使えますか？

メイカースペース、ハッカースペース、ファブラボ、工具ライブラリ向けのソフトウェアをつくる場合や、Space Works を拡張する場合は使えます。Android エコシステム内の汎用アプリなら、Material Design 3 のほうがはるかに大きなコンポーネントライブラリを備えています。

### おすすめのオープンソースのメイカースペース管理ソフトは？

Space Works は、在庫と QR による工具の貸し出し、機械と3Dプリント、イベント、予約、会員管理をひとつのインストールでカバーする、無料・オープンソース・セルフホスト型の選択肢です。Space Works のウェブサイトでは、Fabman、Fab Manager、MemberMatters、Nexudus、myTurn などと出典付きで比較しています。

### Space Works を Fabman や Nexudus と比較できる場所は？

spaceworkslabs.tech/compare です。Fabman、Nexudus、Skedda、myTurn、Lend Engine、Snipe-IT、Wild Apricot など、製品ごとに出典と日付の付いたページがあります。

## 方法

このページは Space Works が書いたものなので、その点を念頭に置いてお読みください。2026年11月29日に、各デザインシステムの公式ウェブサイトと
ソースリポジトリで、所有者、ライセンス、プラットフォーム、トークン、テーマを確認しました。ライセンスやプラットフォームは変わることがあるため、
判断の前に各プロジェクト自身のページをご確認ください。

このページは英語から翻訳されています。Space Works デザインシステムのその他のドキュメントは[英語](/compare/)です。
