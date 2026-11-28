# sq — proveniență

| | principal (`sq.aff`, `sq.dic`) | rezervă (`alt-kelmendi-1.6.4/`) |
|---|---|---|
| Proiect | bgodole/korrektor „Korrektor i gjuhës shqipe” | dicționarul MySpell al lui Luan Kelmendi (shkenca.org) |
| Versiune | 1.26.11, commit `d938b148ebb5b19925fc6acd6c8cf19d2a6829e2` | 1.6.4 (15.07.2011); LibreOffice/dictionaries `sq_AL/`, HEAD `79195b017e6d70151337856c59e7d13d311d6630` |
| Ultima actualizare în amonte | **2026-11-06** | date: 2011-07-15; ultimul commit pe `sq_AL/`: 2021-01-04 (`07fd3137…`, conversie UTF-8) |
| Licență | GPL-3.0 | GPL-2.0-or-later |
| Mărime | 109 685 rădăcini, 6 461 reguli SFX + 58 PFX (`FLAG long`, `FULLSTRIP`); ~1,3 mil. forme | 229 505 intrări, 192 SFX + 8 PFX |

De ce korrektor: este cea mai nouă versiune din amonte cu licență clară (cerința „la zi, 28.11.2026”); Kelmendi 1.6.4
nu a mai fost actualizat din 2011. Fișierele sunt copiate neschimbate (`.aff` are BOM UTF-8, `.dic` are CRLF — motorul
ERATA le citește corect).

Măsurare (tools/dict-extra/measure.mjs, text propriu de 199 de cuvinte `tests/sq.txt`, 20 de greșeli `tests/sq-typos.txt`):
korrektor 198/199 = 99,5 % (respinge „kompjuterët”: norma din 2026 dă pluralul „kompjutera”), 20/20 greșeli respinse;
Kelmendi 199/199 = 100 %, 20/20. Pe README.sq.md (1 149 de cuvinte, cu mulți termeni englezești): 86,0 % față de 85,7 %.

Limitări: lista de cuvinte a korrektor se sprijină pe dicționarele academice (1980, 2006, 2015, 2026) — autorul o
publică sub GPL-3.0; nu am putut verifica independent acordul editorilor acelor dicționare.
Alte surse văzute: nhcrpmsync/gooselinux/centos `hunspell-sq` (împachetări ale aceluiași Kelmendi 1.6.4);
oglinda Chromium `hunspell_dictionaries` (chromium.googlesource.com – inaccesibilă din acest mediu).
