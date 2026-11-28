"""E2E pagina de opțiuni + dicționare (Chromium real): listă limbi/stare, partial_spelling, import ZIP, dict_remove, bombă ZIP,
încărcare leneșă în service worker (nimic încărcat la pornire; tr de 36 MB doar la prima folosire), licențe livrate.
Rulare: python3 test/e2e/options.py"""
import shutil, asyncio, io, json, os, re, struct, sys, time, zipfile, zlib
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
EXT = os.environ.get('ERATA_EXT') or os.path.join(ROOT, 'dist', 'chrome')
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
        shutil.rmtree('/tmp/erata-opt-profile', ignore_errors=True)  # profil proaspăt: Chromium păstrează în profil o copie a service worker-ului și ar rula un background.js vechi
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

        # ===================== audit adversarial: controalele paginii de opțiuni =====================
        async def reopen():
            await page.reload(); await page.wait_for_timeout(700)
        async def active_info():
            return await page.evaluate("()=>{const a=document.activeElement;return {id:a.id,tag:a.tagName,inList:!!a.closest('[data-list]'),inTable:!!a.closest('table'),cls:a.className,aria:a.getAttribute('aria-label')}}")
        await call({'t': 'setSettings', 'patch': {'disabledRules': ['R_ONE', 'R_TWO', 'R_THREE'], 'disabledSites': ['a.example', 'b.example'], 'ui': 'ro'}}); await reopen()

        # --- fiecare control are nume accesibil (etichetă for/id sau aria-label); tabelele au nume
        unnamed = await page.evaluate("""()=>[...document.querySelectorAll('input,select,textarea')].filter(e=>e.type!=='file'&&!e.hidden&&!(e.labels&&e.labels.length)&&!e.getAttribute('aria-label')).map(e=>e.outerHTML.slice(0,80))""")
        check('opțiuni: toate controalele au etichetă/nume accesibil (inclusiv selecturile și câmpul numeric din grilă)', not unnamed, unnamed)
        check('opțiuni: tabelele au nume accesibil', await page.evaluate("[...document.querySelectorAll('table')].every(t=>t.getAttribute('aria-label'))"))

        # --- ștergerea unui element nu pierde focusul în <body>: rămâne în listă (butonul următor) sau pe titlul secțiunii
        await page.locator('[data-list=rules] button').first.click(); await page.wait_for_timeout(500)
        a = await active_info()
        check('focus: după ștergerea unei reguli dezactivate focusul rămâne în listă', a['inList'] and a['tag'] == 'BUTTON', a)
        for _ in range(2):
            await page.locator('[data-list=rules] button').first.click(); await page.wait_for_timeout(400)
        a = await active_info()
        check('focus: lista de reguli goală — focusul trece pe titlul secțiunii', a['tag'] == 'H2', a)
        await page.locator('[data-list=sites] button').first.click(); await page.wait_for_timeout(500)
        check('focus: după ștergerea unui site focusul rămâne în listă', (await active_info())['inList'])

        # --- schimbarea limbii interfeței: focusul rămâne pe selector; idiș => dir=rtl, fără depășire orizontală
        await page.select_option('#ui-lang', 'yi'); await page.wait_for_timeout(700)
        d = await page.evaluate("()=>[document.documentElement.dir,document.activeElement.id,document.documentElement.scrollWidth<=document.documentElement.clientWidth]")
        check('limbă UI: dir=rtl pentru idiș, focus păstrat pe selector, fără derulare orizontală', d == ['rtl', 'ui-lang', True], d)
        await page.select_option('#ui-lang', 'ro'); await page.wait_for_timeout(500)

        # --- „propoziție lungă”: valoarea afișată = cea salvată (în 15..120)
        num = page.locator('input[type=number]')
        await num.fill('9999'); await num.dispatch_event('change'); await page.wait_for_timeout(400)
        s = await call({'t': 'getSettings'})
        check('propoziție lungă: 9999 → 120 (salvat și afișat)', s['settings']['longSentence'] == 120 and await num.input_value() == '120', (s['settings']['longSentence'], await num.input_value()))
        await num.fill('3'); await num.dispatch_event('change'); await page.wait_for_timeout(400)
        check('propoziție lungă: 3 → 15', (await call({'t': 'getSettings'}))['settings']['longSentence'] == 15 and await num.input_value() == '15')

        # --- reguli proprii: regex invalid / nesigur respinse cu mesaj (role=alert), Enter adaugă, ștergerea mută focusul
        pat = page.locator('input[dir=ltr][placeholder]').first
        for bad in ('(', '[a-', '(a+)+$', '\\'):
            await pat.fill(bad); await pat.press('Enter'); await page.wait_for_timeout(300)
            s = await call({'t': 'getSettings'})
            msg = await page.locator('#rule-err').inner_text()
            check(f'regulă proprie invalidă/nesigură {bad!r}: respinsă cu mesaj, nesalvată', s['settings']['userRules'] == [] and msg.strip() != '' and await pat.get_attribute('aria-invalid') == 'true', (s['settings']['userRules'], msg))
        await pat.fill('\\bteh\\b'); await page.locator('input[placeholder=the]').fill('the'); await pat.press('Enter'); await page.wait_for_timeout(500)
        s = await call({'t': 'getSettings'})
        check('regulă proprie validă: Enter o adaugă; câmpurile se golesc; mesajul dispare', len(s['settings']['userRules']) == 1 and await pat.input_value() == '' and (await page.locator('#rule-err').inner_text()) == '', s['settings']['userRules'])
        await page.locator('table button.danger').first.click(); await page.wait_for_timeout(500)
        a = await active_info()
        check('regulă proprie: după ștergere focusul trece pe câmpul „tipar” (tabelul s-a golit)', a['tag'] == 'INPUT', a)
        # tipar RTL în interfață RTL: dir=ltr pe cod și câmp (nu se amestecă ordinea bidi)
        check('tiparele regex sunt afișate LTR (code/câmp dir=ltr)', await page.evaluate("[...document.querySelectorAll('input[placeholder]')].some(e=>e.dir==='ltr')"))

        # --- dicționarul personal: se salvează și când fila se închide cu focusul în câmp (fără blur)
        await page.locator('textarea').first.fill('cuvantnou1\ncuvantnou2')
        await page.evaluate("()=>dispatchEvent(new Event('pagehide'))")  # simulează închiderea filei (fără blur și înainte de pauza de 800 ms)
        await asyncio.sleep(0.5)
        s = await sw.evaluate("()=>chrome.storage.local.get('settings')")
        check('dicționar personal: salvat la pagehide, fără blur și fără a aștepta pauza de tastare', 'cuvantnou2' in (s['settings'].get('personal') or []), s['settings'].get('personal'))
        page = await ctx.new_page(); page.on('pageerror', lambda e: errs.append(str(e)))
        page.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
        await page.goto(f'{base}/options.html'); await page.wait_for_timeout(700)
        call = lambda msg: page.evaluate("(m)=>chrome.runtime.sendMessage(m)", msg)

        # --- import de setări: fișier ostil (valori de tipuri greșite, __proto__, chei necunoscute, tipar ReDoS) — pagina rămâne vie, starea validată
        hostile = json.dumps({'ui': 'zz', 'enabled': 'yes', 'personal': 'notalist', 'longSentence': 1e9, 'userRules': [{'id': 'X', 'pattern': '(a+)+$', 'flags': 'g', 'replacement': 'b'}], 'categories': 'x', 'disabledSites': [1, {}, 'ok.example'], 'zzz': 1}).replace('"zzz"', '"__proto__": {"polluted": 1}, "zzz"')
        fin = page.locator('input[type=file][accept=".json"]')
        await fin.set_input_files({'name': 's.json', 'mimeType': 'application/json', 'buffer': hostile.encode()}); await page.wait_for_timeout(900)
        s = (await call({'t': 'getSettings'}))['settings']
        okshape = isinstance(s['enabled'], bool) and isinstance(s['personal'], list) and 15 <= s['longSentence'] <= 120 and all(isinstance(x, str) for x in s['disabledSites']) and not any(r.get('pattern') == '(a+)+$' for r in s['userRules']) and s['ui'] in ('ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu') + tuple(['uk', 'tr', 'crh', 'ru', 'sr', 'sk', 'bg', 'hr', 'el', 'yi', 'cs', 'pl', 'hy', 'rue', 'sq', 'mk', 'rmy', 'eo', 'la', 'en'])
        check('import setări ostil: tipuri normalizate, fără ReDoS, fără poluare de prototip', okshape and await page.evaluate("({}).polluted===undefined"), s)
        await fin.set_input_files({'name': 'bad.json', 'mimeType': 'application/json', 'buffer': b'{not json'}); await page.wait_for_timeout(600)
        check('import setări: JSON invalid → mesaj role=alert, pagina vie', await page.locator('#flash[role=alert]').count() == 1 and (await page.locator('#flash').inner_text()).strip() != '')
        await fin.set_input_files({'name': 'arr.json', 'mimeType': 'application/json', 'buffer': b'[1,2,3]'}); await page.wait_for_timeout(500)
        check('import setări: tablou JSON respins', await page.locator('#flash[role=alert]').count() == 1)
        await fin.set_input_files({'name': 'big.json', 'mimeType': 'application/json', 'buffer': b'{"personal":["' + b'a' * (3 * 1024 * 1024) + b'"]}'}); await page.wait_for_timeout(1200)
        check('import setări: fișier de 3 MB respins (plafon 2 MB)', await page.locator('#flash[role=alert]').count() == 1 and 'a' * 1000 not in json.dumps((await call({'t': 'getSettings'}))['settings']['personal']))
        # export → import: dus-întors identic
        async with page.expect_download() as dl:
            await page.locator('button', has_text=re.compile('Export|Exportă', re.I)).first.click()
        path = await (await dl.value).path()
        exported = json.load(open(path))
        check('export: JSON valid cu toate cheile de setări', 'ui' in exported and 'userRules' in exported and 'disabledSites' in exported, list(exported)[:5])

        # --- LLM: endpoint ne-local refuzat cu mesaj (nu dezactivare în tăcere)
        ep = page.locator('input[inputmode=url]')
        llm_cb = ep.locator('xpath=ancestor::div[contains(@class,"grid")][1]/preceding-sibling::label[1]//input')
        await ep.fill('http://evil.example:11434'); await llm_cb.evaluate('e=>e.click()'); await page.wait_for_timeout(800)
        s = (await call({'t': 'getSettings'}))['settings']
        check('LLM: endpoint ne-local ⇒ rămâne dezactivat, cu mesaj de eroare', s['llm']['enabled'] is False and not await llm_cb.is_checked() and await page.locator('#flash[role=alert]').count() == 1, s['llm'])

        # --- import dicționar: dublu clic nu pornește două importuri; butonul se blochează cât durează
        zb = make_zip({'yy_YY/yy_YY.aff': 'SET UTF-8\n', 'yy_YY/yy_YY.dic': '2\nalfa\nbeta\n'})
        sels = page.locator('select')
        for i in range(await sels.count()):
            opts = await sels.nth(i).locator('option').all_inner_texts()
            if any(o.startswith('ro — ') for o in opts):
                await sels.nth(i).select_option('')
        await page.locator('input[placeholder][size="8"]').fill('yy')
        await page.locator('input[type=file][multiple]').set_input_files([{'name': 'yy.zip', 'mimeType': 'application/zip', 'buffer': zb}])
        gob = page.locator('input[type=file][multiple]').locator('xpath=following-sibling::button[1]')
        await gob.dblclick(); await page.wait_for_timeout(1500)
        left = await page.evaluate("()=>new Promise(r=>{const q=indexedDB.open('erata');q.onsuccess=()=>{const g=q.result.transaction('dicts').objectStore('dicts').getAllKeys();g.onsuccess=()=>r(g.result)}})")
        check('import dicționar: dublu clic ⇒ un singur import, butonul reactivat după', left == ['yy'] and not await gob.is_disabled(), (left, await gob.is_disabled()))
        await page.locator('button.danger', has_text=re.compile(r'^yy ✕')).click(); await page.wait_for_timeout(900)
        a = await active_info()
        check('dict_remove: după ștergere focusul nu se pierde în <body>', a['tag'] != 'BODY', a)

        # --- reguli proprii: tipar periculos respins în pagină
        check('fără erori JavaScript pe pagina de opțiuni', not errs, errs)
        await ctx.close()
    print('\nEȘECURI:', fails if fails else 'niciunul')
    sys.exit(1 if fails else 0)


asyncio.run(main())
