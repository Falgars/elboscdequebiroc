from playwright.sync_api import sync_playwright
U='http://localhost:8123/'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':360,'height':785},device_scale_factor=2,service_workers='block').new_page()
    g.goto(U);g.evaluate("()=>{const L=localStorage;L['quebiroc-porta-lluna']='1';L['quebiroc-guia-auto']='1';L['quebiroc-video-vist']='1';L['quebiroc-reptes-fets']=JSON.stringify([...Array(10)].map((_,i)=>'x:y'+i+':0'));L['quebiroc-cel-punts']=JSON.stringify({Vocabulari:1000,'Comunicació':1000,'Gramàtica':1000,Reptes:1000})}")
    g.goto(U+'paisatge.html?demo=10,10,10,10');g.add_style_tag(content='.tabbar,header,.qbtn,.monb,.portb,.htoast{visibility:hidden!important}body>*:not(.app){visibility:hidden!important}');g.wait_for_timeout(900)
    print(g.evaluate("[document.querySelectorAll('#scene .off').length,document.querySelector('.hcnt')?.textContent]"))
    g.wait_for_timeout(3500);g.screenshot(path='cl40.png',clip={'x':0,'y':69.03,'width':360,'height':624})
