// FIȘIER GENERAT de scripts/gen-rules-index.mjs (`npm run rules`) — nu îl edita de mână.
// Registrul regulilor per limbă: scanează src/core/rules/<cod>.js după exporturile <cod>Pack și <cod>Rules.
import { bgPack, bgRules } from './bg.js';
import { crhPack, crhRules } from './crh.js';
import { csPack, csRules } from './cs.js';
import { dePack, deRules } from './de.js';
import { elPack, elRules } from './el.js';
import { enPack, enRules } from './en.js';
import { eoPack, eoRules } from './eo.js';
import { esPack, esRules } from './es.js';
import { frPack, frRules } from './fr.js';
import { hrPack, hrRules } from './hr.js';
import { huPack, huRules } from './hu.js';
import { hyPack, hyRules } from './hy.js';
import { itPack, itRules } from './it.js';
import { laPack, laRules } from './la.js';
import { mkPack, mkRules } from './mk.js';
import { plPack, plRules } from './pl.js';
import { ptPack, ptRules } from './pt.js';
import { rmyPack, rmyRules } from './rmy.js';
import { roPack, roRules } from './ro.js';
import { ruPack, ruRules } from './ru.js';
import { ruePack, rueRules } from './rue.js';
import { skPack, skRules } from './sk.js';
import { sqPack, sqRules } from './sq.js';
import { srPack, srRules } from './sr.js';
import { trPack, trRules } from './tr.js';
import { ukPack, ukRules } from './uk.js';
import { yiPack, yiRules } from './yi.js';

/** @type {Record<string, {pack: object, rules: object[]}>} */
export const RULE_PACKS = {
  bg: { pack: bgPack, rules: bgRules },
  crh: { pack: crhPack, rules: crhRules },
  cs: { pack: csPack, rules: csRules },
  de: { pack: dePack, rules: deRules },
  el: { pack: elPack, rules: elRules },
  en: { pack: enPack, rules: enRules },
  eo: { pack: eoPack, rules: eoRules },
  es: { pack: esPack, rules: esRules },
  fr: { pack: frPack, rules: frRules },
  hr: { pack: hrPack, rules: hrRules },
  hu: { pack: huPack, rules: huRules },
  hy: { pack: hyPack, rules: hyRules },
  it: { pack: itPack, rules: itRules },
  la: { pack: laPack, rules: laRules },
  mk: { pack: mkPack, rules: mkRules },
  pl: { pack: plPack, rules: plRules },
  pt: { pack: ptPack, rules: ptRules },
  rmy: { pack: rmyPack, rules: rmyRules },
  ro: { pack: roPack, rules: roRules },
  ru: { pack: ruPack, rules: ruRules },
  rue: { pack: ruePack, rules: rueRules },
  sk: { pack: skPack, rules: skRules },
  sq: { pack: sqPack, rules: sqRules },
  sr: { pack: srPack, rules: srRules },
  tr: { pack: trPack, rules: trRules },
  uk: { pack: ukPack, rules: ukRules },
  yi: { pack: yiPack, rules: yiRules },
};
