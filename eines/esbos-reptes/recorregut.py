# REPTE DEL DIA, EL RECORREGUT SENCER (31-12-2026): Facil = tries i escrius; Dificil = penses i escrius; premi = gla, i moneda si sobra alguna pista
s0=open('models.py').read();exec(s0[:s0.index("# MODEL 1: totes")])
PI=['És a Londres.','És molt alt.','A dalt té un rellotge molt gran.','El rellotge té quatre cares.','Al costat hi passa un riu:|el Tàmesi.']
def pista(y,n,nou=0,h=42):
    L=PI[n-1].split('|');h=h+18*(len(L)-1)
    return f'<rect x="28" y="{y}" width="334" height="{h}" rx="12" fill="{"#ffe9a8" if nou else "#f6ecd6"}"/><circle cx="50" cy="{y+h/2}" r="15" fill="#e88232"/>'+T(50,y+h/2+7,str(n),19,'#fff')+''.join(T(76,y+h/2+6.5+(i-(len(L)-1)/2)*21,l,18,'#2a1a0e','start') for i,l in enumerate(L))
def cuq(x,y,n,k=1.15,p=38):return ''.join(cuca(x+(i-(n-1)/2)*p,y,k) for i in range(n))
gla=lambda x,y,z:f'@GLA {x-z/2} {y-z/2} {z}@'
mon=lambda x,y,z:f'@MON {x-z/2} {y-z/2} {z}@'
O=['el palau de Buckingham','el Big Ben','el castell d’Edimburg','el pont de la Torre']
def opc(y,off=(),ok=None):
    s=''
    for i,o in enumerate(O):
        s+=f'<g opacity="{.38 if i in off else 1}">'+bot(16,y+i*70,358,o,'#2f9e44' if ok==i else '#fff8e6','#1f6b2e' if ok==i else '#c9a66b','#fff' if ok==i else '#2a1a0e',h=56,z=22)+'</g>'
    return s
def nivells():
    s=cap()+paper(92,196)+T(195,140,'Quin edifici',30,'#2a1a0e')+T(195,176,'del Regne Unit és?',30,'#2a1a0e')+cuq(195,222,5,1.5,46)+T(195,268,'Tens 5 pistes',19,'#8a5a2b')
    s+=bot(16,330,358,'','#2f9e44','#1f6b2e',h=112)+T(122,378,'🌱 Fàcil',29,'#fff','start')+T(195,416,'Tria i escriu',19,'#fff')
    s+=bot(16,468,358,'','#8a5a2b','#5a3416',h=112)+T(116,516,'🌳 Difícil',29,'#fff','start')+T(195,554,'Pensa i escriu',19,'#fff')
    return s
def f1():return cap()+paper(76,336)+pregunta(114)+pista(166,1,1)+cuq(195,236,4)+bot(58,268,274,'Vull la pista 2',h=48,z=21)+T(195,384,'Quin és? Toca’l.',21,'#2a1a0e')+opc(436)
def f2():return cap()+paper(76,336)+pregunta(114)+pista(166,1)+pista(214,2,1)+cuq(195,284,3)+bot(58,312,274,'Vull la pista 3',h=48,z=21)+T(195,394,'No és aquest. Torna-ho a provar.',18.5,'#a34c12')+opc(436,(2,))
def esc(t='Ara escriu-ho:'):return cap()+paper(84,326)+T(195,122,'Molt bé!',25,'#2f7a47')+f'<circle cx="195" cy="232" r="92" fill="#e6f5fb"/>'+bigben(195,234,.82)+T(195,366,'el Big Ben',34,'#2a1a0e')+altaveu(326,354)+T(195,396,'',16)+T(195,446,t,21,'#ffe08a')+cas(464)+kb()
def d1():return cap()+paper(84,440)+pregunta(124,27)+pista(186,1)+pista(236,2,1)+cuq(195,330,3,1.6,52)+T(195,382,'Queden 3 pistes',19,'#8a5a2b')+T(195,470,'Ja saps què és?',26,'#2a1a0e')+bot(16,556,358,'Sí, ho vull escriure','#2f9e44','#1f6b2e',h=62,z=24)+bot(16,640,358,'No, vull la pista 3',h=62,z=24)
def d2():return cap()+paper(84,222)+pregunta(122)+pista(176,1)+pista(226,2)+T(195,350,'Escriu què és:',22,'#ffe08a')+cas(370)+bot(66,450,258,'Vull la pista 3',h=48,z=21)+kb()
def d3():
    s=cap()+paper(76,390)+pregunta(112);y=160
    for i in range(1,6):s+=pista(y,i,i==5,40);y+=46
    return s+T(195,446,'Ja no queden pistes',18.5,'#8a5a2b')+bot(16,500,358,'Ho vull escriure','#2f9e44','#1f6b2e',h=62,z=24)+bot(16,584,358,'Ensenya’m la resposta',h=62,z=24)
