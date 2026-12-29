from playwright.sync_api import sync_playwright
U='http://localhost:8123/'
IOS='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for w,h,ua,sh in((360,640,None,1),(390,844,None,0),(390,844,IOS,1)):
        k=dict(user_agent=ua) if ua else {};c=b.new_context(viewport={'width':w,'height':h},service_workers='block',accept_downloads=True,**k);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.add_init_script("window.EN=[];Object.defineProperty(navigator,'canShare',{value:()=>%s});Object.defineProperty(navigator,'share',{value:o=>{EN.push(o.files[0].name+' '+o.files[0].size);return Promise.resolve()}})"%('true' if sh else 'false'))
        g.goto(U);g.evaluate("()=>{const L=localStorage;['porta-lluna','guia-auto','video-vist'].forEach(k=>L['quebiroc-'+k]='1');L['quebiroc-nivell']='5'}");g.goto(U+'paisatge.html');g.wait_for_timeout(900)
        g.evaluate("CAMIV.posa(()=>{},NIV.VIDS[6])");g.wait_for_timeout(1500);print('abans del final, botó:',g.locator('.desa').count());g.evaluate("document.querySelector('.camiv video').playbackRate=4")
        g.wait_for_selector('.desa',timeout=90000);g.wait_for_timeout(900);g.screenshot(path=f'/tmp/m/d{w}.png')
        if ua: g.click('.desa')
        else:
            with g.expect_download() as d:g.click('.desa')
            d.value.save_as('/tmp/m/x.jpg');print(d.value.suggested_filename,g.inner_text('.desa'));g.wait_for_timeout(2600);print(g.inner_text('.desa'));
            if sh:g.click('.desa')
        print(w,'ios' if ua else '', 'enviat',g.evaluate('EN'),g.evaluate("[...document.querySelectorAll('.camiv button')].map(e=>{const r=e.getBoundingClientRect();return [r.left|0,r.right|0]})"),er);g.click("text=Torna al bosc");g.wait_for_timeout(1500);print('fora',g.locator('.camiv').count())
