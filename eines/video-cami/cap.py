from playwright.sync_api import sync_playwright
import re,json
U='http://localhost:8123/'
src=open('/home/claude/elboscdequebiroc/espurnes.js').read()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':360,'height':785},device_scale_factor=2,service_workers='block').new_page()
    g.goto(U+'avis.html');g.evaluate("()=>{const L=localStorage;L['quebiroc-porta-lluna']='1';L['quebiroc-guia-auto']='1';['voc','voc2'].forEach(k=>L['quebiroc-cami-'+k]='1')}")
    g.goto(U+'paisatge.html');g.wait_for_timeout(1500)
    print(g.evaluate("(()=>{const r=document.getElementById('scene').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()"))
    g.add_style_tag(content='.tabbar,header,.qbtn,.monb,.htoast{visibility:hidden!important}*{animation-play-state:paused!important}')
    r=g.evaluate("(()=>{const r=document.getElementById('scene').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()")
    clip={'x':0,'y':r[1],'width':360,'height':min(640,r[3])}
    g.screenshot(path='cla1.png',clip=clip)
    print(g.evaluate("[...document.querySelectorAll('#scene *')].filter(e=>/off/.test(e.getAttribute('class')||'')).length"))
    g.add_style_tag(content='#scene .off{visibility:hidden!important}')
    g.screenshot(path='cla0.png',clip=clip)
    json.dump({k:g.evaluate("k=>ESP[k]",k) for k in('BIEL','ROC','QUERALT')},open('anim.json','w'))
