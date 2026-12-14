"""Test the actual Pages-origin branch locally via recorded responses only."""
import os, json
from urllib.parse import urlsplit
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT/'site'
BASE = 'https://oswarit.github.io/f1-timeline/'
REMOTE = 'https://raw.githubusercontent.com/Oswarit/f1-timeline/news-data/news.json'
bundled = json.loads((SITE/'data/news.json').read_text())
assert bundled['version']==2 and bundled['items']
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    for mode in ('old','new','down','empty'):
        ctx=browser.new_context(service_workers='block',viewport={'width':390,'height':844})
        seen=[]
        def local(route):
            url=route.request.url
            if url==REMOTE:
                seen.append('remote')
                payload=dict(bundled,items=[bundled['items'][0]])
                if mode=='old':
                    payload['version']=1
                if mode=='empty':
                    payload['items']=[]
                return route.fulfill(status=503 if mode=='down' else 200,json=payload,headers={'Access-Control-Allow-Origin':'*'})
            if url.startswith(BASE):
                rel=urlsplit(url).path.removeprefix('/f1-timeline/')
                if rel=='data/news.json': seen.append('bundle')
                path=SITE/rel
                if path.is_dir(): path=path/'index.html'
                if path.is_file(): return route.fulfill(path=path)
            return route.fulfill(status=404,json={},headers={'Access-Control-Allow-Origin':'*'})
        ctx.route('**/*',local)
        p=ctx.new_page()
        p.set_default_timeout(10000)
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.goto(BASE+'news/',wait_until='domcontentloaded')
        p.locator('#newsHost li').first.wait_for()
        assert p.locator('#newsHost li').count()==(1 if mode=='new' else len(bundled['items']))
        assert seen==(['remote'] if mode=='new' else ['remote','bundle']),seen
        assert not errors,errors
        print(mode,seen,'OK')
        ctx.close()
    browser.close()
