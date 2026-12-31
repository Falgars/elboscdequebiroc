# El retol de Seguim jugant amb el dau de sempre (l'emoji) i fulles: 6 versions
exec(open('gen4.py').read().split("P={'1'")[0])
_ic=ic
V_,T_,O_='#6fae45','#e88232',('#3f7426','#a34c12')
em=lambda x,y,z:f'<text x="{x}" y="{y}" font-size="{z}" text-anchor="middle" dominant-baseline="central">🎲</text>'
def ic(n,x,y,k=1):
    if n=='c':return _ic('c',x,y,k)
    if n==1:x-=10;return fulla(x-4,y+22,.26,V_,O_[0],-40)+fulla(x+4,y+22,.26,T_,O_[1],40)+em(x,y+8,50)
    if n==2:x-=16;return fulla(x-4,y+30,.33,V_,O_[0],-16)+fulla(x+8,y+30,.33,T_,O_[1],28)+em(x-8,y+15,44)
    if n==3:x-=12;return fulla(x+6,y+34,.34,V_,O_[0],24)+em(x-8,y+9,46)
    return em(x,y+2,62)
def num(x,y,n):return f'<circle cx="{x}" cy="{y}" r="17" fill="#2f5d3a" stroke="#fff" stroke-width="3"/>'+T(x,y+7,n,20,'#fff')
S=[]
S.append(taula(0,0,262,86,'Seguim|jugant',1,29,claus=0,ix=62))
S.append(taula(0,0,262,86,'Seguim|jugant',2,29,claus=0,ix=66))
S.append(taula(0,0,262,86,'Seguim|jugant',3,30,claus=0,ix=62))
S.append(taula(0,0,262,86,'Seguim|jugant',4,30,claus=0,ix=48)+fulla(100,36,.27,V_,O_[0],-14)+fulla(100,36,.27,T_,O_[1],32))
S.append(taula(0,0,262,86,'Seguim jugant',4,23,claus=0,ix=40)+fulla(122,46,.17,V_,O_[0],-62)+fulla(122,46,.17,T_,O_[1],-14))
S.append(taula(0,0,262,86,'Jocs',1,36,claus=0,ix=70))
s=f'<rect width="{W}" height="760" fill="#3a3f80"/>'+''.join(f'<g transform="translate(212 {66+i*122})">{q}</g>'+num(38,66+i*122,i+1) for i,q in enumerate(S))
with sync_playwright() as p:
    g=p.chromium.launch().new_context(viewport={'width':390,'height':760},device_scale_factor=2).new_page();g.goto('http://localhost:8123/avis.html')
    g.evaluate("s=>{document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}",f'<svg viewBox="0 0 390 760" style="position:fixed;inset:0;width:390px;height:760px;max-width:none">{DEF}{s}</svg>');g.evaluate("document.fonts.load('800 30px Quicksand')");g.wait_for_timeout(600);g.screenshot(path='Cartell amb dau i fulles.png')
