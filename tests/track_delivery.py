"""Independently check the hashed release, not standalone prototypes."""
from motion import *
import os,hashlib
SITE=ROOT/'site'
model,=(SITE/'assets/circuits').glob('model.*.js')
assert hashlib.sha256(model.read_bytes()).hexdigest()[:10]==model.name.split('.')[1]
assert model.name in next((SITE/'assets').glob('more.*.js')).read_text()
assert 'window.F1Model2026' in (SITE/'f1_timeline.html').read_text()
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(SITE))) as server:
    Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/f1-timeline/'
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
        for mode,width in [('file',390),('failure',390),('pwa',1360)]:
            ctx=browser.new_context(viewport=dict(width=width,height=950),service_workers='allow' if mode=='pwa' else 'block')
            seen,errors=[],[]
            if mode!='file':
                ctx.route('**/*',lambda route:replay(route,base,'primary',[]))
            else:
                ctx.set_offline(True)
            if mode=='failure':ctx.route('**/circuits/model*.js',lambda r:r.fulfill(status=503,body=''))
            page=ctx.new_page()
            page.on('pageerror',lambda e: errors.append(str(e)))
            page.on('request',lambda r: seen.append(r.url) if '/assets/circuits/' in r.url else None)
            page.set_default_timeout(12000)
            page.add_init_script("localStorage.setItem('f1tl:spoilerFree','1')")
            page.goto((SITE/'f1_timeline.html').as_uri() if mode=='file' else base,wait_until='domcontentloaded')
            if mode=='pwa':
                for _ in range(120):
                    if page.evaluate('!!navigator.serviceWorker.controller'):break
                    page.wait_for_timeout(100)
                assert page.evaluate('!!navigator.serviceWorker.controller')
            def inspect():
                page.locator(('#nav' if width>600 else '#bottomNav')+' [data-tab=calendar]').click()
                page.locator('.race-card[data-race="6"]').first.press('Enter')
                track=page.locator('#modal [data-circuit-model]')
                track.wait_for(state='attached')
                if mode=='failure':
                    page.wait_for_timeout(500)
                    assert track.locator('svg').is_visible() and not track.locator('canvas').count()
                else:
                    track.locator('canvas').wait_for(state='visible')
                assert not page.locator('#modal .pod,#modal .yas-field,.yas-photo').count()
                print(mode,width,track.get_attribute('data-circuit-model'),'OK')
            inspect()
            assert (len(seen)==0 if mode=='file' else len(seen)==1),seen
            if mode=='pwa':
                assert page.evaluate('async u=>!!await caches.match(u)',seen[0])
                ctx.set_offline(True)
                page.goto(base,wait_until='domcontentloaded')
                inspect()
            assert not errors,errors
            ctx.close()
        browser.close()
    server.shutdown()
