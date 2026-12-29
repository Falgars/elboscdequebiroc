from playwright.sync_api import sync_playwright
import json
U='http://localhost:8123/'
def go(g,n):
    g.goto(U);g.evaluate("n=>{const L=localStorage;L['quebiroc-porta-lluna']='1';L['quebiroc-guia-auto']='1';L['quebiroc-nivell']=n;L['quebiroc-video-vist']='1';['voc','voc2'].forEach(k=>L['quebiroc-cami-'+k]='1')}",str(n));g.goto(U+'paisatge.html');g.wait_for_timeout(1500)
    g.add_style_tag(content='.tabbar,header,.qbtn,.monb,.portb,.htoast{visibility:hidden!important}*,*::before{animation-play-state:paused!important}')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':360,'height':785},device_scale_factor=2,service_workers='block').new_page()
    C={'x':0,'y':69.03,'width':360,'height':624}
    go(g,1);print(g.evaluate("[...document.querySelectorAll('#scene *')].map(e=>e.getAttribute('class')).filter(Boolean).reduce((o,c)=>(o[c]=(o[c]||0)+1,o),{})"))
    g.evaluate("document.querySelectorAll('#scene .off').forEach(e=>{e.classList.remove('off');e.classList.add('on')})");g.wait_for_timeout(1500);pass
    go(g,2);g.screenshot(path='rou1.png',clip=C);g.add_style_tag(content='#scene .off{visibility:hidden!important}');g.wait_for_timeout(300);g.screenshot(path='rou0.png',clip=C);g.add_style_tag(content='#scene .host{visibility:hidden!important}');g.wait_for_timeout(200);g.screenshot(path='roub.png',clip=C)
    json.dump({k:g.evaluate("k=>ESP[k]",k) for k in('BIEL','ROC','QUERALT')},open('anim.json','w'))
    g.set_content('<div style="display:flex;background:#8ab">'+''.join(json.load(open('anim.json')).values()).replace('<svg ','<svg width=120 ')+'</div>');g.screenshot(path='an.png',clip={'x':0,'y':0,'width':360,'height':624})
