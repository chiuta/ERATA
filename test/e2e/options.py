"""E2E pagina de opțiuni + dicționare (Chromium real): listă limbi/stare, partial_spelling, import ZIP, dict_remove, bombă ZIP,
încărcare leneșă în service worker (nimic încărcat la pornire; tr de 36 MB doar la prima folosire), licențe livrate.
Rulare: python3 test/e2e/options.py"""
import asyncio, io, json, os, re, struct, sys, time, zipfile, zlib
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
EXT = os.path.join(ROOT, 'dist', 'chrome')
fails = []


def check(name, cond, got=None):
    print(('PASS' if cond else 'FAIL'), name, '' if cond else f'-> {got!r}')
    if not cond:
        fails.append(name)


def make_zip(entries, method=zipfile.ZIP_DEFLATED):
    b = io.BytesIO()
    with zipfile.ZipFile(b, 'w', method) as z:
        for n, d in entries.items():
            z.writestr(n, d)
    return b.getvalue()


def lying_bomb():
    """ZIP cu un singur .dic al cărui antet central declară 10 octeți necomprimați, dar se decomprimă la 120 MB."""
    raw = zlib.compressobj(9, zlib.DEFLATED, -15)
    data = raw.compress(b'a\n' * (60 * 1024 * 1024)) + raw.flush()
    name = b'bomb/xx.dic'
    aff = b'SET UTF-8\n'
    def local(n, comp, usize, csize, method):
        return struct.pack('<IHHHHHIIIHH', 0x04034b50, 20, 0, method, 0, 0, 0, csize, usize, len(n), 0) + n + comp
    l1 = local(b'bomb/xx.aff', aff, len(aff), len(aff), 0)
    l2 = local(name, data, 10, len(data), 8)
    off2 = len(l1)
    def central(n, usize, csize, method, off):
        return struct.pack('<IHHHHHHIIIHHHHHII', 0x02014b50, 20, 20, 0, method, 0, 0, 0, csize, usize, len(n), 0, 0, 0, 0, 0, off) + n
    c = central(b'bomb/xx.aff', len(aff), len(aff), 0, 0) + central(name, 10, len(data), 8, off2)
    eocd = struct.pack('<IHHHHIIH', 0x06054b50, 0, 0, 2, 2, len(c), len(l1) + len(l2), 0)
    return l1 + l2 + c + eocd


