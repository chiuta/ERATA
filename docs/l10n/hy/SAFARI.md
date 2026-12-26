# ERATA-ն Safari-ում (չփորձարկված)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · **Հայերեն** · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Տարբերակ՝ 0.5.2 · Վերջին թարմացում՝ 2026 թ. դեկտեմբերի 26

**Զգուշացում.** Safari-ի կառուցվածքը հեղինակի կողմից չի փորձարկվել։ Այն պահանջում է macOS և Xcode։

## Կառուցում
1. Կառուցեք ընդլայնումը՝ `npm ci && npm run dicts && npm run build`։ Արդյունքը գտնվում է `dist/safari` պանակում։
2. Փոխարկեք այն Xcode նախագծի.

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Բացեք ստեղծված Xcode նախագիծը և ընտրեք ստորագրման թիմ (Apple Developer հաշիվ՝ տարածման համար, «Sign to Run Locally»՝ անձնական օգտագործման համար)։
4. Գործարկեք հավելվածը, ապա բացեք Safari → Settings → Extensions (Կարգավորումներ → Ընդլայնումներ), միացրեք ERATA-ն և տրամադրեք կայքերի հասանելիություն։
5. Մշակման համար՝ Safari → Develop → «Allow Unsigned Extensions» (թույլատրել չստորագրված ընդլայնումները)։

## Հնարավոր սահմանափակումներ
- Ստեղնաշարի դյուրանցումները (`commands`) կարող են անտեսվել. դրանց փոխարեն օգտագործեք ելնող պատուհանը։
- Տեղային վերաշարադրման (localhost) համար `optional_permissions`-ը կարող է չաջակցվել։
- Service worker-ը կամ ֆոնային էջը կարող են ավելի ագրեսիվ կերպով դադարեցվել. բառարանները անհրաժեշտության դեպքում նորից են բեռնվում։
- Չի ստուգվել՝ ընդգծումները `contenteditable`-ում և բառարանի ներմուծումը (IndexedDB)։
