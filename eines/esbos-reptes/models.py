# REPTE DEL DIA: 3 models de LOGICA (31-12-2026), cadascun en 3 pantalles
src=open('carta.py').read();exec(src[:src.index("# 1: el paper surt del sobre obert")])
PI=['És a Londres.','És molt alt.','És una torre.','A dalt hi té un rellotge.','A dins hi ha una campana.']
def paper(y,h):return f'<rect x="16" y="{y+6}" width="358" height="{h}" rx="18" fill="#0d1430" opacity=".3"/><rect x="16" y="{y}" width="358" height="{h}" rx="18" fill="#fffaf0"/>'
def cap(q=1):return nit()+dalt()+(q1(338,122,.62,1) if 0 else '')
def pregunta(y,z=25):return T(34,y,'Quin edifici',z,'#2a1a0e','start')+T(34,y+z*1.2,'del Regne Unit és?',z,'#2a1a0e','start')+altaveu(338,y-2)
def instr(y,t):return f'<rect x="16" y="{y}" width="358" height="40" rx="20" fill="#2f5d3a"/>'+T(195,y+27,t,18,'#fff')
def pista(y,n,nou=0):return (f'<rect x="28" y="{y}" width="334" height="42" rx="12" fill="{"#ffe9a8" if nou else "#f6ecd6"}"/>')+f'<circle cx="50" cy="{y+21}" r="15" fill="#e88232"/>'+T(50,y+28,str(n),19,'#fff')+T(76,y+28,PI[n-1],19,'#2a1a0e','start')
def bot(x,y,w,t,c='#e88232',d='#a34c12',f='#fff',h=50,z=21):return f'<rect x="{x}" y="{y+5}" width="{w}" height="{h}" rx="{h/2.6}" fill="{d}"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2.6}" fill="{c}"/>'+T(x+w/2,y+h/2+z*.36,t,z,f)
def tancada(y,n,on):return f'<rect x="28" y="{y+3}" width="334" height="42" rx="12" fill="{"#a34c12" if on else "#cfc3ac"}"/><rect x="28" y="{y}" width="334" height="42" rx="12" fill="{"#e88232" if on else "#e6dcc8"}"/>'+T(195,y+29,f'Pista {n}',20,'#fff' if on else '#9b8d74')
def cas(y,txt='',ok=0):
    s=T(46,y+32,'el',23,'#fff')
    for i in range(6):
        x=66+i*47+(14 if i>2 else 0);c='BigBen'[i] if txt else ''
        s+=f'<rect x="{x}" y="{y}" width="42" height="48" rx="10" fill="{"#d9f2d9" if ok else "#fff8e6"}" stroke="{"#2f9e44" if ok else "#ffb703" if i==0 and not txt else "#e2c99a"}" stroke-width="3"/>'+(T(x+21,y+33,c,26,'#2a1a0e') if c else '')
    return s
def bigben(x,y,k=1):return f'<g transform="translate({x} {y}) scale({k})"><path d="M-22 90V-20H22V90z" fill="#e0b872" stroke="#7a4f1c" stroke-width="3"/><path d="M-12 90V22M0 90V22M12 90V22" stroke="#b98a45" stroke-width="3"/><rect x="-27" y="-48" width="54" height="54" fill="#d3a862" stroke="#7a4f1c" stroke-width="3"/><circle cy="-21" r="20" fill="#fff" stroke="#4a2a10" stroke-width="3"/><path d="M0 -21V-35M0 -21L9 -15" stroke="#2a1a0e" stroke-width="3" stroke-linecap="round"/><path d="M-27 -48L0 -104L27 -48z" fill="#5a7a6a" stroke="#2f4a3c" stroke-width="3" stroke-linejoin="round"/></g>'
def final(t):  # comu: s'apren
    s=cap()+paper(84,350)+T(195,124,t,24,'#2f7a47')+f'<circle cx="195" cy="238" r="98" fill="#e6f5fb"/>'+bigben(195,240,.88)+T(195,374,'el Big Ben',34,'#2a1a0e')+altaveu(326,362)+T(195,412,'És una torre amb un rellotge, a Londres.',16.5,'#5c3510')
    return s
