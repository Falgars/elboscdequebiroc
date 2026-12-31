# LA CARTA DEL REPTE DEL DIA, BOSC: 3 propostes. Cuques de llum = pistes que queden (abans, llibres)
import re
ns={};s0=open('llisa.py').read();exec(s0[:s0.index("def S():")],ns)
tau0=ns['tau'];W0=ns['W1'];globals().update({k:v for k,v in ns['A'].items() if not k.startswith('__')});tau=tau0;W1=W0
C6={};exec(open('final.py').read().split("\nP={'1':lambda")[0],C6)
q1=C6['queralt']
def kb():
    s='<rect y="552" width="390" height="228" fill="#e9dfd0"/>'
    for i,r in enumerate(('qwertyuiop','asdfghjklç','zxcvbnm·⌫','àèéíïòóúü')):
        n=len(r);w=(382-(n-1)*4)/(n+(.6 if i==2 else 0));x=4
        for c in r:
            ww=w*(1.6 if c=='⌫' else 1);y=560+i*54
            s+=f'<rect x="{x:.1f}" y="{y+3}" width="{ww:.1f}" height="46" rx="9" fill="#c9bba4"/><rect x="{x:.1f}" y="{y}" width="{ww:.1f}" height="46" rx="9" fill="{"#ffe9a8" if i==3 else "#f3d9b5" if c=="⌫" else "#fffaf0"}"/>'+(T(x+ww/2,y+31,c,24,'#2a1a0e') if c!='⌫' else f'<g transform="translate({x+ww/2} {y+23})"><path d="M-14 0L-5 -9H13V9H-5zM0 -4L7 4M7 -4L0 4" fill="none" stroke="#2a1a0e" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></g>');x+=ww+4
    return s
def cuca(x,y,k=1,on=1):
    return (f'<circle cx="{x}" cy="{y}" r="{20*k}" fill="url(#glow)"/>' if on else '')+f'<g transform="translate({x} {y}) scale({k})"><path d="M-2 -5Q-13 -13 -11 -2zM2 -5Q13 -13 11 -2z" fill="#dff0fa" opacity=".85"/><ellipse cy="-4" rx="3.6" ry="4.6" fill="#4a2a10"/><ellipse cy="4" rx="4.4" ry="6" fill="{"#ffe45c" if on else "#8a8a80"}"/></g>'
altaveu=lambda x,y:f'<circle cx="{x}" cy="{y}" r="23" fill="#f3e3c3"/><path d="M{x-10} {y-4}h5l7 -6v20l-7 -6h-5z" fill="#5c3510"/><path d="M{x+6} {y-5}q4 5 0 10M{x+10} {y-9}q8 9 0 18" stroke="#5c3510" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
def niv(x,y):
    return f'<rect x="{x}" y="{y}" width="126" height="42" rx="21" fill="#2f9e44"/>'+T(x+13,y+28,'🌱 Fàcil',17,'#fff','start')+qd(x+105,y+21,22)+f'<rect x="{x+134}" y="{y}" width="138" height="42" rx="21" fill="#fff" stroke="#e2c99a" stroke-width="2"/>'+T(x+147,y+28,'🌳 Difícil',17,'#5c3510','start')+qd(x+251,y+21,22)
def text(x,y):
    return T(x,y,'Quin edifici',26,'#2a1a0e','start')+T(x,y+31,'del Regne Unit és?',26,'#2a1a0e','start')+niv(x-2,y+47)+f'<rect x="{x+20}" y="{y+134}" width="250" height="30" rx="8" fill="#ffeab0"/>'+T(x,y+121,'1.  És a Londres.',19,'#2a1a0e','start')+T(x,y+155,'2.  És molt alt.',19,'#2a1a0e','start')
def caselles(y,f='#fff'):
    s=T(46,y+34,'el',23,f)
    for i in range(6):x=66+i*47+(14 if i>2 else 0);s+=f'<rect x="{x}" y="{y}" width="42" height="50" rx="10" fill="#fff8e6" stroke="{"#ffb703" if i==0 else "#e2c99a"}" stroke-width="{4 if i==0 else 3}"/>'
    return s
def boto(y):return f'<rect x="92" y="{y+4}" width="206" height="46" rx="23" fill="#0d1430" opacity=".35"/><rect x="92" y="{y}" width="206" height="46" rx="23" fill="#ffe9a8"/>'+cuca(116,y+23,1.05)+T(134,y+30,'Una altra pista',18.5,'#5c3510','start')
sobres='<circle cx="0" cy="0" r="0"/><rect x="334" y="12" width="46" height="46" rx="13" fill="#fff8e6"/><g transform="translate(357 35)"><rect x="-15" y="-14" width="26" height="18" rx="3" fill="#f2d9a8" stroke="#8a5a2b" stroke-width="2"/><rect x="-11" y="-7" width="26" height="19" rx="3" fill="#fff" stroke="#8a5a2b" stroke-width="2"/><path d="M-10 -6L2 4L14 -6" fill="none" stroke="#8a5a2b" stroke-width="2"/></g>'
def dalt():return fl+T(72,45,'Repte del dia',26,'#fff','start')+sobres
def nit():
    s=fons(470);return s
