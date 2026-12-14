"""Release checks: all static entry points, cache generation, offline PWA and local data."""
from motion import *
import re, os, hashlib
from urllib.request import urlopen
site=ROOT/'site'
sw=(site/'sw.js').read_text()
manifest=json.loads(re.search(r'^const SHELL = (.*);$',sw,re.M).group(1))
version=re.search(r"const VERSION = '([^']+)';",sw).group(1)
for name in manifest:
    path=site/('index.html' if name=='./' else name)
    assert path.is_file(),path
    if re.match(r'^assets/(app|product|on-this-day|more)\.',name):
        assert path.name.split('.')[1]==hashlib.sha256(path.read_bytes()).hexdigest()[:10],path
pages=list(site.rglob('index.html'))
assert len(pages)>=46
for page in pages:
    html=page.read_text()
    cfg=json.loads(re.search(r'window.__F1_SITE=(.*?);</script>',html).group(1))
    assert cfg['root']=='/f1-timeline/'
    for item in [cfg['lazy'],*cfg['seasons'].values(),*[a for feature in cfg['features'].values() for a in feature.values()]]:
        assert (site/item).is_file(),(page,item)
    for url in re.findall(r'(?:href|src)="(/f1-timeline/[^"#?]*)',html):
        path=site/url.removeprefix('/f1-timeline/')
        assert (path/'index.html' if path.is_dir() else path).is_file(),(page,url)
offline=(site/'f1_timeline.html').read_text()
assert 'id="f1-news-snapshot"' in offline and 'yas-story' in offline
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(site))) as server:
    Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/f1-timeline/'
    for page in pages:
        url=base+str(page.parent.relative_to(site)).strip('.')+('/' if page.parent!=site else '')
        with urlopen(url,timeout=4) as response:
            assert response.status==200 and response.read()==page.read_bytes(),url
    print(len(pages),'static routes OK',version)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
        for width in (390,1360):
            ctx=browser.new_context(viewport=dict(width=width,height=920),service_workers='allow')
            ctx.route('**/*',lambda route:replay(route,base,'primary',[]))
            page=ctx.new_page()
            page.set_default_timeout(12000)
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)))
            page.goto(base,wait_until='domcontentloaded')
            for _ in range(120):
                if page.evaluate('!!navigator.serviceWorker.controller'):break
                page.wait_for_timeout(100)
            assert page.evaluate('!!navigator.serviceWorker.controller')
            shell=page.evaluate("async v=>(await (await caches.open('f1-shell-'+v)).keys()).map(q=>q.url)",version)
            assert all(base+s in shell for s in manifest if s!='./'),shell
            ctx.set_offline(True)
            page.goto(base+'news/',wait_until='domcontentloaded')
            page.locator('#newsHost li').first.wait_for()
            assert page.locator('#newsHost img').first.evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not errors,errors
            print('PWA offline /news/',width,'OK')
            ctx.close()
        browser.close()
    server.shutdown()
