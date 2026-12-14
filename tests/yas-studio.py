from motion import *
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT/'site'))) as s:
 Thread(target=s.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{s.server_port}/f1-timeline/'
 with sync_playwright() as pw:
  import os; b=pw.webkit.launch() if os.getenv('WK') else pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for w,mode in [(1360,'primary'),(390,'fallback'),(390,'spoiler'),(320,'down'),(390,'standalone')]:
   ctx=b.new_context(viewport=dict(width=w,height=1180),is_mobile=w<600,has_touch=w<600,service_workers='block',reduced_motion='reduce' if mode=='spoiler' else 'no-preference')
   p=ctx.new_page(); p.set_default_timeout(15000); errors=[]; p.on('pageerror',lambda e: errors.append(str(e)))
   if mode=='standalone': p.goto((ROOT/'Yas-Studio.html').as_uri())
   else:
    ctx.route('**/*',lambda r: replay(r,base,mode,[]))
    p.clock.install(time=TIME)
    if mode=='spoiler': p.add_init_script("localStorage.setItem('f1tl:spoilerFree','1')")
    p.goto(base,wait_until='domcontentloaded')
    if mode=='primary' or mode=='spoiler':
     p.locator(('#nav' if w>600 else '#bottomNav')+' [data-tab=calendar]').click()
     p.locator(CARD).first.press('Enter')
    else:
     if mode=='fallback':p.locator('#lastRaceEdition').wait_for()
     else:p.locator('#lastPodium').filter(has_text='Данных о подиуме пока нет').wait_for()
     p.locator('#lastRace [data-race]').click()
   if mode=='down':
    p.locator('#btnRetryRaceModal').wait_for()
    assert not p.locator('.yas-field').count()
    print(mode,'OK');ctx.close();continue
   if mode=='spoiler':
    p.locator('#yas-reveal').wait_for()
    assert not p.locator('#modal .pod,#modal .yas-field').count()
    p.locator('#yas-reveal').press('Enter')
   try:p.locator('.yas-field').wait_for()
   except:
    print(mode,errors,p.locator('#modalBody').inner_text()[:350]);raise
   first=p.locator('.yas-field li b').first
   assert first.inner_text()=='Hadjar'
   p.wait_for_timeout(450)
   box=p.locator('#yas-story')
   assert box.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   assert not p.locator('.yas-photo,.yas-credit').count()
   if mode in ('primary','fallback'):box.screenshot(path=str(ROOT.parent/f'Studio-{w}.png'))
   p.locator('[data-yas=pace]').press('Enter')
   assert '1:27.335' in p.locator('.yas-caption').inner_text()
   if mode=='spoiler':assert not box.evaluate("e=>e.getAnimations({subtree:true}).length")
   p.locator('[data-yas=finish]').click()
   assert first.inner_text()=='Verstappen'
   assert p.locator('.yas-photo').evaluate('e=>e.decode().then(()=>e.naturalWidth===330)')
   if mode in ('primary','fallback'):
    p.wait_for_timeout(650)
    box.screenshot(path=str(ROOT.parent/f'Studio-Finish-{w}.png'))
   p.locator('.yas-all').click()
   assert p.locator('.yas-field li[aria-hidden=false]').count()==22
   p.locator('.yas-all').click()
   p.locator('[data-yas=start]').click()
   assert first.inner_text()=='Hadjar'
   assert not p.locator('.yas-photo,.yas-credit').count()
   assert not errors,errors
   print(w,mode,'OK',flush=True)
   ctx.close()
  b.close()
