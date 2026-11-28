# yi — proveniență

- Sursă: https://github.com/alephreish/hunspell-yi, HEAD `9f537e5a46caf571c91d86e8a3cf5d0f4ac77192` (2022-02-25, README);
  **ultima modificare a dicționarului în amonte: 2017-05-11** (`0b749e7`, „A pair of verbs”). Licență: GPL-3.0.
- 107 937 de forme (listă simplă, fără reguli de afixe), ortografie unificată după „כלל־תקנות פון יידישן אויסלייג”:
  fără rafe (פ, nu פֿ), fără ligaturi (וו, יי, וי), fără hiriq/pasekh sub yud (יידיש, מיין), dar cu אַ, אָ, פּ.
- Modificarea noastră: bloc `ICONV` (25 de reguli) care aduce scrierea YIVO la ortografia listei
  (װ→וו, ױ→וי, ײ/ײַ/ייַ→יי, יִ→י, פֿ→פ, בֿ→ב, וּ→ו, כּ→כ, תּ→ת, שׂ→ש, formele precompuse U+FB1D…FB4E, ' → ׳, " → ״).
  Fără el un text YIVO obișnuit e respins masiv. Consecință: sunt acceptate ambele ortografii, deci greșelile care țin
  doar de aceste semne (rafe, hiriq, pasekh la ײַ) nu sunt semnalate. Antetul `REP 18` din amonte are de fapt 21 de linii (lăsat ca atare).
- Măsurare (`tests/yi.txt`, text propriu de 207 cuvinte în ortografie YIVO; `tests/yi-typos.txt`):
  fără ICONV 172/207 = 83,1 %; cu ICONV 205/207 = **99,0 %**; 20/20 greșeli respinse.
  README.yi.md (923 de cuvinte ebraice, vocabular tehnic): 87,1 %.
- Alternativă respinsă: hunspell-yi 1.1 (Finkel/McNamara, LGPL/GPL/MPL) — mai veche (lista Finkel e deja inclusă în
  alephreish) și inaccesibilă de aici (SourceForge/Debian blocate; pe GitHub doar împachetări RPM fără tarball: centosupdated,
  openela-main, cygwinports `hunspell-yi`).