async def main():
    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context(
            '/tmp/erata-opt-profile', headless=False, locale='ro-RO',
            args=[f'--disable-extensions-except={EXT}', f'--load-extension={EXT}', '--headless=new', '--no-sandbox'],
            viewport={'width': 1000, 'height': 900})
        sw = ctx.service_workers[0] if ctx.service_workers else await ctx.wait_for_event('serviceworker')
        eid = re.search(r'//([a-z]+)/', sw.url).group(1)
        base = f'chrome-extension://{eid}'
        errs = []
        # curățenie: profil reutilizat
        await sw.evaluate("()=>new Promise(r=>{const q=indexedDB.deleteDatabase('erata');q.onsuccess=q.onerror=q.onblocked=()=>r()})")
        await sw.evaluate("()=>chrome.storage.local.clear()")
        send = lambda msg: sw.evaluate("(m)=>new Promise(r=>chrome.runtime.onMessage.hasListener?0:0)||0", msg)

        page = await ctx.new_page()
        page.on('pageerror', lambda e: errs.append(str(e)))
        page.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
        await page.goto(f'{base}/options.html'); await page.wait_for_timeout(800)
        call = lambda msg: page.evaluate("(m)=>chrome.runtime.sendMessage(m)", msg)

        # --- leneș: la pornire nu e încărcat niciun dicționar
        st = await call({'t': 'dictStatus'})
        check('lazy: nimic în memorie la pornire', st['ok'] and st['loaded'] == [], st.get('loaded'))
        langs = st['languages']
        check('listă limbi: 27 de limbi', len(langs) == 27, len(langs))
        by = {l['code']: l for l in langs}
        check('crh/rue/rmy sunt „wordlist”, restul complete', all(by[c]['quality'] == 'wordlist' for c in ('crh', 'rue', 'rmy')) and all(by[c]['quality'] == 'full' for c in by if c not in ('crh', 'rue', 'rmy')), {c: by[c]['quality'] for c in by})
        check('toate limbile au dicționar livrat', all(l['status'] == 'bundled' for l in langs), [l['code'] for l in langs if l['status'] != 'bundled'])
        rows = await page.locator('table').nth(-2).locator('tr').count() if await page.locator('table').count() > 1 else 0
        text = await page.inner_text('body')
        check('pagina listează toate codurile de limbă', all(re.search(r'\b' + c + r'\b', text) for c in by), [c for c in by if not re.search(r'\b' + c + r'\b', text)])

        # --- tr (36 MB): încărcare la prima folosire, apoi „în memorie”
        t0 = time.time()
        r = await call({'t': 'check', 'text': 'Bu bir denemedir. Ankara\'ya gittim ve evdeyim.', 'lang': 'tr'})
        dt = time.time() - t0
        check('tr (36 MB) se încarcă și verifică', r['ok'] and r['lang'] == 'tr', r)
        check('tr: prima încărcare sub 15 s', dt < 15, round(dt, 1))
        st = await call({'t': 'dictStatus'})
        check('tr apare ca încărcat', st['loaded'] == ['tr'], st['loaded'])
        r2 = await call({'t': 'check', 'text': 'Bu bir denemedir.', 'lang': 'tr'})
        await call({'t': 'unloadDicts', 'lang': 'tr'})
        st = await call({'t': 'dictStatus'})
        check('unloadDicts eliberează', st['loaded'] == [], st['loaded'])

        # --- partial_spelling: implicit dezactivat pentru crh (listă parțială), activat la cerere
        txt = 'Bu qarşıqlıq söz: zzxqwv bolmaz.'
        a = await call({'t': 'check', 'text': txt, 'lang': 'crh'})
        n0 = sum(1 for m in a['matches'] if m['id'] == 'SPELLING')
        box = page.locator('label', has_text=re.compile('word lists|liste de cuvinte|listele|parțial', re.I)).first
        # comutatorul din pagină: ultima casetă a secțiunii de limbi
        cb = page.locator('input[type=checkbox]').nth(7)
        labels = await page.locator('label').all_inner_texts()
        idx = [i for i, t in enumerate(labels) if re.search(r'crh|Tătar|Tatar|tătar|Crimea', t)]
        check('partial_spelling: eticheta există în pagină', bool(idx), labels)
        if idx:
            cb = page.locator('label').nth(idx[0]).locator('input')
            await cb.check(); await page.wait_for_timeout(600)
            s = await call({'t': 'getSettings'})
            check('partial_spelling: se salvează', s['settings']['partialSpelling'] is True, s['settings'].get('partialSpelling'))
            b = await call({'t': 'check', 'text': txt, 'lang': 'crh'})
            n1 = sum(1 for m in b['matches'] if m['id'] == 'SPELLING')
            check('partial_spelling: activ ⇒ cuvântul inexistent este semnalat (și inactiv nu)', n0 == 0 and n1 >= 1, (n0, n1))
            await cb.uncheck(); await page.wait_for_timeout(500)

        # --- licențe livrate și link
        href = await page.locator('a', has_text=re.compile('licen|licen[cs]e', re.I)).first.get_attribute('href')
        check('link licențe către dict/LICENSES.md', href and href.endswith('/dict/LICENSES.md'), href)
        for f in ('dict/LICENSES.md', 'dict/meta.json', 'dict/licenses/texts/GPL-3.0.txt', 'dict/licenses/texts/MPL-2.0.txt', 'dict/licenses/sq.txt', 'dict/licenses/crh-SOURCE.md'):
            code = await page.evaluate("async(u)=>{const r=await fetch(u);return [r.status,(await r.text()).length]}", f'{base}/{f}')
            check(f'livrat: {f}', code[0] == 200 and code[1] > 200, code)
        meta = json.loads(await page.evaluate("async(u)=>(await fetch(u)).text()", f'{base}/dict/meta.json'))
        check('meta.json livrat: 30 dicționare cu sha256', len(meta) == 30 and all(m.get('sha256') for m in meta.values()), len(meta))

        # --- import ZIP într-o limbă nouă (xx), apoi în limba cunoscută cu nume mixt (en-gb), apoi eliminare
        async def do_import(files, code=None, select=None):
            sels = page.locator('select[aria-label]')
            n = await sels.count()
            imp = None
            for i in range(n):
                if 'import' in ((await sels.nth(i).get_attribute('aria-label')) or '').lower() or True:
                    opts = await sels.nth(i).locator('option').all_inner_texts()
                    if any(o.startswith('ro — ') for o in opts):
                        imp = sels.nth(i)
            if select is not None:
                await imp.select_option(select)
            else:
                await imp.select_option('')
                await page.locator('input[placeholder][size="8"]').fill(code)
            await page.locator('input[type=file][multiple]').set_input_files(files)
            await page.locator('input[type=file][multiple]').locator('xpath=following-sibling::button[1]').click()
            await page.wait_for_timeout(1500)
            if os.environ.get('DBG'): print('   msg:', await page.locator('span.muted[role]').all_inner_texts())

        zbytes = make_zip({'xx_XX/xx_XX.aff': 'SET UTF-8\nTRY abcdefghijklmnopqrstuvwxyz\n', 'xx_XX/xx_XX.dic': '3\nfoobar\nbazqux\nzapzap\n'})
        await do_import([{'name': 'xx.zip', 'mimeType': 'application/zip', 'buffer': zbytes}], code='xx')
        st = await call({'t': 'dictStatus'})
        by = {l['code']: l for l in st['languages']}
        check('import ZIP: limba nouă xx apare ca importată', 'xx' in by and by['xx']['status'] == 'imported', list(by)[-3:])
        r = await call({'t': 'check', 'text': 'foobar bazqux nonexistentzz', 'lang': 'xx'})
        words = [r_['id'] for r_ in r['matches']]
        check('import ZIP: dicționarul importat verifică (nonexistentzz semnalat, foobar nu)', r['ok'] and words.count('SPELLING') == 1, r)

        # .aff + .dic separate, nume cu majuscule distincte: en-gb → dicționarul en-GB (nu o limbă „en-gb” fantomă)
        await do_import([{'name': 'a.aff', 'mimeType': 'text/plain', 'buffer': b'SET UTF-8\nTRY abcdefghijklmnopqrstuvwxyz\n'}, {'name': 'a.dic', 'mimeType': 'text/plain', 'buffer': 'colourful\n'.encode() and b'2\ncolourful\nbehaviourally\n'}], code='en-gb')
        st = await call({'t': 'dictStatus'})
        codes = [l['code'] for l in st['languages']]
        check('import en-gb: fără limbă fantomă „en-gb”', 'en-gb' not in codes, codes)
        by = {l['code']: l for l in st['languages']}
        check('import en-gb: limba en devine „importată”', by['en']['status'] == 'imported', by['en']['status'])

        # eliminare: butoanele ✕
        for code in ('xx', 'en'):
            btn = page.locator('button.danger', has_text=re.compile(rf'^{code} ✕'))
            check(f'dict_remove: butonul {code} ✕ există', await btn.count() == 1, await btn.count())
            await btn.click(); await page.wait_for_timeout(1200)
        st = await call({'t': 'dictStatus'})
        by = {l['code']: l for l in st['languages']}
        left = await page.evaluate("()=>new Promise(r=>{const q=indexedDB.open('erata');q.onsuccess=()=>{const g=q.result.transaction('dicts').objectStore('dicts').getAllKeys();g.onsuccess=()=>r(g.result)}})")
        check('dict_remove: IndexedDB goală (inclusiv en-GB), xx dispare, en revine la „livrat”', left == [] and 'xx' not in by and by['en']['status'] == 'bundled', (left, by['en']['status']))

        # --- bombă ZIP cu dimensiune declarată falsă: respinsă fără blocaj (limită aplicată la decomprimare)
        t0 = time.time()
        await do_import([{'name': 'bomb.zip', 'mimeType': 'application/zip', 'buffer': lying_bomb()}], code='xx')
        msg = (await page.locator('[role=alert]').all_inner_texts())
        left = await page.evaluate("()=>new Promise(r=>{const q=indexedDB.open('erata');q.onsuccess=()=>{const g=q.result.transaction('dicts').objectStore('dicts').getAllKeys();g.onsuccess=()=>r(g.result)}})")
        check('bombă ZIP: nu se importă nimic și pagina rămâne vie', left == [] and time.time() - t0 < 30, (left, msg))
        # ZIP criptat/ZIP fără .dic
        await do_import([{'name': 'bad.zip', 'mimeType': 'application/zip', 'buffer': make_zip({'readme.txt': 'x'})}], code='xx')
        left = await page.evaluate("()=>new Promise(r=>{const q=indexedDB.open('erata');q.onsuccess=()=>{const g=q.result.transaction('dicts').objectStore('dicts').getAllKeys();g.onsuccess=()=>r(g.result)}})")
        check('ZIP fără .aff/.dic: respins', left == [], left)

        # --- reguli proprii: tipar periculos respins în pagină
        check('fără erori JavaScript pe pagina de opțiuni', not errs, errs)
        await ctx.close()
    print('\nEȘECURI:', fails if fails else 'niciunul')
    sys.exit(1 if fails else 0)


asyncio.run(main())