def tronc(d=0):return C6['mir'](C6['roureE'](1)) if d else ''
# 1: el paper surt del sobre obert
def X1():
    s=nit()+dalt()
    s+=''.join(cuca(x,y,1.25) for x,y in((150,82),(195,74),(240,82)))
    s+='<path d="M20 236L195 120L370 236V400H20z" fill="#d9a75f" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/>'
    s+='<rect x="34" y="104" width="322" height="282" rx="10" fill="#0d1430" opacity=".25"/><rect x="34" y="100" width="322" height="290" rx="10" fill="#fffaf0"/>'+T(54,132,'Avui',17,'#8a5a2b','start')+altaveu(326,130)+text(54,166)
    s+='<path d="M20 330L195 398L370 330V414a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10z" fill="#efc583" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/><path d="M24 420L150 382M366 420L240 382" stroke="#8a5a2b" stroke-width="2.5" opacity=".6"/>'
    return s+caselles(436)+boto(498)+kb()
# 2: el paper penjat de la corda, amb la Queralt a sobre
def X2():
    s=nit()+dalt()
    s+=tau(18,108,354,308,W1,7,0)+f'<g>{q1(300,116,.8,1)}</g>'
    s+='<rect x="36" y="128" width="318" height="270" rx="8" fill="#5a3416" opacity=".35"/><rect x="36" y="124" width="318" height="270" rx="8" fill="#fffaf0"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="#e2542f" stroke="#8a2410" stroke-width="2"/><circle cx="{x-2}" cy="{y-2}" r="2" fill="#fff" opacity=".8"/>' for x,y in((50,136),(340,136)))
    s+=T(66,152,'Avui',17,'#8a5a2b','start')+altaveu(322,174)+text(54,186)
    s+=''.join(cuca(x,y,1.25) for x,y in((70,84),(118,90),(166,84)))
    return s+caselles(434)+boto(496)+kb()
# 3: la carta desplegada, amb els plecs, i el fanal que la il·lumina
def X3():
    s=nit()+dalt()
    s+='<path d="M-10 92Q120 74 400 96" stroke="#2f1a08" stroke-width="20" fill="none"/><path d="M-10 89Q120 71 400 93" stroke="#7f5128" stroke-width="13" fill="none"/>'
    s+=C6['fanal'](62,146,92,170,1.05)+''.join(f'<path d="M{x} 88V{y-14}" stroke="#d9b277" stroke-width="0"/>'+cuca(x,y,1.35) for x,y in((150,132),(212,124),(274,132)))
    s+='<g transform="translate(0 86)"><path d="M26 82L364 78L368 170L364 262L368 330L22 334L27 250L22 168z" fill="#0d1430" opacity=".3" transform="translate(0 6)"/><path d="M26 82L364 78L368 170L364 262L368 330L22 334L27 250L22 168z" fill="#fffaf0"/><path d="M22 168L368 170L364 262L27 250z" fill="#f6ecd6"/></g>'
    s+=T(48,194,'Avui',17,'#8a5a2b','start')+altaveu(330,200)+text(48,226)
    return s+caselles(434)+boto(496)+kb()
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
im=[]
DD=DEF.replace('</defs>','')+C6['DEF'].split('<defs>')[1]
with sync_playwright() as p:
    pg=p.chromium.launch().new_context(viewport={'width':390,'height':780},device_scale_factor=2).new_page();pg.goto('http://localhost:8123/avis.html')
    for i,f in enumerate((X1,X2,X3)):
        pg.evaluate("s=>{document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}",f'<svg viewBox="0 0 390 780" style="position:fixed;inset:0;width:390px;height:780px;max-width:none">{DD}{f()}</svg>');pg.evaluate("document.fonts.load('800 30px Quicksand')");pg.wait_for_timeout(500);pg.screenshot(path=f'/tmp/c{i}.png');im.append(Image.open(f'/tmp/c{i}.png').convert('RGB'))
o=Image.new('RGB',(2410,1680),'#fff');d=ImageDraw.Draw(o);ft=ImageFont.truetype('../../lletres/Quicksand.ttf',56);ft.set_variation_by_axes([700])
for i,m in enumerate(im):o.paste(m,(20+i*800,100));d.text((410+i*800,52),str(i+1),font=ft,fill='#2f5d3a',anchor='mm')
o.save('La carta.png');o.resize((1205,840)).save('/tmp/t2.png')
