from playwright.sync_api import sync_playwright
from PIL import Image
U='http://localhost:8123/'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);o=Image.new('RGB',(5*400,2*860))
    for r,(w,h) in enumerate(((360,640),(390,844))):
        for j,(n,m) in enumerate(((1,'A'),(3,'A'),(5,'A'),(3,'B'))):
            er=[];c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=True,reduced_motion='reduce' if n==3 else 'no-preference');g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));W=g.wait_for_timeout
            g.goto(U);g.evaluate("([n,m])=>{['porta-lluna','guia-auto','video-vist'].forEach(k=>localStorage['quebiroc-'+k]='1');localStorage['quebiroc-nivell']=n;localStorage['quebiroc-tria']=m}",[str(n),m]);g.goto(U+'progres.html');W(900)
            g.screenshot(path='/tmp/m/p.png');o.paste(Image.open('/tmp/m/p.png'),(j*400,r*860))
            L=g.locator('.row[role=button]');k=L.count();res=[]
            for i in range(k):
                L.nth(i).tap();W(1500);res.append(g.evaluate("(()=>{const v=document.querySelector('.camiv video');return v&&[v.currentSrc.split('/').pop(),v.currentTime>.3]})()"))
                if i==0 and n==5:g.screenshot(path='/tmp/m/p.png');o.paste(Image.open('/tmp/m/p.png'),(1600,r*860))
                if i==0 and n==1:   # fins al final
                    g.evaluate("document.querySelector('.camiv video').currentTime=25");W(3500);res.append(('fi',g.evaluate("!document.querySelector('.camiv')")))
                else: g.tap('.camiv button');W(1300);res.append(g.evaluate("!document.querySelector('.camiv')"))
            print(w,n,m,k,res,'alt',g.evaluate("[document.documentElement.scrollHeight,innerHeight]"),er,flush=True)
    o.save('/tmp/m/prog.png')
