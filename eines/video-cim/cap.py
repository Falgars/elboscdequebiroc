from playwright.sync_api import sync_playwright
U='http://localhost:8123/'
C={'x':0,'y':69.03,'width':360,'height':624}
CSS='.tabbar,header,.qbtn,.monb,.portb,.htoast{visibility:hidden!important}body>*:not(.app){visibility:hidden!important}'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':360,'height':785},device_scale_factor=2,service_workers='block').new_page()
    def go(n,q=''):
        g.goto(U);g.evaluate("n=>{const L=localStorage;L.clear();L['quebiroc-porta-lluna']='1';L['quebiroc-guia-auto']='1';L['quebiroc-nivell']=n;L['quebiroc-video-vist']='1';L['quebiroc-reptes-fets']=JSON.stringify([...Array(10)].map((_,i)=>'x:y'+i+':0'));L['quebiroc-reptes-nivell']=JSON.stringify(Object.fromEntries([...Array(10)].map((_,i)=>['x:y'+i+':0',+n])));L['quebiroc-cel-punts']=JSON.stringify({Vocabulari:1000,'Comunicació':1000,'Gramàtica':1000,Reptes:1000});if(!new URLSearchParams(location.search).get('x'))0}",str(n));
        if not q:g.evaluate("localStorage.removeItem('quebiroc-reptes-fets')")
        g.goto(U+'paisatge.html'+q);g.wait_for_timeout(300);g.add_style_tag(content=CSS);g.wait_for_timeout(4500)
    go(3,'?demo=10,10,10,10');print(g.evaluate("document.querySelectorAll('#scene .off').length"));g.screenshot(path='co40.png',clip=C);g.add_style_tag(content='#scene .host{visibility:hidden!important}');g.wait_for_timeout(200);g.screenshot(path='co40b.png',clip=C)
    go(4);g.screenshot(path='cim1.png',clip=C);print(g.evaluate("[...document.querySelectorAll('#scene .host')].map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y-69,r.width,r.height,e.outerHTML.slice(0,300)]})"));g.add_style_tag(content='#scene .off{visibility:hidden!important}');g.wait_for_timeout(200);g.screenshot(path='cim0.png',clip=C);g.add_style_tag(content='#scene .host{visibility:hidden!important}');g.evaluate("document.querySelectorAll('[transform=\"translate(318 494) scale(1.45)\"]').forEach(e=>e.style.visibility='hidden')");g.wait_for_timeout(200);g.screenshot(path='cimb.png',clip=C)
