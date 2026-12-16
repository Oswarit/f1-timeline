"""Run from repo root: CHROME=... WEBKIT=... python tests/catalog_views.py [wk|wide|nogl|reduce|failure|file]."""
from motion import *
import os
SITE=ROOT/'site'
races=json.JSONDecoder().raw_decode(next((SITE/'data').glob('core.*js')).read_text().split('=',1)[1])[0]['endpoints']['2026.json']['MRData']['RaceTable']['Races']
ids=[x['Circuit']['circuitId'] for x in races]
assert len(ids)==len(set(ids))==23
legacy='ricard hockenheimring sochi nurburgring portimao mugello istanbul'.split()
mode=sys.argv[1]
wide=mode=='wide'
width=1360 if wide else 390
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(SITE))) as server,sync_playwright() as pw:
 Thread(target=server.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{server.server_port}/f1-timeline/'
 b=pw.webkit.launch(executable_path=os.getenv('WEBKIT')) if mode=='wk' else pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-webgl'] if mode=='nogl' else ['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 ctx=b.new_context(viewport=dict(width=width,height=844),is_mobile=not wide,has_touch=not wide,service_workers='block',reduced_motion='reduce' if mode=='reduce' else 'no-preference')
 if mode!='file':ctx.route('**/*',lambda r:replay(r,base,'primary',[]))
 else:ctx.set_offline(True)
 if mode=='failure':ctx.route('**/circuits/model*.js',lambda r:r.fulfill(status=503,body=''))
 p=ctx.new_page();p.set_default_timeout(12000)
 if not wide:p.add_init_script('localStorage.setItem("f1tl:spoilerFree","1")')
 errors=[];seen=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('request',lambda r:seen.append(r.url) if '/assets/circuits/' in r.url else None)
 p.goto((SITE/'f1_timeline.html').as_uri()+'#circuits' if mode=='file' else base+'circuits/',wait_until='domcontentloaded')
 cards=p.locator('#circuitCatalog [data-circuit]')
 if mode=='file' and not cards.first.is_visible():p.locator('[data-tab=circuits]').first.evaluate('e=>e.click()')
 cards.first.wait_for()
 inventory=cards.evaluate_all('ns=>ns.map(n=>n.dataset.circuit)')
 print(mode,'inventory',len(inventory),inventory,flush=True)
 assert not seen and len(inventory)==33
 sel=p.locator('#circuitSeasonFilter');sel.select_option("2026")
 active=cards.evaluate_all('ns=>ns.map(n=>n.dataset.circuit)')
 print('season',len(active),active,flush=True)
 assert set(active)==set(ids)
 sel.select_option("")
 seq=ids+[i for i in inventory if i not in ids] if mode in ('wk','wide') else ['yas_marina','monaco']
 if os.getenv('LEGACY'):seq=legacy
 for i in seq:
  card=p.locator(f'#circuitCatalog [data-circuit="{i}"]')
  if wide:card.press('Enter')
  else:card.click()
  p.locator('#modal.open #mTabTrackView').wait_for()
  box=p.locator('#catalogViews'); c=box.locator('canvas')
  flat=box.locator('[data-catalog-mode=flat]');three=box.locator('[data-catalog-mode="3d"]')
  assert not p.locator('#modal .pod,#modal .yas-field,.yas-photo').count()
  if i in legacy:
   assert 'Tomislav Bacinger' in p.locator('#mTabTrackView').text_content()
   assert 'OpenF1' not in box.text_content()
  if mode in ('reduce','nogl','failure'):
   p.locator('#circuitDiagram #circuitSvg').wait_for();assert not c.count()
   assert flat.get_attribute('aria-pressed')=='true'
   if mode=='reduce':assert not seen and three.is_disabled()
  else:
   c.wait_for()
   if i in legacy:
    assert box.locator('#circuitSvg .track-base-path').get_attribute('d')==box.locator('#yas-lap').get_attribute('d')
   assert c.evaluate('e=>{let r=e.getBoundingClientRect();return e.width>10&&r.y>=0&&r.top<innerHeight&&e.closest("[data-circuit-model]").dataset.circuitModel}')==i
   assert three.get_attribute('aria-pressed')=='true'
   assert not p.locator('#circuitDiagram').is_visible()
   assert box.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   assert len(seen)==(0 if mode=='file' else 1)
   if i in legacy+['albert_park','yas_marina','imola']:
    if os.getenv('QA_CAPTURE'):p.wait_for_timeout(480);p.screenshot(path=str(ROOT.parent/f'catalog-{mode}-{i}.png'))
    old=c.element_handle()
    if wide:flat.press('Space')
    else:flat.tap()
    p.locator('#circuitDiagram #circuitSvg').wait_for()
    assert not c.count()
    assert old.evaluate('e=>!e.isConnected&&e.getContext("webgl").isContextLost()')
    if box.locator('.lap-btn').count() and mode!='file':
     box.locator('.lap-btn').click();box.locator('.t-ghost').first.wait_for(state='attached')
    if wide:three.press('Enter')
    else:three.tap()
    c.wait_for();assert c.count()==1 and not box.locator('.t-ghost').count()
    p.locator('#modal .modal-tab[data-pane=history]').click()
    p.locator('#modal .modal-tab[data-pane=track]').click()
    c.wait_for()
  p.keyboard.press('Escape');p.locator('#modal.open').wait_for(state='detached')
  assert not errors,errors
  print(mode,i,'ok',flush=True)
 print('PASS',mode,len(seq),len(seen),flush=True)
 b.close()
