// Politica de manifest (permisiuni minime). Folosită de build (eșuează la abatere) și de teste.
const ALLOWED_PERMISSIONS = ['storage', 'activeTab'];
const ALLOWED_OPTIONAL_HOSTS = ['http://127.0.0.1/*', 'http://localhost/*']; // doar LLM-ul local opțional, cerut de utilizator
// singura origine externă din CSP, numai în connect-src: butonul „Caută versiune nouă” din popup (src/core/update.js)
const UPDATE_ORIGIN = 'https://api.github.com';
const FORBIDDEN_KEYS = ['host_permissions', 'web_accessible_resources', 'externally_connectable', 'devtools_page', 'chrome_url_overrides', 'declarative_net_request', 'update_url', 'key', 'content_security_policy_unsafe', 'sandbox', 'incognito_override', 'sidebar_action', 'omnibox', 'search_provider', 'chrome_settings_overrides', 'user_scripts'];

/** @returns {string[]} lista abaterilor (goală = conform) */
export function auditManifest(m, target, version) {
  const bad = [];
  if (m.manifest_version !== 3) bad.push('manifest_version ≠ 3');
  if (version && m.version !== version) bad.push(`version ${m.version} ≠ ${version}`);
  for (const k of FORBIDDEN_KEYS) if (k in m) bad.push(`cheie interzisă: ${k}`);
  for (const p of m.permissions || []) if (!ALLOWED_PERMISSIONS.includes(p)) bad.push(`permisiune neașteptată: ${p}`);
  const opt = [...(m.optional_permissions || []), ...(m.optional_host_permissions || [])];
  for (const p of opt) if (!ALLOWED_OPTIONAL_HOSTS.includes(p)) bad.push(`permisiune opțională neașteptată: ${p}`);
  const cs = m.content_security_policy?.extension_pages;
  if (typeof m.content_security_policy === 'string' || !cs) bad.push('lipsește content_security_policy.extension_pages');
  else {
    const d = Object.fromEntries(cs.split(';').map((x) => x.trim()).filter(Boolean).map((x) => [x.split(/\s+/)[0], x.split(/\s+/).slice(1)]));
    if (JSON.stringify(d['script-src']) !== '["\'self\'"]') bad.push(`script-src ≠ 'self': ${d['script-src']}`);
    if (JSON.stringify(d['object-src']) !== '["\'none\'"]') bad.push('object-src ≠ none');
    if (JSON.stringify(d['default-src']) !== '["\'none\'"]') bad.push('default-src ≠ none');
    if (JSON.stringify(d['base-uri']) !== '["\'none\'"]') bad.push('base-uri ≠ none');
    if (JSON.stringify(d['form-action']) !== '["\'none\'"]') bad.push('form-action ≠ none');
    // originea de actualizare se ignoră doar ca token întreg din connect-src; oriunde altundeva rămâne abatere
    const scan = cs.replace(/(^|;)(\s*connect-src\s[^;]*)/g, (_, sep, dir) => sep + dir.split(' ').filter((v) => v !== UPDATE_ORIGIN).join(' '));
    if (/unsafe-eval|unsafe-hashes|\bdata:|\bblob:|\bhttps?:\/\/(?!127\.0\.0\.1:\*|localhost:\*)|\bwss?:|\bfilesystem:|https:|\*\./.test(scan)) bad.push(`CSP prea permisiv: ${cs}`);
    for (const k of ['script-src', 'style-src', 'img-src', 'font-src']) if ((d[k] || []).some((v) => v !== "'self'" && v !== "'unsafe-inline'")) bad.push(`${k} cu surse neașteptate`);
    if ((d['script-src'] || []).includes("'unsafe-inline'")) bad.push('script-src permite inline');
    if ((d['connect-src'] || []).some((v) => !["'self'", 'http://127.0.0.1:*', 'http://localhost:*', UPDATE_ORIGIN].includes(v))) bad.push('connect-src în afara localhost și api.github.com');
  }
  const cscripts = m.content_scripts || [];
  if (cscripts.length !== 1) bad.push(`content_scripts: ${cscripts.length} intrări (așteptat 1)`);
  for (const c of cscripts) {
    if (JSON.stringify(c.js) !== '["content.js"]') bad.push(`content script neașteptat: ${c.js}`);
    if (c.css?.length) bad.push('content script cu CSS');
    if (c.world && c.world !== 'ISOLATED') bad.push(`content script în lumea ${c.world}`);
    if (JSON.stringify(c.matches) !== '["<all_urls>"]') bad.push(`matches ${c.matches}`);
    if (c.run_at !== 'document_idle') bad.push('run_at ≠ document_idle');
  }
  if (target === 'firefox') {
    const g = m.browser_specific_settings?.gecko;
    if (!g?.id) bad.push('firefox: lipsește gecko.id');
    if (JSON.stringify(g?.data_collection_permissions?.required) !== '["none"]') bad.push('firefox: data_collection_permissions.required ≠ ["none"]');
    if (g?.data_collection_permissions?.optional?.length) bad.push('firefox: colectare opțională de date');
  } else if ('browser_specific_settings' in m) bad.push(`${target}: browser_specific_settings în afara Firefox`);
  if (target === 'chrome' && !m.minimum_chrome_version) bad.push('chrome: lipsește minimum_chrome_version');
  return bad;
}
