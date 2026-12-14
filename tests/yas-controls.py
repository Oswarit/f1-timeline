import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=(Path(__file__).resolve().parents[1]/'Abu-Dhabi-3D.html').as_uri()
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
    c.press('ArrowRight')
    assert angle()==-4
    if width==390:p.get_by_label('Повернуть вправо').tap()
    else:p.get_by_label('Повернуть вправо').click()
    assert angle()==2
    p.get_by_text('Исходный ракурс').click()
    assert angle()==-8
    r=c.bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-100,y,steps=6);p.mouse.up()
    assert angle()==-22
    c.press('End')
    assert angle()==12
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