def fin(k):  # 0 en sobren, 1 cap, 2 raco
    if k==2:s=f'<rect width="390" height="780" fill="#fff1d8"/>'+fl+T(72,45,'Repte del dia',26,'#3d2410','start')+sobres
    else:s=cap()
    s+=paper(84,300)+T(195,124,'Molt bé!',27,'#2f7a47')+f'<circle cx="195" cy="222" r="82" fill="#e6f5fb"/>'+bigben(195,224,.73)+T(195,346,'el Big Ben',34,'#2a1a0e')+altaveu(326,334)
    c='#3d2410' if k==2 else '#fff'
    if k==0:s+=cuq(195,412,3,1.5,48)+T(195,456,'T’han sobrat 3 pistes!',22,'#ffe08a')+gla(140,520,84)+mon(250,520,76)
    if k==1:s+=T(195,428,'Has llegit totes les pistes.',21,'#ffe08a')+gla(195,508,96)
    if k==2:s+=T(195,428,'T’han sobrat 3 pistes!',22,'#8a5a2b')+f'<circle cx="195" cy="502" r="38" fill="#2f9a47" stroke="#fff" stroke-width="5"/><path d="M177 503l13 13l24 -27" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
    if k!=1:s+=bot(36,600,318,'Llegeix les altres pistes','#fff8e6','#c9a66b','#5c3510',h=56,z=21)
    return s+bot(36,680,318,'Dies anteriors',h=56,z=22)
DD=DEF.replace('</defs>','')+C6['DEF'].split('<defs>')[1]
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
with sync_playwright() as p:
    pg=p.chromium.launch().new_context(viewport={'width':390,'height':780},device_scale_factor=2).new_page();pg.goto('http://localhost:8123/avis.html');pg.add_script_tag(url='/simbols.js');pg.add_script_tag(url='/espurnes.js')
    for nm,L in(('Repte 1 Facil',((nivells,'Tries el nivell'),(f1,'Llegeixes i tries'),(f2,'Si t’equivoques'),(esc,'L’escrius'))),('Repte 2 Dificil',((d1,'Primer penses'),(d2,'Després escrius'),(d3,'Si no ho saps'),(lambda:esc('Escriu-ho tu:').replace('Molt bé!','És el Big Ben'),'Ho aprens'))),('Repte 3 Premi',((lambda:fin(0),'Et sobren pistes'),(lambda:fin(1),'Les has obert totes'),(lambda:fin(2),'Al racó')))):
        n=len(L);o=Image.new('RGB',(10+800*n,1680),'#fff');d=ImageDraw.Draw(o);ft=ImageFont.truetype('../../lletres/Quicksand.ttf',52);ft.set_variation_by_axes([700])
        for i,(f,t) in enumerate(L):
            pg.evaluate("""s=>{const E={GLA:ESP.GLA,MON:ESP.COIN};s=s.replace(/@(GLA|MON) ([\\d.]+) ([\\d.]+) ([\\d.]+)@/g,(m,k,x,y,z)=>E[k].replace(/<svg([^>]*)>/,(a,b)=>'<svg'+b.replace(/ (width|height|class|style)="[^"]*"/g,'')+` x="${x}" y="${y}" width="${z}" height="${z}">`));document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}""",f'<svg viewBox="0 0 390 780" style="position:fixed;inset:0;width:390px;height:780px;max-width:none">{DD}{f()}</svg>');pg.evaluate("document.fonts.load('800 30px Quicksand')");pg.wait_for_timeout(400);pg.screenshot(path='/tmp/y.png');o.paste(Image.open('/tmp/y.png').convert('RGB'),(10+i*800,100));d.text((400+i*800,52),f'{i+1}. {t}' if 'Premi' not in nm else t,font=ft,fill='#2f5d3a',anchor='mm')
        o.save(nm+'.png');o.resize((o.width*2//5,672)).save(f'/tmp/q{nm[6]}.png')
s=Image.new('RGB',(1284,2016),'#fff')
for i in(1,2,3):s.paste(Image.open(f'/tmp/q{i}.png'),(0,(i-1)*672))
s.save('/tmp/t2.png')
