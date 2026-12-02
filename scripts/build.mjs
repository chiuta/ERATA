// Construiește extensia pentru Chrome/Edge/Opera (service worker) și Firefox (event page).
// Folosește esbuild pentru a împacheta scripturile; copiază dicționarele și resursele statice.
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, copyFileSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { zipDirectory } from './zip.mjs';
import { auditManifest } from './manifest-audit.mjs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ext = resolve(root, 'extension');
const zip = process.argv.includes('--zip');
// ERATA_DIST: dosarul de ieșire (implicit dist/); testele construiesc în dosare temporare
const DIST = process.env.ERATA_DIST ? resolve(process.env.ERATA_DIST) : resolve(root, 'dist');
const base = JSON.parse(readFileSync(resolve(ext, 'manifest.base.json'), 'utf8'));

// dicționarele (toate se livrează în extensie, fiecare sub licența lui: dict/LICENSES.md + dict/licenses/) și indexul regulilor
execFileSync(process.execPath, [resolve(root, 'scripts/fetch-dicts.mjs'), '--verify'], { stdio: 'inherit' });
execFileSync(process.execPath, [resolve(root, 'scripts/gen-rules-index.mjs')], { stdio: 'inherit' });
for (const f of ['LICENSES.md', 'meta.json']) if (!existsSync(resolve(root, 'dict', f))) throw new Error(`lipsește dict/${f}: rulează npm run dicts`);
if (!existsSync(resolve(ext, 'icons/128.png'))) execFileSync('python3', [resolve(root, 'scripts/make-icons.py')], { stdio: 'inherit' });

const ENTRIES = ['background', 'content', 'popup', 'options', 'studio'];
const STATIC = ['popup.html', 'options.html', 'studio.html', 'ui.css'];

// ce din dict/ intră în pachet: doar dicționarele, metadatele și licențele (nimic altceva: fără .DS_Store, schițe, arhive)
const DICT_FILE = /^(?:[A-Za-z0-9_-]+\.(?:aff|dic)|meta\.json|LICENSES\.md|licenses\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+\.(?:txt|md))$/;
const dictFilter = (src) => {
  const rel = src.slice(resolve(root, 'dict').length + 1).split('\\').join('/');
  if (rel === '') return true;
  if (rel.split('/').some((p) => p.startsWith('.'))) return false;
  return lstatSync(src).isDirectory() ? rel === 'licenses' || rel.startsWith('licenses/') : DICT_FILE.test(rel);
};

const targets = {
  chrome: (m) => {
    m.background = { service_worker: 'background.js' };
    m.optional_host_permissions = ['http://127.0.0.1/*', 'http://localhost/*'];
    m.minimum_chrome_version = '120'; // ținta esbuild este chrome120
    return m;
  },
  firefox: (m) => {
    m.background = { scripts: ['background.js'] };
    m.optional_permissions = ['http://127.0.0.1/*', 'http://localhost/*'];
    m.browser_specific_settings = { gecko: { id: 'erata@trom.tf', strict_min_version: '142.0', data_collection_permissions: { required: ['none'] } }, gecko_android: { strict_min_version: '142.0' } };
    return m;
  },
  // Safari 17+ (Web Extension converter): fără câmpuri Firefox/Chrome-specifice; background cu scripts.
  safari: (m) => {
    m.background = { scripts: ['background.js'], persistent: false };
    m.optional_permissions = ['http://127.0.0.1/*', 'http://localhost/*'];
    delete m.homepage_url;
    return m;
  },
};

mkdirSync(DIST, { recursive: true });
for (const [name, patch] of Object.entries(targets)) {
  const out = resolve(DIST, name);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const res = await build({
    metafile: true,
    absWorkingDir: root,
    entryPoints: ENTRIES.map((e) => resolve(ext, `${e}.js`)),
    outdir: out,
    bundle: true,
    format: 'iife',
    target: ['chrome120', 'firefox121', 'safari17'],
    minify: true,
    legalComments: 'none',
    logLevel: 'warning',
  });
  // niciun cod terț în pachet: toate intrările din fișierele JS sunt din depozit, nu din node_modules
  const foreign = Object.keys(res.metafile.inputs).filter((f) => { const a = resolve(root, f); return a.includes('node_modules') || !a.startsWith(root + '/') || /^https?:/.test(f); });
  if (foreign.length) throw new Error(`cod terț în pachet (adăugați-l în NOTICE și revizuiți): ${foreign.join(', ')}`);
  for (const f of STATIC) cpSync(resolve(ext, f), resolve(out, f));
  cpSync(resolve(ext, 'icons'), resolve(out, 'icons'), { recursive: true });
  cpSync(resolve(ext, '_locales'), resolve(out, '_locales'), { recursive: true });
  cpSync(resolve(root, 'dict'), resolve(out, 'dict'), { recursive: true, filter: dictFilter });
  for (const f of ['LICENSE', 'NOTICE']) copyFileSync(resolve(root, f), resolve(out, f)); // licența Apache-2.0 și notificările trebuie să însoțească fiecare copie
  const manifest = patch(structuredClone(base));
  const bad = auditManifest(manifest, name, JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')).version);
  if (bad.length) throw new Error(`manifest ${name} nu respectă politica de permisiuni:\n  ${bad.join('\n  ')}`);
  writeFileSync(resolve(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  if (zip) {
    const file = resolve(DIST, `erata-${base.version}-${name}.zip`);
    rmSync(file, { force: true });
    const buf = zipDirectory(out); // determinist: aceleași surse ⇒ același ZIP, bit cu bit
    writeFileSync(file, buf);
    console.log('→', file, createHash('sha256').update(buf).digest('hex'));
  }
  console.log('build ok:', name);
}
