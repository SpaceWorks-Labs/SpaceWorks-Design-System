---
title: Space Works മറ്റ് ഡിസൈൻ സിസ്റ്റങ്ങളുമായി താരതമ്യം
description: "Space Works Design System, Material, Carbon, Polaris, Atlassian, Primer, GOV.UK എന്നിവയുമായി താരതമ്യം; Space Works സോഫ്റ്റ്‌വെയർ എവിടെ താരതമ്യം ചെയ്യാം."
---

**Space Works Design System** ഒരു കുടുംബം പ്രോഡക്റ്റുകൾക്കായി നിർമ്മിച്ച ഓപ്പൺ സോഴ്സ് ഡിസൈൻ സിസ്റ്റമാണ് (AGPL-3.0-or-later):
സൗജന്യ മേക്കർസ്പേസ്, ഹാക്കർസ്പേസ്, ഫാബ് ലാബ് മാനേജ്മെന്റ് സോഫ്റ്റ്‌വെയറായ [Space Works](https://spaceworkslabs.tech/ml/).
വെബ്, Android, iOS എന്നിവയ്ക്കുള്ള ഡിസൈൻ ടോക്കണുകൾ, തുല്യപ്രാധാന്യമുള്ള ലൈറ്റ്, ഡാർക്ക് തീമുകൾ, പേരുള്ള കമ്പോണന്റുകൾ, ഒരു മോഷൻ കിറ്റ്,
ഓരോ Space Works റിപ്പോസിറ്ററിയും പാലിക്കുന്ന പ്രോഡക്റ്റ് നിയമങ്ങൾ എന്നിവ ഇതിലുണ്ട്. ഈ പേജ് ഇതിനെ അറിയപ്പെടുന്ന ആറ് പൊതു ഡിസൈൻ
സിസ്റ്റങ്ങളുമായി താരതമ്യം ചെയ്യുന്നു; സോഫ്റ്റ്‌വെയറിന്റെ തന്നെ താരതമ്യങ്ങൾക്ക്
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/) കാണുക.

## മറ്റ് ഡിസൈൻ സിസ്റ്റങ്ങളുമായി ഇത് എങ്ങനെ താരതമ്യം ചെയ്യുന്നു?

