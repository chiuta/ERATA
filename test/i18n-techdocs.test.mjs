// Paritate structurală pentru documentele tehnice traduse (docs/l10n/<cod>/<DOC>.md) față de originalul englez.
// LANGS=uk,tr DOCS=PRIVACY,SAFARI node --test test/i18n-techdocs.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { DOCS, barFor } from '../scripts/doc-bars.mjs';

const root = new URL('../', import.meta.url);
const all = JSON.parse(readFileSync(new URL('scripts/languages.json', root), 'utf8'));
const onlyL = process.env.LANGS ? process.env.LANGS.split(',') : null;
const onlyD = process.env.DOCS ? process.env.DOCS.split(',') : null;
const strip = s => s.split('\n').filter(x => !/^<\/?div[^>]*>$/.test(x.trim())).join('\n');
const heads = s => s.split('\n').filter(x => /^#{1,4} /.test(x)).map(x => x.match(/^#+/)[0]);
const fences = s => (s.match(/```[a-z]*\n[\s\S]*?```/g) || []).map(b => b.split('\n').map(x => x.replace(/\s+#.*$/, '')).filter(x => x.trim() && !x.trim().startsWith('#')).join('\n'));
const urls = s => [...s.matchAll(/https?:\/\/[^\s)>`]+/g)].map(m => m[0].replace(/[.,;:]+$/, '')).sort();
const codes = s => [...new Set([...s.replace(/```[\s\S]*?```/g, '').matchAll(/`([^`\n]+)`/g)].map(m => m[1]))].sort();
const items = s => s.split('\n').filter(x => /^\s*(-|\d+\.) /.test(x)).length;

for (const doc of Object.keys(DOCS).filter(d => !onlyD || onlyD.includes(d))) {
  const en = readFileSync(new URL(DOCS[doc], root), 'utf8');
  for (const l of all.filter(l => l.code !== 'en' && (!onlyL || onlyL.includes(l.code)))) {
    const rel = `docs/l10n/${l.code}/${doc}.md`;
    test(`${doc} ${l.code}: structură identică cu engleza`, () => {
      assert.ok(existsSync(new URL(rel, root)), `lipsește ${rel}`);
      const md = strip(readFileSync(new URL(rel, root), 'utf8'));
      const ne = md.split('\n').filter(x => x.trim());
      assert.match(ne[0], /^# \S/, 'titlul e primul');
      assert.equal(ne[1], barFor(doc, l.code), 'bara de limbi sub titlu (rulează node scripts/doc-bars.mjs)');
      assert.deepEqual(heads(md), heads(en), 'titluri');
      assert.deepEqual(fences(md), fences(en), 'blocuri de cod');
      assert.deepEqual(urls(md), urls(en), 'URL-uri');
      assert.deepEqual(codes(md), codes(en), 'fragmente `cod`');
      assert.equal(items(md), items(en), 'elemente de listă');
      assert.ok(md.length > en.length * 0.5, 'traducere completă');
      assert.doesNotMatch(md, /patreon|CNRED/i);
    });
  }
}