# MODEL 1: totes les pistes a la vista
def m1(k):
    s=cap()+paper(76,344)+pregunta(110)
    n=(1,3,5)[k]
    for i in range(1,6):y=160+(i-1)*50;s+=pista(y,i,i==n and k) if i<=n else tancada(y,i,i==n+1)
    if k<2:s+=cas(432)+T(195,520,'Endevina-ho i escriu-ho.' if k==0 else '',18,'#ffe08a')+kb()
    else:s+=cas(432)+bot(56,494,278,'Ensenya’m la resposta',z=20,h=46)+kb()
    return s
# MODEL 2: primer penses, despres escrius
def m2(k):
    if k==0:
        s=cap()+paper(84,452)+pregunta(124,28)
        for i in(1,2):s+=pista(192+(i-1)*52,i,i==2)
        s+=''.join(cuca(x,330,1.7) for x in(140,195,250))+T(195,384,'Queden 3 pistes',18,'#8a5a2b')
        return s+T(195,474,'Ja saps què és?',24,'#2a1a0e')+bot(16,560,358,'Sí, ho vull escriure','#2f9e44','#1f6b2e',h=62,z=24)+bot(16,642,358,'No, vull la pista 3',h=62,z=24)
    if k==1:
        s=cap()+paper(84,226)+pregunta(122)
        for i in(1,2):s+=pista(176+(i-1)*50,i)
        s+=T(195,356,'Escriu què és:',22,'#ffe08a')+cas(376)+bot(76,456,238,'Vull més pistes','#fff8e6','#c9a66b','#5c3510',h=48,z=20)
        return s+kb()
    return final('Molt bé!')+bot(16,470,358,'Continua','#2f9e44','#1f6b2e',h=60,z=24)
# MODEL 3: tries la resposta
def m3(k):
    O=['el palau de Buckingham','el Big Ben','el castell d’Edimburg','el pont de la Torre']
    if k<2:
        s=cap()+paper(76,304)+pregunta(114)
        n=(1,3)[k]
        for i in range(1,n+1):s+=pista(164+(i-1)*48,i,i==n and k)
        s+=tancada(164+n*48,n+1,1)
        s+=T(195,414,'Quin és? Toca’l:',22,'#ffe08a')
        for i,o in enumerate(O):
            y=432+i*82;ok=k and i==1;fora=k and i==2
            s+=f'<g opacity="{.4 if fora else 1}">'+bot(16,y,358,o,'#2f9e44' if ok else '#fff8e6','#1f6b2e' if ok else '#c9a66b','#fff' if ok else '#2a1a0e',h=64,z=23)+'</g>'
        return s
    s=final('Molt bé!')+T(195,466,'Ara escriu-ho:',21,'#ffe08a')+cas(484)
    return s+kb()
DD=DEF.replace('</defs>','')+C6['DEF'].split('<defs>')[1]
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
with sync_playwright() as p:
    pg=p.chromium.launch().new_context(viewport={'width':390,'height':780},device_scale_factor=2).new_page();pg.goto('http://localhost:8123/avis.html')
    for nm,f,t in(('Model 1',m1,('Comences amb 1 pista','Obres les que vols','Si no ho saps')),('Model 2',m2,('Primer penses','Després escrius','Ho aprens')),('Model 3',m3,('Llegeixes i tries','Et pots equivocar','L’escrius i l’aprens'))):
        o=Image.new('RGB',(2410,1680),'#fff');d=ImageDraw.Draw(o);ft=ImageFont.truetype('../../lletres/Quicksand.ttf',50);ft.set_variation_by_axes([700])
        for i in range(3):
            pg.evaluate("s=>{document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}",f'<svg viewBox="0 0 390 780" style="position:fixed;inset:0;width:390px;height:780px;max-width:none">{DD}{f(i)}</svg>');pg.evaluate("document.fonts.load('800 30px Quicksand')");pg.wait_for_timeout(400);pg.screenshot(path='/tmp/y.png');o.paste(Image.open('/tmp/y.png').convert('RGB'),(20+i*800,100));d.text((410+i*800,52),f'{i+1}. {t[i]}',font=ft,fill='#2f5d3a',anchor='mm')
        o.save(f'Repte {nm}.png');o.resize((964,672)).save(f'/tmp/{nm[-1]}.png')
s=Image.new('RGB',(964,2016))
for i in(1,2,3):s.paste(Image.open(f'/tmp/{i}.png'),(0,(i-1)*672))
s.save('/tmp/t2.png')