| ഡിസൈൻ സിസ്റ്റം | ഉടമ | കോഡ് ലൈസൻസ് | പ്ലാറ്റ്ഫോമുകൾ | ഡിസൈൻ ടോക്കണുകൾ | ഡാർക്ക് തീം |
| --- | --- | --- | --- | --- | --- |
| **Space Works Design System** | Space Works | AGPL-3.0-or-later | വെബ് (CSS, Tailwind preset), Android (Compose), iOS (SwiftUI) | CSS custom properties, JSON, ചെക്ക്സമ്മുകളോടെ നേറ്റീവ് എക്സ്പോർട്ടുകൾ | ഉണ്ട്, ലൈറ്റും ഡാർക്കും തുല്യ തീമുകൾ |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android (Jetpack Compose), Flutter; Android Views, വെബ്, iOS ലൈബ്രറികൾ മെയിന്റനൻസ് മോഡിൽ | ഉണ്ട്: reference, system, component ടോക്കണുകൾ | ഉണ്ട് |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React, Web Components | ഉണ്ട്: Sass വേരിയബിളുകളും CSS custom properties-ഉം | ഉണ്ട്: g90, g100 തീമുകൾ |
| [Polaris](https://polaris.shopify.com/) | Shopify | Shopify ഇക്കോസിസ്റ്റത്തിലേക്ക് പരിമിതപ്പെടുത്തിയ MIT അധിഷ്ഠിത ലൈസൻസ് | React, Shopify admin-ലെ ആപ്പുകൾക്കായി | ഉണ്ട്: JSON, CSS custom properties, JS | പൂർണ്ണ ഡാർക്ക് തീം ഇല്ല |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Apache-2.0 പാക്കേജുകൾ; സിസ്റ്റം ലൈസൻസ് Atlassian ആപ്പുകളിലേക്ക് പരിമിതം | React | ഉണ്ട്: CSS custom properties | ഉണ്ട് |
| [Primer](https://primer.style/) | GitHub | MIT | React, CSS, Rails ViewComponents | ഉണ്ട്: CSS custom properties ആയി ബിൽഡ് ചെയ്യുന്ന JSON | ഉണ്ട്, കൂടാതെ dimmed, high-contrast |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT (കോഡ്), OGL-3.0 (ഡോക്സ്) | Nunjucks-നൊപ്പം HTML, CSS, JavaScript | Sass വേരിയബിളുകളും CSS custom properties-ഉം | ഇല്ല |

**ഏത് എപ്പോൾ ഉപയോഗിക്കണം:** Material, Carbon, Primer, GOV.UK എന്നിവയുടെ ഇക്കോസിസ്റ്റങ്ങളിലാണ് നിങ്ങൾ നിർമ്മിക്കുന്നതെങ്കിലോ ഒരു വലിയ
പൊതു ആവശ്യ ലൈബ്രറി വേണമെങ്കിലോ അവ തിരഞ്ഞെടുക്കുക. Polaris-ഉം Atlassian Design System-ഉം Shopify, Atlassian പ്രോഡക്റ്റുകൾക്കുള്ളിലെ
ആപ്പുകൾക്കായാണ് ലൈസൻസ് ചെയ്തിരിക്കുന്നത്. മേക്കർസ്പേസുകൾ, ഹാക്കർസ്പേസുകൾ, ഫാബ് ലാബുകൾ അല്ലെങ്കിൽ ടൂൾ ലൈബ്രറികൾക്കായി നിർമ്മിക്കുകയാണെങ്കിലോ
[Space Works](https://spaceworkslabs.tech/ml/) വിപുലീകരിക്കുകയാണെങ്കിലോ Space Works Design System തിരഞ്ഞെടുക്കുക. ആ പ്രോഡക്റ്റുകൾക്ക് വേണ്ട
പാറ്റേണുകൾ ഇതിൽ ഇപ്പോൾ തന്നെയുണ്ട്: QR ചെക്ക്-ഔട്ട്, ഉപകരണ, മെഷീൻ സ്റ്റാറ്റസ് പില്ലുകൾ, കിയോസ്ക് ഡിസ്പ്ലേകൾ, സ്റ്റാഫ് കൺസോളുകൾ.

## Space Works Design System-നെ വ്യത്യസ്തമാക്കുന്നത് എന്ത്?

- **ഷെയേർഡ് വർക്ക്ഷോപ്പുകൾക്കായി നിർമ്മിച്ചത്.** ഇതിന്റെ [UX പാറ്റേണുകൾ](/ml/ux/introduction/) ലെൻഡിങ് ഡെസ്കുകൾ, മെഷീൻ ക്യൂകൾ, കിയോസ്കുകൾ,
  മെമ്പർ ഏരിയകൾ എന്നിങ്ങനെ ഒരു മേക്കർസ്പേസ് പ്രവർത്തിക്കുന്ന സ്ക്രീനുകൾ ഉൾക്കൊള്ളുന്നു.
- **ഒരേ ടോക്കൺ ഉറവിടത്തിൽ നിന്ന് വെബും നേറ്റീവും.** ഒരൊറ്റ സെറ്റ് [ഡിസൈൻ ടോക്കണുകൾ](/tokens/reference/) CSS, JSON,
  Tailwind, Jetpack Compose, SwiftUI എന്നിവയിലേക്ക് എക്സ്പോർട്ട് ചെയ്യുന്നു; ഓരോ [ഡൗൺലോഡിനും](/downloads/) SHA-256 ചെക്ക്സമ്മുകളുണ്ട്.
- **ലൈറ്റും ഡാർക്കും തുല്യം.** Warm Cream-ഉം കട്ടക്കറുപ്പും പരിശോധിച്ച ടെക്സ്റ്റ് ജോഡികളുള്ള പൂർണ്ണ തീമുകളാണ്
  ([തീമിങ്](/theming/)).
- **നിർദ്ദേശങ്ങളല്ല, നിയമങ്ങൾ.** [പ്രോഡക്റ്റ് എഞ്ചിനീയറിങ് നിയമങ്ങൾ](/rules/) ഓരോ റിപ്പോസിറ്ററിക്കുമായി ആക്സസിബിലിറ്റി, റിലീസുകൾ, അനലിറ്റിക്സ്,
  ഭാഷ എന്നിവ ഉൾക്കൊള്ളുന്നു.
- **കോപ്പിലെഫ്റ്റ്.** AGPL-3.0-or-later മെച്ചപ്പെടുത്തലുകൾ തുറന്നതായി നിലനിർത്തുന്നു.

## മറ്റ് മേക്കർസ്പേസ് സോഫ്റ്റ്‌വെയറുകളുമായി Space Works എങ്ങനെ താരതമ്യം ചെയ്യുന്നു?

Space Works സോഫ്റ്റ്‌വെയർ അതിന്റെ സ്വന്തം വെബ്സൈറ്റിൽ, ഓരോ പ്രോഡക്റ്റിനും ഉറവിടങ്ങളും തീയതികളും സഹിതം താരതമ്യം ചെയ്തിട്ടുണ്ട്. ഓരോ ലിങ്കും
[spaceworkslabs.tech](https://spaceworkslabs.tech/compare/)-ലെ താരതമ്യം തുറക്കുന്നു:

| പ്രോഡക്റ്റ് | ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നത് | താരതമ്യം |
| --- | --- | --- |
| Fabman | മെഷീൻ ആക്സസ് ഹാർഡ്‌വെയറോടെയുള്ള ഹോസ്റ്റഡ് മേക്കർസ്പേസ് മാനേജ്മെന്റ് | [Fabman ബദൽ](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | ഓപ്പൺ സോഴ്സ് ഫാബ് ലാബ് മാനേജ്മെന്റ് സോഫ്റ്റ്‌വെയർ | [Fab Manager ബദൽ](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | മേക്കർസ്പേസുകൾക്കുള്ള ഓപ്പൺ സോഴ്സ് മെമ്പർഷിപ്പ്, ബില്ലിങ്, ആക്സസ് കൺട്രോൾ | [MemberMatters ബദൽ](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | ആക്സസ് കൺട്രോൾ ഹാർഡ്‌വെയറോടെയുള്ള ഹോസ്റ്റഡ് മേക്കർസ്പേസ് പ്ലാറ്റ്ഫോം | [Recursion ബദൽ](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | മേക്കർസ്പേസുകൾക്കും അക്കാദമിക് ലാബുകൾക്കുമുള്ള ഹോസ്റ്റഡ് ഓപ്പറേഷൻസ് സോഫ്റ്റ്‌വെയർ | [MakerOps ബദൽ](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | ഹോസ്റ്റഡ് കോവർക്കിങ്, ഫ്ലെക്സിബിൾ വർക്ക്സ്പേസ് പ്ലാറ്റ്ഫോം | [Nexudus ബദൽ](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | മേക്കർസ്പേസ് എഡിഷനുള്ള കോവർക്കിങ്, ഷെയേർഡ് സ്പേസ് സോഫ്റ്റ്‌വെയർ | [Spacebring ബദൽ](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | ഹോസ്റ്റഡ് ഡെസ്ക്, റൂം, സ്പേസ് ബുക്കിങ് | [Skedda ബദൽ](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | ഹോസ്റ്റഡ് സ്റ്റുഡിയോ, മേക്കർസ്പേസ് ബുക്കിങ് | [Zipper ബദൽ](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | ഹോസ്റ്റഡ് ലെൻഡിങ് ലൈബ്രറി, റെന്റൽ, അസറ്റ് ട്രാക്കിങ് | [myTurn ബദൽ](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | ലെൻഡിങ് ലൈബ്രറികൾക്കുള്ള ഹോസ്റ്റഡ് സോഫ്റ്റ്‌വെയർ | [Lend Engine ബദൽ](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | ടൂൾ ലൈബ്രറികൾക്കുള്ള ഹോസ്റ്റഡ് റെന്റലും ലെൻഡിങ്ങും | [Patio ബദൽ](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | ഹോസ്റ്റഡ് ഇൻവെന്ററിയും ഉപകരണ ചെക്ക്-ഔട്ടും | [ItemTally ബദൽ](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | ഓപ്പൺ സോഴ്സ് IT അസറ്റ് മാനേജ്മെന്റ് | [Snipe-IT ബദൽ](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | അസോസിയേഷനുകൾക്കുള്ള ഹോസ്റ്റഡ് മെമ്പർഷിപ്പ് മാനേജ്മെന്റ് | [Wild Apricot ബദൽ](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

ആവശ്യമനുസരിച്ചുള്ള ഗൈഡുകൾ: [ഓപ്പൺ സോഴ്സ് മേക്കർസ്പേസ് സോഫ്റ്റ്‌വെയർ](https://spaceworkslabs.tech/compare/open-source-makerspace-software/),
[മേക്കർസ്പേസ് മാനേജ്മെന്റ് സോഫ്റ്റ്‌വെയർ](https://spaceworkslabs.tech/compare/makerspace-management-software/),
[ഫാബ് ലാബ് സോഫ്റ്റ്‌വെയർ](https://spaceworkslabs.tech/compare/fab-lab-software/),
[ടൂൾ ലൈബ്രറി സോഫ്റ്റ്‌വെയർ](https://spaceworkslabs.tech/compare/tool-library-software/).

<!-- faq -->
## പതിവ് ചോദ്യങ്ങൾ

### Space Works Design System ഉപയോഗിക്കാൻ സൗജന്യമാണോ?

അതെ. Space Works Design System AGPL-3.0-or-later ലൈസൻസിൽ ഓപ്പൺ സോഴ്സാണ്; ടോക്കണുകൾ, കമ്പോണന്റുകൾ, ഫോണ്ടുകൾ, ലോഗോകൾ, മോഷൻ ഫയലുകൾ എന്നിവ GitHub-ൽ നിന്നും ഈ സൈറ്റിൽ നിന്നും സൗജന്യമായി ഡൗൺലോഡ് ചെയ്യാം.

### Material Design-ന് പകരം Space Works Design System ഉപയോഗിക്കാമോ?

മേക്കർസ്പേസ്, ഹാക്കർസ്പേസ്, ഫാബ് ലാബ് അല്ലെങ്കിൽ ടൂൾ ലൈബ്രറി സോഫ്റ്റ്‌വെയർ നിർമ്മിക്കുകയാണെങ്കിലോ Space Works വിപുലീകരിക്കുകയാണെങ്കിലോ ഉപയോഗിക്കാം. Android ഇക്കോസിസ്റ്റത്തിനുള്ളിലെ ഒരു പൊതു ആവശ്യ ആപ്പിന്, Material Design 3-ന് വളരെ വലിയ കമ്പോണന്റ് ലൈബ്രറിയുണ്ട്.

### ഏറ്റവും നല്ല ഓപ്പൺ സോഴ്സ് മേക്കർസ്പേസ് മാനേജ്മെന്റ് സോഫ്റ്റ്‌വെയർ ഏതാണ്?

ഇൻവെന്ററിയും QR ടൂൾ വായ്പയും, മെഷീനുകളും 3D പ്രിന്റിങ്ങും, ഇവന്റുകൾ, ബുക്കിങ്ങുകൾ, മെമ്പർഷിപ്പുകൾ എന്നിവ ഒരൊറ്റ ഇൻസ്റ്റലേഷനിൽ ഉൾക്കൊള്ളുന്ന സൗജന്യവും ഓപ്പൺ സോഴ്സും സെൽഫ്-ഹോസ്റ്റഡുമായ ഒരു ഓപ്ഷനാണ് Space Works. Space Works വെബ്സൈറ്റ് ഇതിനെ Fabman, Fab Manager, MemberMatters, Nexudus, myTurn തുടങ്ങിയവയുമായി ഉറവിടങ്ങൾ സഹിതം താരതമ്യം ചെയ്യുന്നു.

### Space Works-നെ Fabman-മായോ Nexudus-മായോ എവിടെ താരതമ്യം ചെയ്യാം?

spaceworkslabs.tech/compare-ൽ; Fabman, Nexudus, Skedda, myTurn, Lend Engine, Snipe-IT, Wild Apricot ഉൾപ്പെടെ ഓരോ പ്രോഡക്റ്റിനും ഉറവിടങ്ങളും തീയതിയുമുള്ള ഓരോ പേജ് അവിടെയുണ്ട്.

## രീതി

ഈ പേജ് എഴുതിയത് Space Works ആണ്, അത് മനസ്സിൽ വെച്ച് വായിക്കുക. 2026 നവംബർ 29-ന് ഓരോ ഡിസൈൻ സിസ്റ്റത്തിന്റെയും ഔദ്യോഗിക
വെബ്സൈറ്റും സോഴ്സ് റിപ്പോസിറ്ററിയും അതിന്റെ ഉടമ, ലൈസൻസ്, പ്ലാറ്റ്ഫോമുകൾ, ടോക്കണുകൾ, തീമുകൾ എന്നിവയ്ക്കായി ഞങ്ങൾ വായിച്ചു. ലൈസൻസുകളും പ്ലാറ്റ്ഫോമുകളും മാറാം,
അതിനാൽ തീരുമാനിക്കുന്നതിന് മുമ്പ് ഓരോ പ്രോജക്റ്റിന്റെയും സ്വന്തം പേജുകൾ പരിശോധിക്കുക.

ഈ പേജ് ഇംഗ്ലീഷിൽ നിന്ന് വിവർത്തനം ചെയ്തതാണ്. Space Works Design System ഡോക്യുമെന്റേഷന്റെ ബാക്കി ഭാഗം [ഇംഗ്ലീഷിലാണ്](/compare/).
