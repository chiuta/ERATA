// Verificarea manuală a unei versiuni noi: singura cerere a extensiei către un server din exterior, numai la apăsarea butonului din popup.
// Doar citire (lista de release-uri, apoi, dacă lipsește, etichetele); nu trimite text sau setări, nu descarcă și nu instalează nimic.
export const UPDATE_HOST = 'api.github.com';
export const UPDATE_API = 'https://api.github.com/repos/chiuta/ERATA/';
export const RELEASES_PAGE = 'https://github.com/chiuta/ERATA/releases';

// doar etichete care arată ca versiuni: v1.2.3, 1.2, 1.2.0-alpha.10 (nu „engine-v1”)
const VERSION = /^v?(\d+(?:\.\d+)*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z.-]+)?$/;

export function parseVersion(tag) {
  const m = typeof tag === 'string' ? VERSION.exec(tag) : null;
  return m ? { num: m[1].split('.').map(Number), pre: m[2] ? m[2].split('.') : [], text: tag.replace(/^v/, '') } : null;
}

export function compareVersions(a, b) {
  for (let i = 0; i < Math.max(a.num.length, b.num.length); i++) {
    const d = (a.num[i] ?? 0) - (b.num[i] ?? 0);
    if (d) return Math.sign(d);
  }
  // fără sufix > cu sufix de pre-lansare; apoi identificator cu identificator, cele numerice comparate ca numere
  if (!a.pre.length || !b.pre.length) return Math.sign(b.pre.length - a.pre.length);
  for (let i = 0; i < Math.max(a.pre.length, b.pre.length); i++) {
    const x = a.pre[i];
    const y = b.pre[i];
    if (x === undefined || y === undefined) return x === undefined ? -1 : 1;
    const nx = /^\d+$/.test(x);
    const ny = /^\d+$/.test(y);
    if (nx && ny) {
      if (Number(x) !== Number(y)) return Math.sign(Number(x) - Number(y));
    } else if (nx !== ny) return nx ? -1 : 1;
    else if (x !== y) return x < y ? -1 : 1;
  }
  return 0;
}

export function newest(tags) {
  let best = null;
  for (const tag of tags) {
    const v = parseVersion(tag);
    if (v && (!best || compareVersions(v, best) > 0)) best = v;
  }
  return best;
}

function list(json) {
  if (!Array.isArray(json)) throw new Error('invalid response');
  return json.filter(Boolean);
}
// ciornele se sar; pre-lansările intră
export const fromReleases = (json) => newest(list(json).filter((r) => !r.draft).map((r) => r.tag_name));
export const fromTags = (json) => newest(list(json).map((x) => x.name));

async function getJson(path, signal) {
  const res = await fetch(UPDATE_API + path, { signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  try {
    return await res.json();
  } catch (e) {
    if (e?.name === 'AbortError') throw e;
    throw new Error('invalid response');
  }
}

/** @returns {Promise<{state:'newer'|'latest', version:string} | {state:'offline'} | {state:'error', detail:string}>} */
export async function checkForUpdate(current, timeoutMs = 10000) {
  if (globalThis.navigator?.onLine === false) return { state: 'offline' };
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), timeoutMs);
  try {
    let found = fromReleases(await getJson('releases?per_page=20', ac.signal));
    found ??= fromTags(await getJson('tags?per_page=30', ac.signal));
    if (!found) return { state: 'error', detail: 'no version found' };
    return compareVersions(found, parseVersion(current)) > 0 ? { state: 'newer', version: found.text } : { state: 'latest', version: current };
  } catch (e) {
    if (e?.name === 'AbortError' || e instanceof TypeError) return { state: 'offline' };
    return { state: 'error', detail: e.message };
  } finally {
    clearTimeout(timer);
  }
}
