# El retol de Seguim jugant, nomes amb el dau (sense fulles), sempre amb el de Curiositats a sota
exec(open('gen4.py').read().split("P={'1'")[0])
_ic=ic
em=lambda x,y,z,r=0:f'<text x="{x}" y="{y}" font-size="{z}" text-anchor="middle" dominant-baseline="central" transform="rotate({r} {x} {y})">🎲</text>'
def ic(n,x,y,k=1):
    if n=='c':return _ic('c',x,y,k)
    if n==2:return em(x-16,y+8,42,-8)+em(x+18,y-8,38,14)
    return em(x,y+2,62)
def num(x,y,n):return f'<circle cx="{x}" cy="{y}" r="17" fill="#2f5d3a" stroke="#fff" stroke-width="3"/>'+T(x,y+7,n,20,'#fff')
S=[taula(0,0,262,86,'Seguim|jugant',1,30,claus=0,ix=50),taula(0,0,262,86,'Seguim jugant',1,24,claus=0,ix=40),taula(0,0,262,86,'Seguim|jugant',2,30,claus=0,ix=56),taula(0,0,262,86,'Jocs',1,36,claus=0,ix=52)]
C=taula(0,0,262,82,'Curiositats','c',28,claus=0,ix=48)
s=f'<rect width="{W}" height="980" fill="#3a3f80"/>'
for i,q in enumerate(S):
    y=62+i*240;s+=''.join(corda(212+d,y+44,y+76) for d in(-101,99))+f'<g transform="translate(212 {y})">{q}</g><g transform="translate(212 {y+114})">{C}</g>'+num(38,y,i+1)
with sync_playwright() as p:
    g=p.chromium.launch().new_context(viewport={'width':390,'height':980},device_scale_factor=2).new_page();g.goto('http://localhost:8123/avis.html')
    g.evaluate("s=>{document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}",f'<svg viewBox="0 0 390 980" style="position:fixed;inset:0;width:390px;height:980px;max-width:none">{DEF}{s}</svg>');g.evaluate("document.fonts.load('800 30px Quicksand')");g.wait_for_timeout(600);g.screenshot(path='Cartell sense fulles.png')
