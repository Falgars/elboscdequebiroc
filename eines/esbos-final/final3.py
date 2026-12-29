# IMATGE FINAL (esbós, 29-12-2026): 50 estels, 50 glans, 50 pedres, 50 flors i 300 monedes, comptats exactes
import json,math,random,base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
R=random.Random(11);W,H=390,844
A=json.load(open('/home/claude/pv/anim.json'))
im=Image.open('/home/claude/pv/pauc.png').crop((120,920,250,1090));b=io.BytesIO();im.save(b,'PNG');PAU='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
o=[];a=o.append
def put(svg,x,y,w,vb,flip=0,rot=0):
    inner=svg[svg.index('>')+1:svg.rindex('</svg>')];s=w/vb[2]
    a(f'<g transform="translate({x:.1f} {y:.1f}) rotate({rot}) scale({-s if flip else s:.3f} {s:.3f}) translate({-vb[0]-vb[2]/2} {-vb[1]-vb[3]/2})">{inner}</g>')
def pois(n,gen,d):
    P=[]
    while len(P)<n:
        for _ in range(4000):
            p=gen()
            if p and all(math.hypot(p[0]-q[0],p[1]-q[1])>d(p,q) for q in P):P.append(p);break
        else: raise SystemExit(f'no hi caben: {len(P)} de {n}')
    return P
