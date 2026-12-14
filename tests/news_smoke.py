from motion import *
import os
with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(ROOT / 'site'))) as server:
 Thread(target=server.serve_forever, daemon=True).start()
 base=f'http://127.0.0.1:{server.server_port}/f1-timeline/'
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.environ.get('CHROME'))
  for width in [390,1360]:
   ctx=browser.new_context(viewport={'width':width,'height':920},service_workers='block',timezone_id='Europe/Moscow')
   ctx.route('**/*',lambda route:replay(route,base,'primary',[]))
   p=ctx.new_page()
   p.set_default_timeout(6500)
   errors=[]
   p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(base+'news/',wait_until='domcontentloaded')
   p.wait_for_timeout(1200)
   print(p.locator('#newsHost').inner_text()[:250],errors,flush=True)
   p.screenshot(path=f'../F1-News-{width}.png')
   assert p.locator('#newsHost .editorial-img').count()==2
   assert p.locator('#newsHost .editorial-img').evaluate_all('(imgs)=>imgs.every(i=>i.naturalWidth===500)')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   p.goto(base,wait_until='domcontentloaded')
   p.locator('#homeNewsBlock').scroll_into_view_if_needed()
   p.locator('#homeNews li').first.wait_for()
   p.wait_for_timeout(600)
   assert p.locator('#homeNews li').count()==3
   assert p.locator('#home h2').filter(has_text='В этот день').count()==1
   assert not p.locator('.feature-links').is_visible()
   p.locator('footer summary').focus()
   p.keyboard.press('Enter')
   p.locator('footer .feature-links').wait_for()
   assert p.locator('footer .offline-dl').is_visible()
   assert not errors,errors
   print(width,'ok',flush=True)
   ctx.close()
  for case in ['empty','error','stale','broken','offline']:
   ctx=browser.new_context(viewport={'width':390,'height':844},service_workers='block')
   ctx.route('**/*',lambda route:replay(route,base,'primary',[]))
   p=ctx.new_page()
   errors=[]
   p.on('pageerror',lambda e: errors.append(str(e)))
   p.set_default_timeout(7000)
   payload=json.loads((ROOT/'site/data/news.json').read_text())
   if case=='empty':
    payload['items']=[]
   if case=='stale':
    payload['items']=payload['items'][-1:]
   if case=='broken':
    p.route('**/assets/*.jpg',lambda route:route.fulfill(status=404,body=''))
   p.route('**/data/news.json',lambda route:route.fulfill(status=503,body='') if case=='error' else route.fulfill(json=payload))
   if case=='offline':
    ctx.unroute('**/*')
    ctx.set_offline(True)
    p.goto((ROOT/'site/f1_timeline.html').as_uri()+'#news',wait_until='domcontentloaded')
    p.evaluate("switchTab('news')")
   else:
    p.goto(base+'news/',wait_until='domcontentloaded')
   p.wait_for_timeout(800)
   print(case,p.locator('#newsHost').inner_text()[:70],errors,flush=True)
   if case=='empty':assert 'Пока нет' in p.locator('#newsHost').inner_text()
   if case=='error':assert 'недоступна' in p.locator('#newsHost').inner_text()
   if case=='stale':assert p.locator('#newsHost .feed-warning').is_visible()
   if case=='broken':assert p.locator('#newsHost img').count()==0 and p.locator('#newsHost a').count()>0
   if case=='offline':assert p.locator('#newsHost img').first.evaluate('i=>i.naturalWidth===500')
   assert not errors,errors
   ctx.close()
  for case in ('primary','fallback','down','spoiler','reduced'):
   check(browser,base,False,'primary' if case=='reduced' else case,case=='reduced')
   print('chromium',case,'OK',flush=True)
  browser.close()
