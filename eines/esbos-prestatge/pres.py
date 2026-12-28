from playwright.sync_api import sync_playwright
import random
U='http://localhost:8123/'
Q='Quicksand,sans-serif'
TIC='<svg viewBox="0 0 40 40" style="width:100%;height:100%;display:block"><circle cx="20" cy="20" r="17" fill="#2f9e5e"/><path d="M12 21l6 6 11-13" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
CER='<svg viewBox="0 0 40 40" style="width:100%;height:100%;display:block"><circle cx="20" cy="20" r="15.5" fill="#eceeec" stroke="#aab0ab" stroke-width="3"/></svg>'
# prestatge de llibres (dibuix propi)
random.seed(11); cols=['#7a4a2a','#2f6b4f','#c07a2c','#355c7d','#8c3b2a','#5d6b3a','#b8923a','#44566b','#9a5f3a']
def fila(y,h,x0=26,x1=334):
    s='';x=x0;k=0
    while x<x1-20:
        w=random.choice([17,20,23,27,31]);hh=h-random.choice([0,6,12,20,26])
        if x+w>x1: break
        c=random.choice(cols)
        s+=f'<g><rect x="{x}" y="{y-hh}" width="{w}" height="{hh}" rx="2" fill="{c}"/><rect x="{x}" y="{y-hh+10}" width="{w}" height="3" fill="#f3e3bd" opacity=".75"/><rect x="{x}" y="{y-20}" width="{w}" height="3" fill="#f3e3bd" opacity=".75"/><rect x="{x+w-4}" y="{y-hh}" width="4" height="{hh}" fill="#000" opacity=".13"/></g>'
        x+=w+1;k+=1
        if k==6 and y<200: x+=46
    return s
SH='<svg viewBox="0 0 360 400" style="width:100%;display:block"><rect width="360" height="400" rx="0" fill="#efe4d0"/><rect x="10" y="14" width="340" height="374" rx="8" fill="#8a5a34"/><rect x="22" y="26" width="316" height="350" fill="#5f3c22"/>'
for y in (136,254,370): SH+=fila(y,96)+f'<rect x="16" y="{y}" width="328" height="12" fill="#a8713f"/><rect x="16" y="{y+9}" width="328" height="4" fill="#6b4426"/>'
SH+='</svg>'
mons=f'<div style="display:flex;gap:8px;background:rgba(255,255,255,.18);border-radius:999px;padding:5px;width:100%"><span style="flex:1;height:46px;border-radius:999px;display:grid;place-items:center;font:800 19px {Q};color:#fff">El bosc</span><span style="flex:1;height:46px;border-radius:999px;display:grid;place-items:center;font:800 19px {Q};background:#fff;color:#2b4a5a">El prestatge</span></div>'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':360,'height':640},device_scale_factor=2,service_workers='block').new_page()
    g.goto(U+'index.html')
    g.evaluate("""()=>{const L=localStorage;L['quebiroc-porta-lluna']='1';['auto','voc','com','gram','rep'].forEach(k=>L['quebiroc-guia-'+k]='1');L['quebiroc-tria']='B';L['quebiroc-n10-fets']='["memory"]';L['quebiroc-n10-lv-fets']=JSON.stringify({memory:{p:0,n:[1,0,0]}});L['quebiroc-n10-vist']='["memory"]'}""")
    # 1 principal
    g.goto(U+'paisatge.html');g.wait_for_timeout(1500)
    g.evaluate("([m,s])=>{const tb=document.querySelector('.tabbar');[...document.body.children].forEach(e=>{if(e!==tb&&!e.contains(tb))e.style.display='none'});const d=document.createElement('div');d.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;background:#efe4d0;z-index:5';d.innerHTML='<div style=\"background:#2b4a5a;padding:14px 16px;display:flex\">'+m+'</div><div style=\"margin-top:26px\">'+s+'</div>';document.body.append(d);tb.style.zIndex=50;const st=document.createElement('style');st.textContent='.tabbar *,.tabbar *::before,.tabbar *::after{animation:none!important}';document.head.append(st);tb.querySelectorAll('a').forEach((a,i)=>{if(i){a.style.boxShadow='none';a.style.outline='none';a.style.transform='none'}})}",[mons,SH]);g.wait_for_timeout(300);g.screenshot(path='/tmp/t/pr_1.png')
    # 2 Voc
    g.goto(U+'vocabulari.html');g.wait_for_timeout(1200)
    g.evaluate("""([T,C])=>{document.querySelectorAll('.prem').forEach(e=>e.style.display='none');document.querySelectorAll('.nivh').forEach(h=>{const n=h.dataset.niv;h.innerHTML='Zona '+n;h.style.fontSize='25px';h.style.transform='translateY(-14px)'});document.querySelectorAll('.gst.dos').forEach((s,i)=>{const a=s.closest('a').innerText.trim();const k=a.startsWith('Nombres')?1:0;s.querySelectorAll('i').forEach((x,j)=>x.innerHTML=j<k?T:C)})}""",[TIC,CER]);g.wait_for_timeout(300);g.screenshot(path='/tmp/t/pr_2.png')
    # 3 tema
    g.goto(U+'colors-apren.html?t=n10');g.wait_for_timeout(2200)
    g.evaluate("""([T,C])=>{const tr=document.querySelector('.tree');[...tr.querySelectorAll('svg')].forEach(s=>{if(!s.closest('.tj')&&!s.closest('a'))s.style.display='none'});document.querySelectorAll('.tj').forEach(a=>{a.querySelector('.mj')?.remove();const o=a.querySelector('.ok');if(o)o.innerHTML=a.classList.contains('done')?T:C;if(o){o.style.width=o.style.height='42px';o.style.filter='none'}});document.querySelectorAll('.mes').forEach(e=>e.remove())}""",[TIC,CER]);g.wait_for_timeout(300);g.screenshot(path='/tmp/t/pr_3.png')
    print(g.evaluate("[...document.querySelector('.tree').children].map(e=>[e.tagName,e.className.baseVal??e.className,getComputedStyle(e).backgroundImage.slice(0,60),getComputedStyle(e).marginLeft])"))
    # 4 final
    g.goto(U+'index.html');g.goto(U+'colors-joc.html?t=n10&s=1#tots');g.wait_for_timeout(900);g.evaluate("document.querySelectorAll('#lvls .lv')[0].click()");g.wait_for_timeout(9000);g.evaluate("finish()");g.wait_for_timeout(1300)
    g.evaluate("""T=>{const r=document.getElementById('res'),q=r.querySelector('.rguide');q.style.display='none';document.getElementById('rearn').style.display='none';const d=document.createElement('div');d.style.cssText='text-align:center;padding:26px 0 22px';d.innerHTML='<div style="font:800 96px/1 Quicksand;color:#2b4a5a">8</div><div style="font:700 25px/1.3 Quicksand;color:#2b4a5a;margin:12px 0 20px">Molt bé! Segueix així!</div><div style="width:74px;height:74px;margin:auto">'+T+'</div>';q.after(d);const a=r.querySelector('.acts');a.style.cssText+=';visibility:visible!important;opacity:1!important;animation:none';document.querySelectorAll('canvas,.pluja').forEach(e=>e.style.display='none')}""",TIC)
    g.wait_for_timeout(500);g.screenshot(path='/tmp/t/pr_4a.png')