a(f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>
<linearGradient id="cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101d40"/><stop offset=".6" stop-color="#1f3f75"/><stop offset="1" stop-color="#6fa3cc"/></linearGradient>
<linearGradient id="prat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a7a4c"/><stop offset="1" stop-color="#2c6a3e"/></linearGradient>
<radialGradient id="h"><stop offset="0" stop-color="#ffd884" stop-opacity=".75"/><stop offset="1" stop-color="#ffd884" stop-opacity="0"/></radialGradient>
<radialGradient id="hl"><stop offset="0" stop-color="#fff3cf" stop-opacity=".6"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>
<linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd84a"/><stop offset="1" stop-color="#e0a114"/></linearGradient>
<linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8ecff"/><stop offset=".5" stop-color="#4f93d6"/><stop offset="1" stop-color="#1f4f80"/></linearGradient>
<linearGradient id="riu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc4ea"/><stop offset="1" stop-color="#2f78bd"/></linearGradient>
<linearGradient id="dins" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf73"/><stop offset="1" stop-color="#fff0c0"/></linearGradient></defs>
<rect width="{W}" height="400" fill="url(#cel)"/>''')
for _ in range(110):a(f'<circle cx="{R.uniform(0,W):.0f}" cy="{R.uniform(0,300):.0f}" r="{R.uniform(.4,1):.1f}" fill="#fff" opacity=".6"/>')
MX,MY=316,74
a(f'<circle cx="{MX}" cy="{MY}" r="80" fill="url(#hl)"/><circle cx="{MX}" cy="{MY}" r="30" fill="#fff4d6"/><circle cx="{MX-9}" cy="{MY-6}" r="6" fill="#efe0b8"/><circle cx="{MX+10}" cy="{MY+7}" r="4.5" fill="#efe0b8"/><circle cx="{MX+5}" cy="{MY-14}" r="3" fill="#efe0b8"/>')
# --- 50 estels
def ge():
    x,y=R.uniform(14,W-14),R.uniform(22,318)
    if math.hypot(x-MX,y-MY)<50 or (x>205 and y>268-0) or (90<x<240 and y>262):return
    return x,y
E=pois(50,ge,lambda p,q:30)
star=lambda r:' '.join(f'{(r if i%2==0 else r*.44)*math.sin(i*math.pi/5):.2f},{-(r if i%2==0 else r*.44)*math.cos(i*math.pi/5):.2f}' for i in range(10))
for x,y in E:
    r=R.uniform(8.5,11.5);a(f'<g class="estel" transform="translate({x:.1f} {y:.1f}) rotate({R.uniform(-14,14):.0f})"><circle r="{r*2:.1f}" fill="url(#h)" opacity=".8"/><polygon points="{star(r)}" fill="url(#or)" stroke="#8a6508" stroke-width="1" stroke-linejoin="round"/></g>')
a('<path d="M0 352 Q40 318 84 342 T180 326 T280 336 T390 316 V420 H0Z" fill="#5f86ad"/><path d="M0 372 Q60 344 130 366 T270 352 T390 350 V430 H0Z" fill="#46707f"/>')
a(f'<path d="M0 392 Q180 372 390 388 V{H} H0Z" fill="url(#prat)"/>')
for x,y,h,c in((18,404,62,'#24573f'),(46,398,46,'#2c6547'),(84,400,40,'#24573f'),(250,398,44,'#2c6547')):
    a(f'<rect x="{x-2.5}" y="{y-14}" width="5" height="18" fill="#5a3818"/>'+''.join(f'<path d="M{x} {y-h+i*h*.22:.0f} l{h*(.2+i*.07):.0f} {h*.42:.0f} h{-2*h*(.2+i*.07):.0f}Z" fill="{c}"/>' for i in range(3)))
# --- riu
Y0,Y1=404,H+10
rc=lambda y:(lambda k:52+22*math.sin(k*5.2)-34*k*k)((y-Y0)/(Y1-Y0));rw=lambda y:7+76*((y-Y0)/(Y1-Y0))**1.15
ys=[Y0+i*(Y1-Y0)/40 for i in range(41)]
pts=[(rc(y)-rw(y)/2,y) for y in ys]+[(rc(y)+rw(y)/2,y) for y in ys[::-1]]
a('<path d="M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z" fill="url(#riu)" stroke="#a9d8f2" stroke-width="3" stroke-linejoin="round"/>')
kr=lambda y:.32+.9*(y-Y0)/(Y1-Y0)
def gp():
    y=Y0+18+(H-Y0-30)*R.random()**.72;w=rw(y)/2-6.5*kr(y);x=rc(y)+R.uniform(-1,1)*max(0,w)
    return (x,y) if x>9*kr(y) else None
def dd(p,q):
    k=(kr(p[1])+kr(q[1]))/2;return 0 if abs(p[1]-q[1])>9.4*k or abs(p[0]-q[0])>13.5*k else 1e9
S_=sorted(pois(50,gp,dd),key=lambda p:p[1])
for x,y in S_:
    k=kr(y);a(f'<g class="pedra" transform="translate({x:.1f} {y:.1f}) scale({k:.2f})"><ellipse rx="10" ry="7.5" fill="#cfe9ff" opacity=".35"/><ellipse rx="7.6" ry="5" fill="url(#bl)" stroke="#0f2f52" stroke-width="1"/><ellipse cx="-2.6" cy="-1.7" rx="2.6" ry="1.2" fill="#fff" opacity=".8"/></g>')
# --- cabana (porta oberta)
CX,BY=165,484
a(f'<circle cx="{CX}" cy="{BY-30}" r="120" fill="url(#h)" opacity=".55"/><rect x="{CX+34}" y="{BY-168}" width="17" height="48" fill="#6b5a4c"/>'+''.join(f'<circle cx="{CX+44+i*5}" cy="{BY-174-i*13}" r="{5+i*1.8}" fill="#e8eef5" opacity="{.5-i*.1}"/>' for i in range(4)))
a(f'<rect x="{CX-68}" y="{BY-84}" width="136" height="84" fill="#8a5a2b"/><path d="M{CX-74} {BY-82} L{CX} {BY-150} L{CX+74} {BY-82}Z" fill="#8a5a2b"/><path d="M{CX-82} {BY-78} L{CX} {BY-153} L{CX+82} {BY-78}" fill="none" stroke="#38210f" stroke-width="15" stroke-linejoin="round"/>')
for i in range(6):a(f'<rect x="{CX-68}" y="{BY-84+i*14}" width="136" height="2.6" fill="#5e3a18"/>'+''.join(f'<circle cx="{CX+s*68}" cy="{BY-77+i*14}" r="6" fill="#c98a4b" stroke="#6b4423" stroke-width="1.6"/>' for s in(-1,1)))
for x in(CX-42,CX+42):a(f'<circle cx="{x}" cy="{BY-50}" r="30" fill="url(#h)"/><rect x="{x-14}" y="{BY-64}" width="28" height="27" rx="2" fill="#5e3a18"/>'+''.join(f'<rect x="{x-11+i*12}" y="{BY-61+j*11.5}" width="10" height="9.5" fill="#ffd77e"/>' for i in(0,1) for j in(0,1)))
a(f'<rect x="{CX-17}" y="{BY-56}" width="34" height="56" rx="5" fill="#4a2b12"/><rect x="{CX-13}" y="{BY-52}" width="26" height="52" rx="3" fill="url(#dins)"/><path d="M{CX+13} {BY-52} l14 5 v52 l-14 -5Z" fill="#6b4020" stroke="#4a2b12"/><circle cx="{CX+24}" cy="{BY-20}" r="1.8" fill="#ffd84a"/>')
# --- cami de pissarra
pc=lambda y:(lambda k:CX+44*math.sin(k*2.6)-10*k)((y-BY)/(H-BY))
FU='M50 76V64M50 66C42 68 37 63 40 57C33 56 32 48 38 45C34 39 39 32 45 34C46 27 54 27 55 34C61 32 66 39 62 45C68 48 67 56 60 57C63 63 58 68 50 66Z'
y=BY+9;i=0
while y<H+10:
    k=.42+1.25*(y-BY)/(H-BY);x=pc(y)+(-1)**i*7*k
    a(f'<g transform="translate({x:.1f} {y:.1f}) scale({k:.2f}) rotate({R.uniform(-5,5):.0f})"><ellipse cy="2.5" rx="22" ry="9" fill="#173a26" opacity=".6"/><path d="M-21 0 Q-18 -8 -4 -8.5 Q14 -9 20 -3 Q23 4 12 7 Q-6 10 -17 6 Q-22 4 -21 0Z" fill="#3d4650"/><path d="M-15 -2 Q-6 -6 8 -5" stroke="#7d8a97" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>');y+=21*k;i+=1
# --- roure i 50 glans
TX,TY=322,430
a(f'<ellipse cx="{TX}" cy="628" rx="58" ry="9" fill="#173f26" opacity=".5"/><path d="M{TX-15} 628 Q{TX-9} 560 {TX-13} 500 L{TX+13} 500 Q{TX+9} 560 {TX+17} 628 Q{TX} 621 {TX-15} 628Z" fill="#6b4423"/><path d="M{TX-6} 520 L{TX-40} 470 M{TX+6} 520 L{TX+36} 474" stroke="#6b4423" stroke-width="9" stroke-linecap="round"/>')
CO=[(-46,34,36),(44,36,38),(-58,-8,32),(56,-10,34),(-34,-50,36),(32,-54,38),(0,0,62),(0,-74,30),(0,50,34)]
for dx,dy,r in CO:a(f'<circle cx="{TX+dx}" cy="{TY+dy+4}" r="{r}" fill="#1f5a35"/>')
for dx,dy,r in CO:a(f'<circle cx="{TX+dx-2}" cy="{TY+dy-2}" r="{r-3}" fill="#2f7a45"/>')
def gg():
    x,y=R.uniform(238,382),R.uniform(330,518)
    return (x,y) if any(math.hypot(x-TX-dx,y-TY-dy)<r-8 for dx,dy,r in CO) else None
for x,y in pois(50,gg,lambda p,q:16.2):
    a(f'<g class="gla" transform="translate({x:.1f} {y:.1f}) rotate({R.uniform(-16,16):.0f}) scale(.62)"><circle r="17" fill="url(#h)" opacity=".55"/><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#f0ad4e" stroke="#7a4f1c" stroke-width="1.4"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#8a5d36" stroke="#4a2d12" stroke-width="1"/><path d="M0 -11v-4" stroke="#4a2d12" stroke-width="2" stroke-linecap="round"/></g>')
# --- 50 hepàtiques
FX,FY=316,712
BX,BYY=124,716
kf=lambda y:.42+.62*(y-400)/(H-400)
def gf():
    y=414+(H-14-414)*R.random()**.85;x=R.uniform(10,W-10);k=kf(y);m=13*k
    if y>BY-8 and abs(x-pc(y))<31*(.42+1.25*(y-BY)/(H-BY))+m:return
    if abs(x-BX)<50+m and BYY-62<y<BYY+44:return
    if abs(x-rc(y))<rw(y)/2+m:return
    if 84-m<x<246+m and y<BY+10:return
    if x>220 and y<545:return
    if abs(x-TX)<22 and y<640:return
    if abs(x-FX)<72 and FY-62<y<FY+58:return
    if x+m>W-2:return
    return x,y
FP=sorted(pois(50,gf,lambda p,q:23*(kf(p[1])+kf(q[1]))/2),key=lambda p:p[1])
for x,y in FP:
    k=kf(y);a(f'<g class="flor" transform="translate({x:.1f} {y:.1f}) scale({k*.82:.2f})"><path d="M0 4 Q2 14 0 21" stroke="#1f5a30" stroke-width="2.4" fill="none"/>'+''.join(f'<ellipse cy="-7.6" rx="4.8" ry="7.8" transform="rotate({i*60})" fill="#c09af0" stroke="#7b55b8" stroke-width=".9"/>' for i in range(6))+'<circle r="3.9" fill="#f6f2ff"/><circle r="1.4" fill="#cfe6b0"/></g>')
# --- foguera i amics
a(f'<circle cx="{FX}" cy="{FY}" r="88" fill="url(#h)" opacity=".9"/>')
a(f'<image href="{PAU}" x="{FX-66}" y="{FY-50}" width="58" height="75.8"/>')
put(A['QUERALT'],FX+42,FY-8,56,(0,0,100,100),flip=1)
put(A['BIEL'],FX-13,FY-22,24,(0,0,100,100))
put(A['ROC'],FX+18,FY+40,72,(0,0,130,70))
a(f'<g transform="translate({FX+2} {FY+6})"><path d="M-14 6 L14 1 M-14 1 L14 6" stroke="#5a3414" stroke-width="5" stroke-linecap="round"/><path d="M0 -26 C10 -14 12 -6 8 1 Q0 6 -8 1 C-12 -7 -5 -12 0 -26Z" fill="#ff8c2a"/><path d="M0 -13 C5 -7 6 -3 4 1 Q0 3 -4 1 C-6 -4 -2 -7 0 -13Z" fill="#ffd65a"/></g>')
# --- cistell de vimet ple de monedes
def mon(x,y,d,rot=0,q=.9):a(f'<g class="moneda" transform="translate({x:.1f} {y:.1f}) rotate({rot:.0f}) scale({d/100:.3f} {d*q/100:.3f}) translate(-50 -50)"><circle cx="50" cy="50" r="46" fill="url(#or)" stroke="#9a6204" stroke-width="6"/><circle cx="50" cy="50" r="35" fill="none" stroke="#8a5200" stroke-width="3" opacity=".5"/><path d="{FU}" fill="#c98a12" stroke="#8a5200" stroke-width="3" stroke-linejoin="round"/></g>')
a(f'<g transform="translate({BX} {BYY})"><circle cy="-14" r="66" fill="url(#h)" opacity=".7"/><ellipse cy="37" rx="44" ry="7" fill="#173f26" opacity=".6"/><path d="M-31 -14 C-36 -24 -20 -30 0 -30 C20 -30 36 -24 31 -14Z" fill="#7d5f38"/><ellipse cy="-15" rx="29" ry="9" fill="#3f2a14"/></g>')
for row,(yy,hw,n) in enumerate(((-35,7,2),(-30,14,3),(-24,19,4),(-18,23,5),(-12,23,5))):
    for q in range(n):mon(BX+(q-(n-1)/2)*(2*hw/(n-1))+R.uniform(-1,1),BYY+yy+R.uniform(-1.5,1.5),17,R.uniform(-30,30),R.uniform(.75,.95))
a(f'<g transform="translate({BX} {BYY})"><path d="M-29 -10 C-46 6 -47 30 -36 36 Q0 43 36 36 C47 30 46 6 29 -10 Q0 4 -29 -10Z" fill="#c9a66b" stroke="#6b4a22" stroke-width="2" stroke-linejoin="round"/><path d="M14 -5 C30 8 34 24 24 38 Q32 38 36 36 C47 30 46 6 29 -10Z" fill="#a9854c" opacity=".6"/><g stroke="#8f6c38" stroke-width="1" opacity=".55" fill="none"><path d="M-38 8 Q0 20 38 8 M-41 17 Q0 29 41 17 M-40 26 Q0 37 40 26 M-24 -5 Q-34 14 -26 37 M-12 -1 Q-17 18 -13 39 M0 1 V40 M12 -1 Q17 18 13 39"/></g><path d="M-33 -17 Q-37 -8 -29 -5 Q0 9 29 -5 Q37 -8 33 -17 Q0 1 -33 -17Z" fill="#dcbd86" stroke="#6b4a22" stroke-width="2" stroke-linejoin="round"/><path d="M-20 -8 l-2 7 M-8 -5 l-1 8 M6 -5 l1 8 M19 -8 l2 7" stroke="#a9854c" stroke-width="1.6" stroke-linecap="round"/><g transform="translate(-2 20) rotate(-6)"><rect x="-10" y="-8" width="20" height="16" rx="2" fill="#7fa05a" stroke="#4f6b34" stroke-width="1"/><path d="M-13 -5h5M-13 4h5M8 -5h5M8 4h5M-5 -11v5M5 -11v5M-5 6v5M5 6v5" stroke="#f3e3bd" stroke-width="1.5" stroke-linecap="round"/></g></g>')
mon(BX+47,BYY+34,15,12,.6);mon(BX-46,BYY+37,15,-10,.6)
a('</svg>')
s=''.join(o);open('final-sac.svg','w').write(s)
print({k:s.count(f'class="{k}"') for k in('estel','gla','pedra','flor','moneda')})
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':W,'height':H},device_scale_factor=3);g.set_content('<body style="margin:0">'+s);g.screenshot(path='final-amb-sac.png')
