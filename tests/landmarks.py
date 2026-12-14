from motion import *
import os
calendar = json.JSONDecoder().raw_decode(next((ROOT/'site/data').glob('core.*js')).read_text().split('=',1)[1])[0]['endpoints']['2026.json']['MRData']['RaceTable']['Races']
assert len(set(i['Circuit']['circuitId'] for i in calendar))==len(calendar)==23
assert sum('Sprint'in i for i in calendar)==6
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT/'site'))) as s:
 Thread(target=s.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{s.server_port}/f1-timeline/'
 with sync_playwright() as pw:
  for w,mode,rounds in [(390,'spoiler',list(range(1,24))),(1360,'normal',[6,10,14,16,23]),(390,'reduce',[14]),(390,'noGL',[6])]:
   flags=['--disable-webgl'] if mode=='noGL' else ['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']
   b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=flags)
   ctx=b.new_context(viewport=dict(width=w,height=1050),is_mobile=w<600,has_touch=w<600,service_workers='block',reduced_motion='reduce' if mode=='reduce' else 'no-preference')
   p=ctx.new_page(); p.set_default_timeout(10000);errors=[];assets=[]
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.on('request',lambda r:assets.append(r.url) if '/assets/circuits/' in r.url else None)
   ctx.route('**/*',lambda r: replay(r,base,'primary',[]))
   p.clock.install(time=TIME)
   if mode!='normal':p.add_init_script("localStorage.setItem('f1tl:spoilerFree','1')")
   p.goto(base,wait_until='domcontentloaded')
   p.locator(('#nav' if w>600 else '#bottomNav')+' [data-tab=calendar]').click()
   assert not assets
   for i in rounds:
    ident=calendar[i-1]['Circuit']['circuitId']
    p.locator(f'.race-card[data-race="{i}"]').first.press('Enter')
    box=p.locator('[data-circuit-model="'+ident+'"]')
    try:
     box.wait_for(state='attached')
     if mode!='normal':assert not p.locator('#modal .pod,#modal .yas-field,.yas-photo').count()
     if mode in ('noGL','reduce'):
      p.wait_for_timeout(350)
      assert not box.locator('canvas').count()
      assert box.locator('svg').is_visible()
     else:
      c=box.locator('canvas');c.wait_for(state='attached')
      assert c.get_attribute('aria-valuenow')=='-8'
      assert box.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
      if mode in ('normal','spoiler'):
       assert box.get_attribute("data-landmark") and int(box.get_attribute("data-detail-triangles"))>0
       if SHOTS:box.screenshot(path=SHOTS/f'newcircuit-{i}-{w}.png')
       pin=box.locator('.yas-tag[role=button]')
       if w==390:pin.tap()
       else:pin.press('Enter')
       box.locator('.yas-close').wait_for()
       if SHOTS and i in (3,5,6,9,12,15,16,17,18,21,23):
        box.screenshot(path=SHOTS/f'close-{i}-{w}.png')
       c.press('Home');box.locator('.yas-close').wait_for(state='hidden')
       c.press('ArrowRight');p.wait_for_timeout(180);assert c.get_attribute('aria-valuenow')=='2'
       c.press('ArrowLeft');p.wait_for_timeout(180);assert c.get_attribute('aria-valuenow')=='-8'
       c.press('Enter');box.locator('.yas-close').wait_for()
       c.press('Home');box.locator('.yas-close').wait_for(state='hidden')
      assert len(assets)==1
     if mode=='spoiler' and i in (6,14,23):
      p.locator('#yas-reveal').click()
      p.locator('#yas-reveal').wait_for(state='detached')
      p.locator('[data-circuit-model="'+ident+'"] canvas').wait_for(state='attached')
     p.keyboard.press('Escape');p.locator('#modal.open').wait_for(state='detached')
     assert not errors,errors
     print(w,mode,i,ident,'ok',flush=True)
    except:
     print(errors,assets,p.locator('#modalBody').inner_text()[:250]);raise
   ctx.close();b.close()

