from playwright.sync_api import sync_playwright
from PIL import Image
import sys
U='http://localhost:8123/'
w,h=map(int,sys.argv[1:3])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); er=[]
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block'); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e))); W=g.wait_for_timeout
    g.goto(U); g.evaluate("()=>{['porta-lluna','guia-auto','video-vist','cami-voc-vist','cami-voc2-vist'].forEach(k=>localStorage['quebiroc-'+k]='1')}"); g.goto(U+'paisatge.html'); W(700)
    g.evaluate("NIV.cerimonia(false)"); W(800); g.click('.nc-go'); W(9500); g.screenshot(path=f'/tmp/m/w{w}0.png')
    g.wait_for_function("document.querySelector('.camiv video')&&document.querySelector('.camiv video').currentTime>28.75",timeout=60000); W(700); g.screenshot(path=f'/tmp/m/w{w}1.png'); W(3000)
    g.screenshot(path=f'/tmp/m/w{w}2.png'); print(w,'roure',g.evaluate("[NIV.n(),document.querySelector('#hniv').textContent,!!document.querySelector('.camiv')]"),er)
    o=Image.new('RGB',(w*3+20,h))
    for i in range(3): o.paste(Image.open(f'/tmp/m/w{w}{i}.png'),(i*(w+10),0))
    o.save(f'/tmp/m/ww{w}.png')
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block'); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e))); g.goto(U); g.evaluate("localStorage['quebiroc-porta-lluna']='1'"); g.reload(); g.click('a.btn'); g.wait_for_selector('.qg'); g.wait_for_timeout(600); g.evaluate("document.querySelector('.qsl').scrollLeft=9999"); g.wait_for_timeout(700); g.click('[data-tria=A]'); g.wait_for_timeout(1000); g.wait_for_function("!document.querySelector('.camiv')",timeout=60000); print('clariana',g.evaluate("[NIV.n(),document.documentElement.className,document.querySelector('.qg').hidden]"),er)
