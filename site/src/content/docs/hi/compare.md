---
title: दूसरे डिज़ाइन सिस्टम से Space Works की तुलना
description: "Space Works डिज़ाइन सिस्टम की Material, Carbon, Polaris, Atlassian, Primer और GOV.UK से तुलना, और Space Works मेकरस्पेस सॉफ़्टवेयर की तुलना कहाँ देखें।"
---

**Space Works डिज़ाइन सिस्टम** एक ओपन-सोर्स डिज़ाइन सिस्टम (AGPL-3.0-or-later) है, जो प्रोडक्ट के एक ही परिवार के लिए बना
है: [Space Works](https://spaceworkslabs.tech/hi/), मेकरस्पेस, हैकरस्पेस और फ़ैब लैब के लिए मुफ़्त मैनेजमेंट सॉफ़्टवेयर।
इसमें वेब, Android और iOS के लिए डिज़ाइन टोकन, बराबर की दो लाइट और डार्क थीम, नाम वाले कंपोनेंट, एक मोशन किट और वे
प्रोडक्ट नियम हैं जिनका पालन हर Space Works रिपॉज़िटरी करती है। यह पेज इसकी तुलना छह जाने-माने सार्वजनिक डिज़ाइन सिस्टम
से करता है, और सॉफ़्टवेयर की तुलना के लिए [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/) की ओर
इशारा करता है।

## दूसरे डिज़ाइन सिस्टम से इसकी तुलना कैसी है?

| डिज़ाइन सिस्टम | मालिक | कोड लाइसेंस | प्लैटफ़ॉर्म | डिज़ाइन टोकन | डार्क थीम |
| --- | --- | --- | --- | --- | --- |
| **Space Works डिज़ाइन सिस्टम** | Space Works | AGPL-3.0-or-later | वेब (CSS, Tailwind प्रीसेट), Android (Compose), iOS (SwiftUI) | CSS कस्टम प्रॉपर्टी, JSON और चेकसम के साथ नेटिव एक्सपोर्ट | हाँ, लाइट और डार्क बराबर की थीम हैं |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android (Jetpack Compose), Flutter; Android Views, वेब और iOS लाइब्रेरी मेंटेनेंस मोड में | हाँ: रेफ़रेंस, सिस्टम और कंपोनेंट टोकन | हाँ |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React, Web Components | हाँ: Sass वेरिएबल और CSS कस्टम प्रॉपर्टी | हाँ: g90 और g100 थीम |
| [Polaris](https://polaris.shopify.com/) | Shopify | MIT-आधारित लाइसेंस, Shopify इकोसिस्टम तक सीमित | React, Shopify एडमिन के ऐप के लिए | हाँ: JSON, CSS कस्टम प्रॉपर्टी, JS | पूरी डार्क थीम नहीं |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Apache-2.0 पैकेज; सिस्टम लाइसेंस Atlassian ऐप तक सीमित | React | हाँ: CSS कस्टम प्रॉपर्टी | हाँ |
| [Primer](https://primer.style/) | GitHub | MIT | React, CSS, Rails ViewComponents | हाँ: JSON से CSS कस्टम प्रॉपर्टी बनती हैं | हाँ, साथ में dimmed और high-contrast |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT (कोड), OGL-3.0 (डॉक्स) | Nunjucks के साथ HTML, CSS और JavaScript | Sass वेरिएबल और CSS कस्टम प्रॉपर्टी | नहीं |

**कब कौन-सा चुनें:** अगर आप Material, Carbon, Primer या GOV.UK के इकोसिस्टम में बना रहे हैं या एक बड़ी सामान्य-उद्देश्य
वाली लाइब्रेरी चाहते हैं, तो उन्हें चुनें। Polaris और Atlassian Design System, Shopify और Atlassian प्रोडक्ट के अंदर के ऐप
के लिए लाइसेंस किए गए हैं। अगर आप मेकरस्पेस, हैकरस्पेस, फ़ैब लैब या टूल लाइब्रेरी के लिए बना रहे हैं, या
[Space Works](https://spaceworkslabs.tech/hi/) को आगे बढ़ा रहे हैं, तो Space Works डिज़ाइन सिस्टम चुनें। इसमें वे पैटर्न
पहले से हैं जिनकी ऐसे प्रोडक्ट को ज़रूरत है: QR चेक-आउट, उपकरण और मशीन स्टेटस पिल, कियॉस्क डिस्प्ले और स्टाफ़ कंसोल।

## Space Works डिज़ाइन सिस्टम को अलग क्या बनाता है?

- **साझा वर्कशॉप के लिए बना।** इसके [UX पैटर्न](/hi/ux/introduction/) उधार डेस्क, मशीन कतार, कियॉस्क और सदस्य क्षेत्र
  को कवर करते हैं, यानी वे स्क्रीन जिन पर एक मेकरस्पेस चलता है।
- **एक ही टोकन स्रोत से वेब और नेटिव।** [डिज़ाइन टोकन](/tokens/reference/) का एक सेट CSS, JSON, Tailwind, Jetpack
  Compose और SwiftUI में एक्सपोर्ट होता है, हर [डाउनलोड](/downloads/) पर SHA-256 चेकसम के साथ।
- **लाइट और डार्क बराबर हैं।** Warm Cream और ठोस काला, दोनों जाँची हुई टेक्स्ट जोड़ियों के साथ पूरी थीम हैं
  ([थीमिंग](/theming/))।
- **नियम, सुझाव नहीं।** [प्रोडक्ट इंजीनियरिंग नियम](/rules/) हर रिपॉज़िटरी के लिए एक्सेसिबिलिटी, रिलीज़, एनालिटिक्स और
  भाषा को कवर करते हैं।
- **कॉपीलेफ़्ट।** AGPL-3.0-or-later सुधारों को खुला रखता है।

## दूसरे मेकरस्पेस सॉफ़्टवेयर से Space Works की तुलना कैसी है?

Space Works सॉफ़्टवेयर की तुलना उसकी अपनी वेबसाइट पर है, हर प्रोडक्ट के स्रोत और तारीख़ के साथ। हर लिंक
[spaceworkslabs.tech](https://spaceworkslabs.tech/compare/) पर तुलना खोलता है:

| प्रोडक्ट | किस पर केंद्रित है | तुलना |
| --- | --- | --- |
| Fabman | मशीन एक्सेस हार्डवेयर के साथ होस्टेड मेकरस्पेस मैनेजमेंट | [Fabman का विकल्प](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | ओपन-सोर्स फ़ैब लैब मैनेजमेंट सॉफ़्टवेयर | [Fab Manager का विकल्प](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | मेकरस्पेस के लिए ओपन-सोर्स सदस्यता, बिलिंग और एक्सेस कंट्रोल | [MemberMatters का विकल्प](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | एक्सेस कंट्रोल हार्डवेयर के साथ होस्टेड मेकरस्पेस प्लैटफ़ॉर्म | [Recursion का विकल्प](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | मेकरस्पेस और अकादमिक लैब के लिए होस्टेड ऑपरेशन सॉफ़्टवेयर | [MakerOps का विकल्प](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | होस्टेड कोवर्किंग और फ़्लेक्सिबल वर्कस्पेस प्लैटफ़ॉर्म | [Nexudus का विकल्प](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | मेकरस्पेस एडिशन वाला कोवर्किंग और साझा स्पेस सॉफ़्टवेयर | [Spacebring का विकल्प](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | होस्टेड डेस्क, कमरा और स्पेस बुकिंग | [Skedda का विकल्प](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | होस्टेड स्टूडियो और मेकरस्पेस बुकिंग | [Zipper का विकल्प](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | होस्टेड उधार लाइब्रेरी, किराया और एसेट ट्रैकिंग | [myTurn का विकल्प](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | उधार लाइब्रेरी के लिए होस्टेड सॉफ़्टवेयर | [Lend Engine का विकल्प](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | टूल लाइब्रेरी के लिए होस्टेड किराया और उधार | [Patio का विकल्प](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | होस्टेड इन्वेंटरी और उपकरण चेकआउट | [ItemTally का विकल्प](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | ओपन-सोर्स IT एसेट मैनेजमेंट | [Snipe-IT का विकल्प](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | संघों के लिए होस्टेड सदस्यता प्रबंधन | [Wild Apricot का विकल्प](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

ज़रूरत के हिसाब से गाइड: [ओपन-सोर्स मेकरस्पेस सॉफ़्टवेयर](https://spaceworkslabs.tech/compare/open-source-makerspace-software/),
[मेकरस्पेस मैनेजमेंट सॉफ़्टवेयर](https://spaceworkslabs.tech/compare/makerspace-management-software/),
[फ़ैब लैब सॉफ़्टवेयर](https://spaceworkslabs.tech/compare/fab-lab-software/) और
[टूल लाइब्रेरी सॉफ़्टवेयर](https://spaceworkslabs.tech/compare/tool-library-software/)।

<!-- faq -->
## अक्सर पूछे जाने वाले सवाल

### क्या Space Works डिज़ाइन सिस्टम का इस्तेमाल मुफ़्त है?

हाँ। Space Works डिज़ाइन सिस्टम AGPL-3.0-or-later के तहत ओपन सोर्स है, और टोकन, कंपोनेंट, फ़ॉन्ट, लोगो और मोशन फ़ाइलें GitHub और इस साइट से मुफ़्त डाउनलोड की जा सकती हैं।

### क्या मैं Material Design की जगह Space Works डिज़ाइन सिस्टम इस्तेमाल कर सकता हूँ?

हाँ, अगर आप मेकरस्पेस, हैकरस्पेस, फ़ैब लैब या टूल लाइब्रेरी सॉफ़्टवेयर बना रहे हैं, या Space Works को आगे बढ़ा रहे हैं। Android इकोसिस्टम के अंदर किसी सामान्य-उद्देश्य वाले ऐप के लिए Material Design 3 की कंपोनेंट लाइब्रेरी कहीं ज़्यादा बड़ी है।

### सबसे अच्छा ओपन-सोर्स मेकरस्पेस मैनेजमेंट सॉफ़्टवेयर कौन-सा है?

Space Works एक मुफ़्त, ओपन-सोर्स, सेल्फ़-होस्टेड विकल्प है जो इन्वेंटरी और QR औज़ार उधार, मशीनें और 3D प्रिंटिंग, इवेंट, बुकिंग और सदस्यता को एक इंस्टॉल में कवर करता है। Space Works वेबसाइट स्रोतों के साथ इसकी तुलना Fabman, Fab Manager, MemberMatters, Nexudus, myTurn और दूसरों से करती है।

### Fabman या Nexudus से Space Works की तुलना कहाँ देखूँ?

spaceworkslabs.tech/compare पर, जहाँ हर प्रोडक्ट के लिए स्रोत और तारीख़ वाला पेज है, जिनमें Fabman, Nexudus, Skedda, myTurn, Lend Engine, Snipe-IT और Wild Apricot शामिल हैं।

## तरीक़ा

यह पेज Space Works ने लिखा है, इसलिए इसे यह ध्यान में रखकर पढ़ें। 29 नवंबर 2026 को हमने हर डिज़ाइन सिस्टम की आधिकारिक
वेबसाइट और सोर्स रिपॉज़िटरी से उसका मालिक, लाइसेंस, प्लैटफ़ॉर्म, टोकन और थीम पढ़े। लाइसेंस और प्लैटफ़ॉर्म बदलते रहते
हैं, इसलिए फ़ैसला लेने से पहले हर प्रोजेक्ट के अपने पेज देखें।

यह पेज अंग्रेज़ी से अनुवादित है। Space Works डिज़ाइन सिस्टम का बाक़ी डॉक्यूमेंटेशन अंग्रेज़ी में है: [English](/compare/)।
