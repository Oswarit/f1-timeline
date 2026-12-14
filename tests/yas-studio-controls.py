import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=(Path(__file__).resolve().parents[1]/'Yas-Studio.html').as_uri()
with sync_playwright() as pw:
 for mode in ('3d','noGL','reduced'):
  flags=['--disable-webgl'] if mode=='noGL' else ['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']
  b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=flags)
  for width in (390,1360):
   p=b.new_page(viewport=dict(width=width,height=920),has_touch=width==390,reduced_motion='reduce' if mode=='reduced' else 'no-preference')
   external=[]; errors=[]
   p.on('pageerror',lambda e: errors.append(str(e)))
   p.on('request',lambda r:external.append(r.url) if not r.url.startswith('file:') else None)
   p.goto(base)
   c=p.locator('.yas-scene canvas')
   if mode=='3d':
    c.wait_for(timeout=4500)
    def angle():
     p.wait_for_timeout(200)
     return int(c.get_attribute('aria-valuenow'))
    assert angle()==-8
    assert c.evaluate("e=>getComputedStyle(e).touchAction==='pan-y'")
    before=p.locator('.yas-anchor').last.bounding_box()
    def labels():
     assert p.locator('.yas-tag').count()==3
     assert p.evaluate('''() => {
       const b=[...document.querySelectorAll('.yas-tag')].map(e=>e.getBoundingClientRect());
       return b.every((v,i)=> v.left>=0 && v.right<=innerWidth &&
       !b.some((k,j)=> i!==j && v.right>k.left && k.right>v.left && v.bottom>k.top && k.bottom>v.top))
     }''')
    labels()
    if width==390:c.tap()
    else:c.click()
    p.locator('.yas-close').wait_for(timeout=2000)
    p.wait_for_timeout(300)
    p.locator('#yas-story').screenshot(path=str(Path(__file__).resolve().parents[2]/f'Studio-detail-{width}.png'))
    c.press('Enter')
    p.locator('.yas-close').wait_for(state='detached',timeout=2000)
    c.press('ArrowRight')
    assert angle()==2
    if width==390:p.get_by_label('Повернуть вправо').tap()
    else:p.get_by_label('Повернуть вправо').click()
    assert angle()==22
    p.get_by_text('Исходный ракурс').click()
    assert angle()==-8
    r=c.bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-100,y,steps=6);p.mouse.up()
    assert angle()==-63
    c.press('End')
    assert angle()==172
    labels()
    after=p.locator('.yas-anchor').last.bounding_box()
    assert abs(before['x']-after['x'])>50
    c.press('Home')
    assert angle()==-8
    c.evaluate("e=>e.getContext('webgl').getExtension('WEBGL_lose_context').loseContext()")
    c.wait_for(state='detached',timeout=2000)
   assert not c.count() and p.locator('.yas-cover svg').is_visible()
   p.locator('[data-yas=finish]').click()
   assert p.locator('.yas-field li b').first.inner_text()=='Verstappen'
   assert not external and not errors,(external,errors)
   assert p.evaluate("localStorage.length===0 && sessionStorage.length===0")
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
   print(width,mode,'ok',flush=True)
   p.close()
  b.close()
 # Deliberately swap the two top positions to confirm the portrait isn't generic.
 import json
 data=json.loads((Path(__file__).parent/'fixtures/abu-dhabi-2026.json').read_text())
 rows=data['results']['MRData']['RaceTable']['Races'][0]['Results']
 rows[0]['position'],rows[1]['position']='2','1'
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-webgl'])
 p=b.new_page()
 p.goto(base)
 p.evaluate('rows=>yasMount(rows)',rows)
 p.locator('[data-yas=finish]').click()
 assert 'Piastri' in p.locator('.yas-field li b').first.inner_text()
 assert not p.locator('.yas-photo,.yas-credit').count()
 print('alternate classification ok')
 b.close()
