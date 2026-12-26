"""Test end-to-end (Chromium): extensia se încarcă, sublinierile și cardul funcționează, Studio corectează."""
import shutil, asyncio, os, re, sys
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
EXT = os.environ.get('ERATA_EXT') or os.path.join(ROOT, 'dist', 'chrome')
PAGE = 'file://' + os.path.join(ROOT, 'test', 'e2e', 'page.html')
fails = []

def check(name, cond, got=None):
    print(('PASS' if cond else 'FAIL'), name, '' if cond else f'-> {got!r}')
    if not cond: fails.append(name)

async def main():
    async with async_playwright() as p:
        shutil.rmtree('/tmp/erata-e2e-profile', ignore_errors=True)  # profil proaspăt: Chromium păstrează în profil o copie a service worker-ului și ar rula un background.js vechi
        ctx = await p.chromium.launch_persistent_context(
            '/tmp/erata-e2e-profile', headless=False, locale='ro-RO',
            args=[f'--disable-extensions-except={EXT}', f'--load-extension={EXT}', '--headless=new', '--no-sandbox'],
            viewport={'width': 900, 'height': 700})
        sw = ctx.service_workers[0] if ctx.service_workers else await ctx.wait_for_event('serviceworker')
        eid = re.search(r'//([a-z]+)/', sw.url).group(1)
        errs = []
        page = await ctx.new_page()
        page.on('pageerror', lambda e: errs.append(str(e)))
        await page.goto(PAGE); await page.wait_for_timeout(400)

        # textarea: subliniere + card + aplicarea primei sugestii
        await page.click('#ta')
        await page.keyboard.type('Mama si copiii merg la scoala. Vreau sa merg, dar este tarziu.', delay=4)
        await page.wait_for_timeout(1700)
        await page.mouse.move(100, 300); await page.mouse.move(236, 109); await page.wait_for_timeout(120); await page.mouse.move(238, 109)
        await page.wait_for_timeout(1200)
        await page.mouse.click(252, 191); await page.wait_for_timeout(400)
        v = await page.input_value('#ta')
        check('textarea: sugestia „școala” aplicată', 'la școala.' in v, v)

        # contenteditable: nu strică DOM-ul și rămâne editabil
        await page.click('#ce'); await page.keyboard.type('i have a apple', delay=4); await page.wait_for_timeout(1500)
        txt = await page.inner_text('#ce')
        check('contenteditable: text păstrat', txt.strip() == 'i have a apple', txt)

        # Studio
        st = await ctx.new_page(); await st.goto(f'chrome-extension://{eid}/studio.html'); await st.wait_for_timeout(500)
        await st.fill('#txt', 'Mama si copiii merg in padure sa culeaga fructe. Vreau sa merg, dar este tarziu.')
        await st.wait_for_timeout(1200)
        await st.click('#restore'); await st.wait_for_timeout(1200)
        v = await st.input_value('#txt')
        check('studio: restaurare diacritice', v == 'Mama și copiii merg în pădure să culeagă fructe. Vreau să merg, dar este târziu.', v)
        await st.fill('#txt', 'i have a apple and the the cat , sat on the mat.Then left.')
        await st.select_option('#lang', 'en'); await st.wait_for_timeout(800)
        await st.click('#fix'); await st.wait_for_timeout(1200)
        v = await st.input_value('#txt')
        check('studio: corectează tot (en)', v == 'I have an apple and the cat, sat on the mat. Then left.', v)

        for name in ('options', 'popup'):
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(f'chrome-extension://{eid}/{name}.html'); await pg.wait_for_timeout(500)
            check(f'{name}: se încarcă', (await pg.inner_text('body')).strip() != '')

        # „Caută versiune nouă”: nicio cerere până la apăsare; GitHub simulat (CSP trebuie să permită api.github.com)
        asked = []
        async def github(route):
            asked.append(route.request.url)
            await route.fulfill(status=200, content_type='application/json', headers={'Access-Control-Allow-Origin': '*'}, body='[{"tag_name":"v99.0.0","draft":false}]')
        await ctx.route('https://api.github.com/**', github)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(f'chrome-extension://{eid}/popup.html'); await pg.wait_for_timeout(1000)
        check('popup: nicio cerere la GitHub până la apăsare', not asked, asked)
        await pg.click('#upd'); await pg.wait_for_timeout(1500)
        txt = await pg.inner_text('#upd-status')
        links = await pg.eval_on_selector_all('#upd-status a', 'a => a.map(x => x.href)')
        check('popup: versiune nouă anunțată, cu link la release-uri', '99.0.0' in txt and links == ['https://github.com/chiuta/ERATA/releases'], (txt, links))
        check('popup: o singură cerere, spre lista de release-uri', asked == ['https://api.github.com/repos/chiuta/ERATA/releases?per_page=20'], asked)
        check('fără erori JavaScript', not errs, errs)
        await ctx.close()

asyncio.run(main())
sys.exit(1 if fails else 0)
