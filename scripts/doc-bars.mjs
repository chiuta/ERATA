// Inserează bara de comutare a limbilor (sub titlu) în documentele traduse: docs/l10n/<cod>/<DOC>.md și originalele englezești.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const langs = JSON.parse(readFileSync(new URL('scripts/languages.json', root), 'utf8'));
export const DOCS = { PRIVACY: 'PRIVACY.md', CLEANROOM: 'CLEANROOM.md', CHANGELOG: 'CHANGELOG.md', COMPARISON: 'docs/COMPARISON.md', SAFARI: 'docs/SAFARI.md' };
const pathOf = (doc, code) => (code === 'en' ? DOCS[doc] : `docs/l10n/${code}/${doc}.md`);
const rel = (from, to) => {
  const a = from.split('/').slice(0, -1), b = to.split('/');
  let i = 0; while (i < a.length && i < b.length - 1 && a[i] === b[i]) i++;
  return '../'.repeat(a.length - i) + b.slice(i).join('/');
};
export function barFor(doc, code) {
  const here = pathOf(doc, code);
  return langs.filter(l => existsSync(new URL(pathOf(doc, l.code), root)))
    .map(l => (l.code === code ? `**${l.name}**` : `[${l.name}](${rel(here, pathOf(doc, l.code))})`)).join(' · ');
}
const BAR = /^(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))( · (\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)))*$/;
if (import.meta.url === `file://${process.argv[1]}`) {
  let n = 0;
  for (const doc of Object.keys(DOCS)) for (const l of langs) {
    const p = new URL(pathOf(doc, l.code), root);
    if (!existsSync(p)) continue;
    const rtl = l.dir === 'rtl';
    let L = readFileSync(p, 'utf8').split('\n').filter(x => !(rtl && /^<\/?div[^>]*>$/.test(x.trim())));
    const ti = L.findIndex(x => x.startsWith('# '));
    if (ti < 0) { console.warn('fără titlu:', pathOf(doc, l.code)); continue; }
    let body = L.slice(ti + 1);
    while (body.length && (!body[0].trim() || BAR.test(body[0].trim()))) body.shift();
    const bar = barFor(doc, l.code);
    const out = rtl
      ? ['<div dir="rtl">', '', L[ti], '', '</div>', '', bar, '', '<div dir="rtl">', '', ...body.join('\n').trimEnd().split('\n'), '', '</div>', '']
      : [L[ti], '', bar, '', ...body];
    writeFileSync(p, out.join('\n')); n++;
  }
  console.log('bare de limbi actualizate în', n, 'documente');
}
