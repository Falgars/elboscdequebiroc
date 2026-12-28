import random
from playwright.sync_api import sync_playwright
src=open('/tmp/t/pres.py').read()
exec(src[src.index("Q="):src.index("TIC=")]); exec(src[src.index("mons=f"):src.index("with sync")])
W,H=360,480
P=['#d9822b','#e8b33a','#4d8a57','#8a5a34','#2f6b4f','#c9622f','#4f86a8','#b98a4e']
def R(x,y,w,h,f,r=0,e=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" {e}/>'
def book(x,y,w,h,c): return R(x,y-h,w,h,c,2)+R(x,y-h+9,w,3,'#fff3d6',0,'opacity=".8"')+R(x,y-18,w,3,'#fff3d6',0,'opacity=".8"')+R(x+w-4,y-h,4,h,'#000',0,'opacity=".1"')
def books(x,y,n,h,seed):
    random.seed(seed);s='';last=None
    for _ in range(n):
        w=random.choice([17,20,24,28]);c=random.choice([k for k in P if k!=last]);last=c
        s+=book(x,y,w,h-random.choice([0,6,12,20]),c);x+=w+1
    return s
def lying(x,y,w,h,c): return R(x,y-h,w,h,c,3)+R(x+12,y-h,5,h,'#fff3d6',0,'opacity=".8"')+R(x+w-20,y-h,5,h,'#fff3d6',0,'opacity=".8"')+R(x,y-4,w,4,'#000',2,'opacity=".12"')
def plant(x,y,k=1):
    l=''.join(f'<path d="M0 0C{-11} -16 -10 -40 0 -56C10 -40 11 -16 0 0Z" fill="{c}" transform="rotate({a})"/>' for a,c in [(-58,'#3f7d4d'),(58,'#3f7d4d'),(-30,'#5a9c62'),(30,'#5a9c62'),(0,'#6fb072')])
    return f'<g transform="translate({x} {y}) scale({k})"><g transform="translate(0 -28)">{l}</g><path d="M-20 -32H20L15 0H-15Z" fill="#c9703a"/><rect x="-23" y="-36" width="46" height="9" rx="2" fill="#dc8449"/></g>'
def openb(x,y,k=1):
    ln=''.join(f'<path d="M-76 {-46+i*11}Q-44 {-54+i*11} -12 {-42+i*11}M76 {-46+i*11}Q44 {-54+i*11} 12 {-42+i*11}" stroke="#c9b48c" stroke-width="3" fill="none" stroke-linecap="round"/>' for i in range(4))
    return f'<g transform="translate({x} {y}) scale({k})"><path d="M-96 -58L0 -44L96 -58V6L0 16L-96 6Z" fill="#2f6b4f"/><path d="M0 -50Q-44 -74 -88 -62V0Q-44 -10 0 9Z" fill="#fffaf0"/><path d="M0 -50Q44 -74 88 -62V0Q44 -10 0 9Z" fill="#f7ecd6"/>{ln}<path d="M0 -50V9" stroke="#cdb88f" stroke-width="2.5"/></g>'
def svg(b): return f'<svg viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">{b}</svg>'
# A prestatges de fusta clara a la paret, amb aire
sh=lambda x,y,w:R(x,y,w,13,'#d3a066',2)+R(x,y+10,w,4,'#a8763f',2)+R(x+24,y+14,8,16,'#a8763f')+R(x+w-32,y+14,8,16,'#a8763f')
A=R(0,0,W,H,'#f7efdf')+books(40,160,7,96,4)+plant(292,160,1)+sh(24,160,312)
A+=lying(44,300,98,20,'#2f6b4f')+lying(52,280,82,17,'#e8b33a')+lying(48,263,70,16,'#c9622f')+books(186,300,6,92,9)+sh(24,300,312)
A+=books(40,436,4,90,21)+plant(180,436,.8)+books(224,436,4,94,30)+sh(24,436,312)
# B taula davant la finestra
B=R(0,0,W,H,'#f3e6cf')+R(56,36,248,232,'#a8713f',6)
B+='<defs><linearGradient id="c" x2="0" y2="1"><stop stop-color="#a9d3e6"/><stop offset="1" stop-color="#e9f4ee"/></linearGradient><clipPath id="w"><rect x="68" y="48" width="224" height="208"/></clipPath></defs><g clip-path="url(#w)">'+R(68,48,224,208,'url(#c)')+'<path d="M60 200Q120 150 180 190T300 170V260H60Z" fill="#9cc79a"/><path d="M60 226Q150 188 300 220V260H60Z" fill="#6fa672"/>'
for x,y,r in [(98,196,20),(126,206,15),(250,198,22),(278,210,16)]: B+=R(x-3,y+8,6,34,'#7a4f2c')+f'<circle cx="{x}" cy="{y}" r="{r}" fill="#4d8a57"/>'
B+='</g>'+R(176,48,8,208,'#a8713f')+R(68,146,224,8,'#a8713f')+R(44,266,272,12,'#8a5a34',3)
B+=R(0,384,W,96,'#c08a50')+R(0,384,W,8,'#d9a566')+R(0,476,W,4,'#8a5a34')
B+=lying(18,398,86,18,'#c9622f')+lying(24,380,76,16,'#4f86a8')+lying(20,364,70,16,'#e8b33a')+openb(196,438,.98)+plant(322,400,.85)
# C raco de lectura
C=R(0,0,W,H,'#e4ecdc')+R(0,392,W,88,'#c79a63')+R(0,392,W,6,'#a8763f')+'<ellipse cx="180" cy="434" rx="162" ry="28" fill="#e8c98d"/><ellipse cx="180" cy="434" rx="134" ry="20" fill="#dbb36c"/>'
C+=sh(26,122,170)+books(44,122,6,78,14)
C+='<path d="M302 150L240 420H360V230Z" fill="#fff1b8" opacity=".0"/>'+R(297,140,7,284,'#7a4f2c')+'<ellipse cx="300" cy="426" rx="32" ry="8" fill="#7a4f2c"/><path d="M272 96H328L346 152H254Z" fill="#e8b33a"/><path d="M254 152H346L352 210H248Z" fill="#fff3c4" opacity=".55"/>'
C+=R(76,404,12,24,'#6b4426',2)+R(212,404,12,24,'#6b4426',2)+R(66,212,168,170,'#3f7d4d',34)+R(82,230,136,120,'#4f9160',26)+R(48,306,46,104,'#2f6b4f',20)+R(206,306,46,104,'#2f6b4f',20)+R(84,340,132,40,'#6aa877',14)+R(84,374,132,36,'#3f7d4d',6)
C+=openb(150,340,.42)
# D pila de llibres, molt aire
D=R(0,0,W,H,'#fbf5e8')+'<circle cx="180" cy="214" r="150" fill="#f3e3bf"/><ellipse cx="180" cy="402" rx="150" ry="13" fill="#d9c49a"/>'
y=400
for x,w,h,c in [(58,244,36,'#8a5a34'),(74,220,32,'#4d8a57'),(64,226,34,'#d9822b'),(86,196,30,'#4f86a8'),(76,212,32,'#e8b33a')]: D+=lying(x,y,w,h,c);y-=h
D+=openb(180,y-8,1.12)
V=[A,B,C,D]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':360,'height':640},device_scale_factor=2,service_workers='block').new_page()
    U='http://localhost:8123/';g.goto(U+'index.html');g.evaluate("()=>{localStorage['quebiroc-porta-lluna']='1';localStorage['quebiroc-guia-auto']='1';localStorage['quebiroc-tria']='B'}")
    js=src[src.index('g.evaluate("([m,s])=>')+len('g.evaluate("'):src.index('",[mons,SH])')].replace('\\"','"').replace('margin-top:26px','position:absolute;top:84px;left:0;right:0;bottom:76px')
    for i,v in enumerate(V):
        g.goto(U+'paisatge.html');g.wait_for_timeout(900);g.evaluate(js,[mons,svg(v)]);g.wait_for_timeout(250);g.screenshot(path=f'/tmp/t/env/principal-{"ABCD"[i]}.png')
