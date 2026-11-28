// Lanțul de aprovizionare: dependențe npm, fluxuri GitHub Actions, secrete, licențe. Rapid, fără rețea.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const pkg = JSON.parse(read('package.json'));
const lock = JSON.parse(read('package-lock.json'));

test('npm: dependențele sunt la versiuni exacte, iar package-lock.json spune același lucru', () => {
  for (const [k, v] of Object.entries(pkg.devDependencies)) {
    assert.match(v, /^\d+\.\d+\.\d+$/, `${k}@${v} nu este versiune exactă`);
    assert.equal(lock.packages[''].devDependencies[k], v, `${k}: package.json ≠ package-lock.json (rădăcină)`);
    assert.equal(lock.packages[`node_modules/${k}`].version, v, `${k}: versiunea din lock`);
  }
  assert.equal(pkg.dependencies, undefined, 'extensia nu are dependențe de rulare (totul e împachetat din sursa proprie)');
  assert.ok(+pkg.engines.node.replace(/\D*(\d+).*/, '$1') >= 24, 'Node ≥ 24');
});

test('npm: fiecare pachet din lock are sumă de control și vine din registrul npm (fără git/http/file)', () => {
  assert.ok(lock.lockfileVersion >= 3);
  for (const [k, v] of Object.entries(lock.packages)) {
    if (!k) continue;
    assert.match(v.resolved || '', /^https:\/\/registry\.npmjs\.org\//, `${k}: resolved=${v.resolved}`);
    assert.match(v.integrity || '', /^sha512-/, `${k}: integrity`);
    assert.ok(!v.link, `${k}: legătură locală`);
  }
});

test('npm: singurul pachet cu script de instalare este esbuild (cunoscut), iar CI instalează cu --ignore-scripts', () => {
  const withScripts = Object.entries(lock.packages).filter(([k, v]) => k && v.hasInstallScript).map(([k]) => k);
  assert.deepEqual(withScripts, ['node_modules/esbuild']);
  for (const f of readdirSync(resolve(root, '.github/workflows'))) {
    for (const line of read(`.github/workflows/${f}`).split('\n')) if (/\bnpm (ci|install|i)\b/.test(line)) assert.match(line, /--ignore-scripts/, `${f}: ${line.trim()}`);
  }
});

const workflows = readdirSync(resolve(root, '.github/workflows')).filter((f) => /\.ya?ml$/.test(f));
test('GitHub Actions: toate acțiunile sunt fixate pe SHA complet de commit', () => {
  assert.ok(workflows.length >= 2);
  for (const f of workflows) {
    const uses = [...read(`.github/workflows/${f}`).matchAll(/^\s*-?\s*uses:\s*(\S+)/gm)].map((m) => m[1]);
    assert.ok(uses.length > 0, f);
    for (const u of uses) assert.match(u, /^[\w.-]+\/[\w./-]+@[0-9a-f]{40}$/, `${f}: ${u} nu e fixat pe SHA`);
  }
});

test('GitHub Actions: permisiuni minime; scrierea doar în jobul de publicare; fără pull_request_target; fără injecții în run', () => {
  for (const f of workflows) {
    const y = read(`.github/workflows/${f}`);
    assert.match(y, /^permissions:\s*\{\}\s*$/m, `${f}: lipsește „permissions: {}” la nivel de flux`);
    assert.ok(!/pull_request_target/.test(y), `${f}: pull_request_target`);
    assert.ok(!/write-all/.test(y), `${f}: write-all`);
    // fiecare „contents: write” stă într-un job numit „release”; fiecare job are permisiuni explicite
    const jobs = y.slice(y.indexOf('\njobs:') + 6).split(/\n(?=  [\w-]+:[ \t]*\n)/).filter((c) => c.trim());
    assert.ok(jobs.length >= 1, f);
    for (const j of jobs) {
      const name = j.trim().match(/^([\w-]+):/)?.[1];
      assert.ok(/^\s+permissions:\s*$/m.test(j), `${f}/${name}: fără permissions explicite`);
      if (/contents:\s*write/.test(j)) assert.equal(name, 'release', `${f}: ${name} are contents: write`);
      for (const m of j.matchAll(/uses: actions\/checkout@[^\n]*\n((?:\s+(?:with:|[\w-]+:[^\n]*)\n)*)/g)) assert.match(m[1], /persist-credentials:\s*false/, `${f}/${name}: checkout păstrează credențialele`);
    }
    // nicio interpolare de date controlate de atacator (titluri de PR, ramuri, intrări) în fluxuri
    assert.ok(!/\$\{\{\s*(github\.event\.|github\.head_ref|github\.base_ref|inputs\.)/.test(y), `${f}: interpolare nesigură`);
    assert.ok(!/secrets\.(?!GITHUB_TOKEN)/.test(y), `${f}: secrete neașteptate`);
  }
});

test('GitHub Actions: nimic neancorat în CI (npx cu versiune, pip cu ==)', () => {
  for (const f of workflows) {
    const y = read(`.github/workflows/${f}`);
    for (const m of y.matchAll(/npx\s+(?:--yes\s+)?([^\s]+)/g)) assert.match(m[1], /@\d+\.\d+\.\d+$/, `${f}: npx ${m[1]} fără versiune exactă`);
    for (const m of y.matchAll(/pip install\s+([^\n]+)/g)) for (const a of m[1].split(/\s+/).filter((x) => !x.startsWith('-'))) assert.match(a, /==\d/, `${f}: pip ${a} nepinuit`);
  }
  assert.ok(existsSync(resolve(root, '.github/dependabot.yml')), 'dependabot pentru acțiuni și npm');
});

test('release: se publică exact ZIP-urile testate, cu SHA256SUMS', () => {
  const y = read('.github/workflows/ci.yml');
  assert.match(y, /download-artifact@/);
  assert.match(y, /SHA256SUMS/);
  assert.match(y, /ERATA_DIST=\/tmp\/rebuild/, 'pas de reproductibilitate');
});

test('secrete: niciun fișier urmărit de git nu arată a cheie/token/fișier de mediu', () => {
  let files;
  try {
    files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 64 << 20 }).split('\0').filter(Boolean);
  } catch {
    return; // fără git (arhivă sursă)
  }
  const nameBad = files.filter((f) => /(^|\/)(\.env(\..*)?|id_rsa|id_ed25519|.*\.(pem|key|p12|pfx|jks|keystore|crx|xpi|npmrc-auth))$/i.test(f) || /(secret|credential|private[-_]?key)/i.test(f));
  assert.deepEqual(nameBad, []);
  const re = /(ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|gh[ousr]_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[abp]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35}|sk-[A-Za-z0-9]{32,}|npm_[A-Za-z0-9]{36})/;
  for (const f of files) {
    if (/^(dict|dict-extra|docs\/l10n|node_modules)\//.test(f) || /\.(png|ico|zip|gz|dic|aff|woff2?)$/.test(f)) continue;
    let t;
    try { t = readFileSync(resolve(root, f), 'utf8'); } catch { continue; }
    assert.ok(!re.test(t), `secret probabil în ${f}`);
  }
});

test('.gitignore: acoperă chei, fișiere de mediu, arhive și rezultate de construcție', () => {
  const g = read('.gitignore');
  for (const p of ['node_modules/', 'dist/', '*.zip', '.env', '*.pem', '*.key', '*.crx', '*.xpi']) assert.ok(g.split('\n').includes(p), `lipsește ${p}`);
});
