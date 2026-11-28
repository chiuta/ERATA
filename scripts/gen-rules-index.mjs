// Generează src/core/rules/index.js: registrul regulilor per limbă, din fișierele src/core/rules/<cod>.js.
// Convenție: fiecare fișier exportă `export const <cod>Pack` (opțional) și `export const <cod>Rules` (opțional);
// codurile cu cratimă devin camelCase (sr-latn → srLatnPack). O limbă fără fișier primește doar regulile comune.
//   npm run rules            scrie indexul
//   npm run rules -- --check iese cu 1 dacă indexul de pe disc nu este la zi (folosit de teste)
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../src/core/rules');
const SKIP = new Set(['index', 'util', 'common']);
const ident = (code) => code.replace(/-([a-z0-9])/gi, (_, c) => c.toUpperCase());

export function generate() {
  const codes = readdirSync(dir)
    .filter((f) => /^[a-z]{2,3}(-[a-z0-9]+)?\.js$/i.test(f))
    .map((f) => f.slice(0, -3))
    .filter((c) => !SKIP.has(c))
    .sort();
  const imports = [];
  const entries = [];
  for (const code of codes) {
    const src = readFileSync(resolve(dir, `${code}.js`), 'utf8');
    const id = ident(code);
    const has = (name) => new RegExp(`export\\s+(?:const|let|var|function)\\s+${name}\\b|export\\s*\\{[^}]*\\b${name}\\b[^}]*\\}`).test(src);
    const pack = has(`${id}Pack`) ? `${id}Pack` : null;
    const rules = has(`${id}Rules`) ? `${id}Rules` : null;
    if (!pack && !rules) continue;
    imports.push(`import { ${[pack, rules].filter(Boolean).join(', ')} } from './${code}.js';`);
    entries.push(`  ${/^[a-z]+$/.test(code) ? code : `'${code}'`}: { pack: ${pack || '{}'}, rules: ${rules || '[]'} },`);
  }
  return `// FIȘIER GENERAT de scripts/gen-rules-index.mjs (\`npm run rules\`) — nu îl edita de mână.
// Registrul regulilor per limbă: scanează src/core/rules/<cod>.js după exporturile <cod>Pack și <cod>Rules.
${imports.join('\n')}

/** @type {Record<string, {pack: object, rules: object[]}>} */
export const RULE_PACKS = {
${entries.join('\n')}
};
`;
}

const out = resolve(dir, 'index.js');
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = generate();
  if (process.argv.includes('--check')) {
    if (!existsSync(out) || readFileSync(out, 'utf8') !== text) {
      console.error('src/core/rules/index.js nu este la zi: rulează `npm run rules`.');
      process.exit(1);
    }
  } else {
    writeFileSync(out, text);
    console.log('→ src/core/rules/index.js');
  }
}
