from playwright.sync_api import sync_playwright
from PIL import Image
import sys
U='http://localhost:8123/';w,h=map(int,sys.argv[1:3])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for ini in (2,1):
        er=[];c=b.new_context(viewport={'width':w,'height':h},service_workers='block');g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));W=g.wait_for_timeout
        g.goto(U);g.evaluate("n=>{['porta-lluna','guia-auto','video-vist'].forEach(k=>localStorage['quebiroc-'+k]='1');localStorage['quebiroc-nivell']=n}",str(ini));g.goto(U+'paisatge.html');W(900)
        g.evaluate("NIV.cerimonia(false)");W(900);g.screenshot(path='/tmp/m/a.png');g.click('.nc-go');W(9500);print(w,ini,g.evaluate("document.querySelector('.camiv video').currentSrc"))
        if ini==1: g.click('.camiv button');W(2500);print('salta',g.evaluate("[NIV.n(),!!document.querySelector('.camiv')]"),er);continue
        g.screenshot(path='/tmp/m/b.png');g.wait_for_function("document.querySelector('.camiv video').currentTime>32.3",timeout=90000);g.screenshot(path='/tmp/m/c.png');W(3500);g.screenshot(path='/tmp/m/d.png');print(g.evaluate("[NIV.n(),document.querySelector('#hniv').textContent,!!document.querySelector('.camiv')]"),er)
        o=Image.new('RGB',(w*4+30,h));[o.paste(Image.open(f'/tmp/m/{f}.png'),(i*(w+10),0)) for i,f in enumerate('abcd')];o.save(f'/tmp/m/c{w}.png')
