#!/usr/bin/env node
// Evaluarea detecției limbii pe toate limbile: rata pe mărimi de fragment și matricea de confuzie.
//   node test/eval/detect25/run.mjs [--verbose]
// ATENȚIE: fragmentele sunt scrise de autorul motorului; cifrele sunt optimiste.
import { createEngine } from '../lib.mjs';
import { decide } from '../langid.mjs';
import { fragments, LANGS } from './fragments.mjs';

export async function evaluate(engine = createEngine({ maxDicts: 4, maxDictsHard: 8 })) {
  const per = {};
  const confusion = {};
  const short = { n: 0, ok: 0 };
  const long = { n: 0, ok: 0 };
  const errors = [];
  for (const lang of LANGS) {
    per[lang] = { n: 0, ok: 0, n8: 0, ok8: 0, abstain: 0 };
    for (const f of fragments(lang)) {
      const got = await decide(engine, f.text);
      const ok = got === lang;
      per[lang].n++;
      if (ok) per[lang].ok++;
      if (got === null) per[lang].abstain++;
      const b = f.n >= 8 ? long : short;
      b.n++;
      if (ok) b.ok++;
      if (f.n >= 8) {
        per[lang].n8++;
        if (ok) per[lang].ok8++;
      }
      if (!ok) {
        const k = `${lang}→${got ?? '∅'}`;
        confusion[k] = (confusion[k] || 0) + 1;
        errors.push({ lang, got, n: f.n, text: f.text });
      }
    }
  }
  return { per, confusion, short, long, errors };
}

if (process.argv[1] && process.argv[1].endsWith('run.mjs')) {
  const r = await evaluate();
  const pct = (a, n) => (n ? ((100 * a) / n).toFixed(1) + '%' : '-');
  console.log('limbă  fragmente  corect   ≥8 cuvinte  abțineri');
  for (const [l, s] of Object.entries(r.per)) console.log(`${l.padEnd(5)}  ${String(s.n).padStart(4)}     ${pct(s.ok, s.n).padStart(6)}   ${pct(s.ok8, s.n8).padStart(6)}      ${s.abstain}`);
  console.log(`\n3–6 cuvinte: ${pct(r.short.ok, r.short.n)} (${r.short.ok}/${r.short.n});  ≥ 8 cuvinte: ${pct(r.long.ok, r.long.n)} (${r.long.ok}/${r.long.n})`);
  console.log('confuzii (așteptat→obținut; ∅ = abținere):', JSON.stringify(r.confusion));
  if (process.argv.includes('--verbose')) for (const e of r.errors) console.log(`  ${e.lang}→${e.got ?? '∅'} [${e.n}] ${e.text}`);
}
