# El retol de Seguim jugant: 4 versions
exec(open('gen4.py').read().split("P={'1'")[0])
_ic=ic
def ic(n,x,y,k=1):
    if n=='c':return _ic('c',x,y,k)
    if n=='d':return dau(x,y,50,-10)
    if n=='d2':return dau(x-13,y+6,38,-14)+dau(x+19,y-10,32,12)
    if n=='f':return fulla(x+3,y+34,.33,'#6fae45','#3f7426',12)
def num(x,y,n):return f'<circle cx="{x}" cy="{y}" r="17" fill="#2f5d3a" stroke="#fff" stroke-width="3"/>'+T(x,y+7,n,20,'#fff')
s=f'<rect width="{W}" height="620" fill="#3a3f80"/>'
V=[('Seguim jugant','d',24,42,-7),('Seguim|jugant','d2',30,52,2),('Seguim|jugant','f',30,48,0),('Jocs','d',34,52,2)]
for i,(t,n,z,ix,_) in enumerate(V):
    y=70+i*118;s+=taula(207,y,280 if i==0 else 262,86,t,n,z,claus=0,ix=ix)+num(34,y,i+1)
s+=T(195,532,'Aquest és el de sota, per comparar:',17,'#fff')+taula(207,574,262,64,'Curiositats','c',28,claus=0,ix=48)
with sync_playwright() as p:
    g=p.chromium.launch().new_context(viewport={'width':390,'height':620},device_scale_factor=2).new_page();g.goto('http://localhost:8123/avis.html')
    g.evaluate("s=>{document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}",f'<svg viewBox="0 0 390 620" style="position:fixed;inset:0;width:390px;height:620px;max-width:none">{DEF}{s}</svg>');g.evaluate("document.fonts.load('800 30px Quicksand')");g.wait_for_timeout(600);g.screenshot(path='Cartell Seguim jugant.png')
