from playwright.sync_api import sync_playwright
from PIL import Image
import sys
U='http://localhost:8123/';w,h=map(int,sys.argv[1:3])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);er=[];c=b.new_context(viewport={'width':w,'height':h},service_workers='block');g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));W=g.wait_for_timeout;S=[]
    def f():n=f'/tmp/m/f{len(S)}-{w}.png';g.screenshot(path=n);S.append(n)
    g.goto(U);g.evaluate("()=>{const L=localStorage;['porta-lluna','guia-auto','video-vist'].forEach(k=>L['quebiroc-'+k]='1');L['quebiroc-nivell']='5'}");g.goto(U+'paisatge.html');W(900)
    print('buida: potPassar',g.evaluate("NIV.potPassar()"))
    print('plena:',g.evaluate("(()=>{const s=QPUNTS.sec;QPUNTS.sec=()=>({Vocabulari:1000,'Comunicació':1000,'Gramàtica':1000,Reptes:1000});return NIV.potPassar()})()"))
    g.evaluate("NIV.cerimonia(false)");W(900);f();g.click('.nc-go');W(6000);f();print(g.evaluate("document.querySelector('.camiv video').currentSrc"))
    g.wait_for_function("document.querySelector('.camiv video').currentTime>33.9",timeout=90000);f();g.wait_for_function("document.querySelector('.camiv video').ended",timeout=90000);W(1500);f();print('es queda',g.inner_text('.camiv button'));g.click('.camiv button');W(1800);f()
    print('fora',g.evaluate("[!!document.querySelector('.camiv'),!!document.querySelector('.niv-cer'),NIV.n(),NIV.potPassar()]"))
    for _ in range(5):g.click('#hniv')
    W(400);f();g.click('[data-final]');W(1500);print('prova',g.evaluate("!!document.querySelector('.camiv')"));g.click('.camiv button');W(1300)
    g.goto(U+'progres.html');W(900);f();g.click('.tot');W(1500);print('progrés',g.evaluate("document.querySelector('.camiv video').currentSrc"));g.click('.camiv button');W(1300);print(er)
    o=Image.new('RGB',(len(S)*(w+10),h));[o.paste(Image.open(n),(i*(w+10),0)) for i,n in enumerate(S)];o.save(f'/tmp/m/fin{w}.png')
