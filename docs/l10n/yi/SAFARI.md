<div dir="rtl">

# ERATA אויף Safari (נישט געטעסט)

</div>

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · **ייִדיש** · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

<div dir="rtl">

װערסיע: 0.5.0 · לעצטע דערהײַנטיקונג: 28 נאָװעמבער 2026

**װאָרענונג:** דער מחבר האָט נישט געטעסט די Safari־בויונג. זי פֿאָדערט macOS און Xcode.

## בויען
1. בויט די פֿאַרברײטערונג: `npm ci && npm run dicts && npm run build`. דער רעזולטאַט געפֿינט זיך אין `dist/safari`.
2. פֿאַרװאַנדלט זי אין אַן Xcode־פּראָיעקט:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. עפֿנט דעם געשאַפֿענעם Xcode־פּראָיעקט און קלײַבט אויס אַ חתימה־מאַנשאַפֿט (אַן Apple Developer־קאָנטאָ פֿאַר פֿאַרשפּרײטונג; „Sign to Run Locally“ פֿאַר פּערזענלעכן באַניץ).
4. לאָזט לויפֿן די אַפּליקאַציע, דערנאָך עפֿנט Safari → Settings → Extensions (אײַנשטעלונגען → פֿאַרברײטערונגען), שאַלט אײַן ERATA און גיט צוטריט צו װעבזײַטלעך.
5. פֿאַר אַנטװיקלונג: Safari → Develop → „Allow Unsigned Extensions“ (דערלויבן נישט־געחתמעטע פֿאַרברײטערונגען).

## מעגלעכע באַגרענעצונגען
- קלאַװיאַטור־דורכװעגן (`commands`) קענען איגנאָרירט װערן; ניצט אַנשטאָט דעם דאָס אויפֿשפּרינג־פֿענצטער.
- `optional_permissions` פֿאַרן לאָקאַלן איבערשרײַבן (localhost) װערן אפֿשר נישט געשטיצט.
- דער service worker אָדער די הינטערגרונט־זײַט קענען אָפּגעשטעלט װערן מער אַגרעסיװ; די װערטערביכער װערן װידער אָנגעלאָדן װען מע דאַרף.
- נישט באַשטעטיקט: אונטערשטרײַכונגען אין `contenteditable` און אימפּאָרט פֿון װערטערביכער (IndexedDB).

</div>
