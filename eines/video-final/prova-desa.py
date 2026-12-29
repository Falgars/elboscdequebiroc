from playwright.sync_api import sync_playwright
from PIL import Image
U='http://localhost:8123/'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);o=Image.new('RGB',(770*2,844*2),'#fff')
    for i,(w,h) in enumerate(((360,640),(390,844))):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,service_workers='block',accept_downloads=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto(U);g.evaluate("()=>{const L=localStorage;['porta-lluna','guia-auto','video-vist'].forEach(k=>L['quebiroc-'+k]='1');L['quebiroc-nivell']='5'}");g.goto(U+'paisatge.html');g.wait_for_timeout(900)
        g.evaluate("CAMIV.posa(()=>{},NIV.VIDS[6])");g.wait_for_timeout(1500);g.evaluate("document.querySelector('.camiv video').playbackRate=4");g.wait_for_selector('.desa',timeout=90000);g.wait_for_timeout(900);g.screenshot(path='/tmp/m/x.png');o.paste(Image.open('/tmp/m/x.png'),(i*760,0))
        with g.expect_download() as d:g.click('.desa')
        print(d.value.suggested_filename,g.inner_text('.desa'));g.wait_for_timeout(2900);print(g.inner_text('.desa'),[x for x in g.locator('.camiv button:visible').all_inner_texts()]);g.click('.finport');g.wait_for_timeout(1200);print(w,g.url,er)
    o.save('/tmp/m/pantalla-final.png')
