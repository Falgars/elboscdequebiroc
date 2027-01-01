# EL VIATGE (prova, 1-1-2027): 7 jocs que ja tenim, amb textos del viatge. Cada joc acabat = gla o moneda + una PISTA (postal amb una lletra) que va a la maleta. Fa prova/*.html. Ciutat: Londres (7 lletres)
import os,json,re
os.chdir(os.path.dirname(os.path.abspath(__file__)));AQUI=os.getcwd();os.chdir('../londres')
A7=open('app7.py').read();exec(A7[:A7.index("FL='<svg")]);esp=json.load(open(AQUI+'/esp.json'))
par=lambda c:f'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 20V33Q20 37 24 37T28 33" fill="none" stroke="#2a1a0e" stroke-width="2.400"/><path d="M4 21Q5 5 20 5T36 21Q32 17 28 21Q24 17 20 21Q16 17 12 21Q8 17 4 21z" fill="{c}" stroke="#2a1a0e" stroke-width="2" stroke-linejoin="round"/></svg>'
# --- 3. El pla del dia (ordre)
ORD=[[dict(t='El viatge amb tren',o=[['comprar el bitllet','🎫'],['pujar al tren','🚆'],['baixar del tren','🚉'],['arribar a l’hotel','🏨']]),
 dict(t='Al matí, a l’hotel',o=[['despertar-se','⏰'],['dutxar-se','🚿'],['vestir-se','👕'],['sortir al carrer','🚪']]),
 dict(t='Al restaurant',o=[['seure a taula','🪑'],['mirar la carta','📖'],['demanar el plat','🗣️'],['menjar','🍽️'],['pagar','💳']]),
 dict(t='Un dia, del matí a la nit',o=[['el matí','🌅'],['el migdia','🌞'],['la tarda','🌤️'],['el vespre','🌆'],['la nit','🌕']]),
 dict(t='Enviar una postal',o=[['comprar la postal','🖼️'],['escriure la postal','✍️'],['tirar-la a la bústia','📮'],['l’amiga la llegeix','👩']])],[
 dict(t='El viatge amb avió',o=[[x,''] for x in('arribar a l’aeroport','passar el control','pujar a l’avió','volar','baixar de l’avió','recollir la maleta')]),
 dict(t='Una nit d’hotel',o=[[x,''] for x in('reservar l’habitació','arribar a l’hotel','agafar la clau','dormir','tornar la clau')]),
 dict(t='L’horari dels trens',o=[['un quart de nou','8.15'],['dos quarts de nou','8.30'],['tres quarts de nou','8.45'],['les nou','9.00'],['un quart de deu','9.15']]),
 dict(t='D’abans a després',o=[[x,''] for x in('abans-d’ahir','ahir','avui','demà','demà passat')]),
 dict(t='De més curt a més llarg',o=[[x,''] for x in('una hora','un dia','una setmana','un mes','un any')])]]
# --- 4. Notícies dels amics
q=lambda t,x,q,a,f,s,d={},**k:dict(t=t,x=x,q=q,o=[[y,d.get(y,'')] for y in([a]+f)],a=a,s=s,**k)
NOT=[[q('El temps',['Avui plou.','Porto el paraigua i les botes.'],'Quin temps fa?','plou',['fa sol','neva'],'Avui plou.',{'plou':'🌧️','fa sol':'☀️','neva':'❄️'}),
 q('L’habitació',['L’hotel és petit.','L’habitació té dos llits i una finestra.'],'Quants llits hi ha?','dos llits',['un llit','tres llits'],'Hi ha dos llits.'),
 q('El dinar',['He dinat peix amb patates.','Era molt bo!'],'Què ha dinat?','peix',['sopa','arròs'],'Ha dinat peix amb patates.',{'peix':'🐟','sopa':'🥣','arròs':'🍚'}),
 q('El parc',['Hem anat al parc.','Hi hem vist molts esquirols.'],'Què han vist al parc?','esquirols',['ànecs','cavalls'],'Han vist molts esquirols.',{'esquirols':'🐿️','ànecs':'🦆','cavalls':'🐎'}),
 q('Demà',['Avui hem anat al museu.','Demà anirem al mercat.'],'On aniran demà?','al mercat',['al museu','al cinema'],'Demà aniran al mercat.',{'al mercat':'🧺','al museu':'🏛️','al cinema':'🎬'})],[
 q('El tren',['El tren havia de sortir a les nou.','Ha sortit mitja hora més tard.'],'A quina hora ha sortit?','a dos quarts de deu',['a les nou','a dos quarts de nou','a les deu'],'Ha sortit a dos quarts de deu.'),
 q('El museu',['Volíem entrar al museu, però era tancat.','Per això hem passejat vora el riu.'],'Per què no han entrat al museu?','perquè era tancat',['perquè era car','perquè plovia','perquè era lluny'],'El museu era tancat.'),
 q('La gorra',['El Roc volia la gorra blava, però no n’hi havia.','N’ha comprat una de groga.'],'De quin color és la gorra que ha comprat?','groga',['blava','verda','negra'],'Ha comprat una gorra groga.'),
 q('L’autobús',['L’autobús era ple.','Hem esperat el següent i hem pogut seure.'],'Què han fet?','han esperat un altre autobús',['han anat a peu','han agafat un taxi','han tornat a l’hotel'],'Han esperat un altre autobús.'),
 q('El sopar',['La Queralt no tenia gana i ha pres un te.','El Pau s’ha menjat el seu plat i el d’ella.'],'Qui ha menjat més?','el Pau',['la Queralt','tots dos igual'],'El Pau ha menjat més.')]]
# --- 5. Les compres (lògica)
COM=[[dict(t='Els regals',i='Cada amic compra un regal diferent: una tassa, un llibre o una gorra.',x=['La Queralt compra un llibre.','El Roc no compra la gorra.'],q='Què compra el Biel?',p=[['Queralt','llibre','📘'],['Roc','tassa','☕'],['Biel','gorra','🧢']],o=[['una tassa','☕'],['un llibre','📘'],['una gorra','🧢']],a='una gorra',s='La Queralt, un llibre. El Roc, una tassa. El Biel, una gorra.'),
 dict(t='El paraigua',i='Cada amic té un paraigua diferent: groc, blau o vermell.',x=['El Biel té el paraigua groc.','El Roc no té el paraigua blau.'],q='De quin color és el paraigua del Pau?',p=[['Biel','groc',par(G)],['Roc','vermell',par(R)],['Pau','blau',par(B)]],o=[['groc',par(G)],['blau',par(B)],['vermell',par(R)]],a='blau',s='El Biel, groc. El Roc, vermell. El Pau, blau.'),
 dict(t='Com van al museu?',i='Cada amic hi va d’una manera: amb autobús, amb metro o a peu.',x=['El Roc hi va a peu.','La Queralt no hi va amb metro.'],q='Com hi va el Pau?',p=[['Roc','a peu','👣'],['Queralt','amb autobús','🚌'],['Pau','amb metro','🚇']],o=[['amb autobús','🚌'],['amb metro','🚇'],['a peu','👣']],a='amb metro',s='El Roc, a peu. La Queralt, amb autobús. El Pau, amb metro.'),
 dict(t='El dinar',i='Cada amic menja un plat diferent: sopa, peix o amanida.',x=['El Pau menja peix.','El Biel no menja sopa.'],q='Què menja la Queralt?',p=[['Pau','peix','🐟'],['Biel','amanida','🥗'],['Queralt','sopa','🥣']],o=[['sopa','🥣'],['peix','🐟'],['amanida','🥗']],a='sopa',s='El Pau, peix. El Biel, amanida. La Queralt, sopa.'),
 dict(t='L’habitació',i='Hi ha tres habitacions: la 1, la 2 i la 3. Cada amic dorm en una.',x=['La Queralt dorm a la 2.','El Biel no dorm a la 3.'],q='On dorm el Pau?',p=[['Queralt','2',''],['Biel','1',''],['Pau','3','']],o=[['a la 1',''],['a la 2',''],['a la 3','']],fix=1,a='a la 3',s='El Biel, a la 1. La Queralt, a la 2. El Pau, a la 3.')],[
 dict(t='Les visites',i='De dilluns a dijous, cada dia van a un lloc: el museu, el parc, el mercat i el castell.',x=['Dilluns van al museu.','Van al parc l’endemà del museu.','Dijous no van al mercat.'],q='Quin dia van al castell?',p=[['museu','dilluns',''],['parc','dimarts',''],['mercat','dimecres',''],['castell','dijous','']],fix=1,o=[['dilluns',''],['dimarts',''],['dimecres',''],['dijous','']],a='dijous',s='Dilluns, el museu. Dimarts, el parc. Dimecres, el mercat. Dijous, el castell.'),
 dict(t='La cua del museu',x=['El Biel és el primer de la cua.','El Pau és just darrere del Biel.','La Queralt és davant del Roc.'],q='Qui és al final de la cua?',p=[['Biel','1',''],['Pau','2',''],['Queralt','3',''],['Roc','4','']],o=[['el Biel',''],['el Pau',''],['la Queralt',''],['el Roc','']],a='el Roc',s='La cua és: el Biel, el Pau, la Queralt i el Roc.'),
 dict(t='Les maletes',x=['La maleta de la Queralt pesa més que la del Pau.','La del Roc pesa menys que la del Pau.','La del Biel pesa més que la de la Queralt.'],q='Qui té la maleta que pesa menys?',p=[['Biel','1',''],['Queralt','2',''],['Pau','3',''],['Roc','4','']],o=[['el Biel',''],['la Queralt',''],['el Pau',''],['el Roc','']],a='el Roc',s='De més pes a menys: el Biel, la Queralt, el Pau i el Roc.'),
 dict(t='A la cafeteria',i='Cada amic pren una cosa diferent: te, cafè o suc.',x=['Qui pren te menja pastís.','El Roc pren cafè.','El Pau no menja pastís.'],q='Què pren la Queralt?',p=[['Roc','cafè',''],['Pau','suc',''],['Queralt','te','']],o=[['te',''],['cafè',''],['suc','']],a='te',s='El Roc, cafè. El Pau, suc. La Queralt, te.'),
 dict(t='Els seients del tren',i='Els tres seients són de costat: el 5, el 6 i el 7.',x=['La Queralt seu al mig.','El Biel no seu al 7.'],q='On seu el Roc?',p=[['Biel','5',''],['Queralt','6',''],['Roc','7','']],o=[['al 5',''],['al 6',''],['al 7','']],fix=1,a='al 7',s='El Biel, al 5. La Queralt, al 6. El Roc, al 7.')]]
# --- 7. La maleta (contrarellotge)
MAL=[[('Em portes quan plou.|M’obres i no et mulles.','el paraigua',[['la gorra','La gorra no s’obre.'],['la clau','La clau no va bé per a la pluja.']],'☂️'),
 ('Som dues.|Ens portes als peus.','les sabates',[['les ulleres','Les ulleres van a la cara.'],['les claus','Les claus no van als peus.']],'👞'),
 ('Tinc una pantalla.|Serveixo per trucar.','el mòbil',[['el llibre','El llibre no té pantalla.'],['el mapa','El mapa no té pantalla.']],'📱'),
 ('Serveixo per rentar.|Em poses pasta.','el raspall de dents',[['la pinta','La pinta és per als cabells.'],['el pijama','El pijama és per dormir.']],'🪥'),
 ('Tinc moltes pàgines.|Em llegeixes al tren.','el llibre',[['la clau','La clau no té pàgines.'],['el paraigua','El paraigua no té pàgines.']],'📖')],[
 ('Soc un document.|Porto el teu nom i la teva foto.','el passaport',[['el mapa','El mapa no porta el teu nom.'],['el diari','El diari no és un document teu.'],['la clau','La clau no és un document.']],'🛂'),
 ('Soc de roba.|Em poses per dormir.','el pijama',[['l’abric','L’abric és per sortir al carrer.'],['el banyador','El banyador és per nedar.'],['la corbata','La corbata no és per dormir.']],'P'),
 ('Vaig al coll.|Em portes quan fa fred.','la bufanda',[['els guants','Els guants van a les mans.'],['la gorra','La gorra va al cap.'],['els mitjons','Els mitjons van als peus.']],'🧣'),
 ('Tinc un cable.|Dono bateria al mòbil.','el carregador',[['la càmera','La càmera no dona bateria.'],['el rellotge','El rellotge no dona bateria.'],['la pinta','La pinta no té cable.']],'🔌'),
 ('Soc de paper.|T’ensenyo els carrers.','el mapa',[['la postal','La postal és per escriure als amics.'],['el bitllet','El bitllet és per pujar al tren.'],['la revista','La revista és per llegir.']],'🗺️')]]
PIJ=json.loads(subprocess.run(['node','-e',"global.window={};require('/home/claude/elboscdequebiroc/reptes-vent-dib.js');console.log(JSON.stringify(window.VENT_DIB['r20|pijama']))"],capture_output=True,text=True,check=True).stdout)
def mal(k):return [carta(dict(q=a,a=b,f=f),3+k,PIJ if d=='P' else em(d)) for a,b,f,d in MAL[k]]
# --- 6. Des de la finestra (dibuix tapat)
O='stroke="#2a1a0e" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"'
bus=f'<rect width="200" height="150" fill="#cfe0ea"/><path d="M0 116h200v34H0z" fill="#8f949c"/><rect x="26" y="14" width="148" height="112" rx="12" fill="#d3262f" {O}/><path d="M26 68h148" stroke="#fff" stroke-width="5"/>'+''.join(f'<rect x="{36+i*33}" y="25" width="27" height="30" rx="3" fill="#cfeaf7" {O}/>'+(f'<rect x="{36+i*33}" y="78" width="27" height="26" rx="3" fill="#cfeaf7" {O}/>' if i<3 else '') for i in range(4))+f'<rect x="138" y="76" width="26" height="50" rx="3" fill="#8f1d22" {O}/><circle cx="58" cy="128" r="13" fill="#24262b" {O}/><circle cx="118" cy="128" r="13" fill="#24262b" {O}/>'
rel=f'<rect width="200" height="150" fill="#c6dcec"/><path d="M0 128Q100 118 200 128V150H0z" fill="#8fb96f"/><path d="M78 62h44v78H78z" fill="#d9b06a" {O}/><path d="M88 96v40M100 96v40M112 96v40" stroke="#a87b3a" stroke-width="3"/><path d="M78 34L100 4L122 34z" fill="#7a5a34" {O}/><rect x="72" y="34" width="56" height="54" fill="#e6c68a" {O}/><circle cx="100" cy="61" r="21" fill="#fffdf2" {O}/><path d="M100 61V46M100 61L110 66" {O}/>'
TAP=[[dict(id=i,op=o,d=d) for i,o,d in[('el taxi',['el tren','el taxi','la moto','l’avió'],W(taxi)),('la nòria',['la nòria','el pont','el vaixell','la bicicleta'],W(noria)),('el corb',['el gat','el peix','el corb','el cavall'],W(corb)),('el vaixell',['l’autobús','el vaixell','la moto','el tren'],em('⛴️','#bfe3f2')),('el rellotge',['la font','el semàfor','el pont','el rellotge'],W(rel))]],
 [dict(art=a,w=w,id=a+('' if a=='l’' else ' ')+w,d=d) for a,w,d in[('l’','autobús',W(bus)),('el','metro',METRO),('l’','esquirol',em('🐿️','#bcd9a5')),('l’','ànec',em('🦆','#bfe3f2')),('el','semàfor',em('🚦','#cfe0ea'))]]]
TAP[1]=[dict(x,art=x['art']) for x in TAP[1]]
def sub1(s,a,b):
    assert s.count(a)==1,(a[:70],s.count(a));return s.replace(a,b)
H=open('plantilla-ordre.html').read();i=H.index('const N=[[');e=H.index(']]}]];',i)+6;ordre_=H[:i]+'const N='+js(ORD)+';'+H[e:]
ordre_=ordre_.replace('<title>Posa-ho en ordre','<title>El pla del dia').replace('<h2>Posa-ho en ordre</h2><h3>El temps passa</h3>','<h2>Posa-ho en ordre</h2><h3>El pla del dia</h3>').replace('>Dimecres<','>Dimecres<')
H=open('plantilla-tapat.html').read();i=H.index('const N=[[');e=H.index('const GLA',i);tapat_=H[:i]+'const N='+js(TAP)+';\n'+H[e:]
tapat_=tapat_.replace('<title>El dibuix tapat','<title>Des de la finestra').replace('<h3>Animals</h3>','<h3>Des de la finestra</h3>').replace('<h1>Animals<','<h1><').replace('Quin animal és?','Què és?').replace('És aquest animal:','És això:')
cami=P['cami'];i=cami.index('DEST = [[');e=cami.index(']];',i)+3;cami=cami[:i]+"DEST = [['l’hotel', '🏨', 'a l’hotel']];"+cami[e:];cami=sub1(cami,"['l’hotel', '🏨'], ['la font'","['la font'").replace('<h3>Per on hi vaig?</h3><h2>Escolta i tria el carrer.</h2>','<h3>Cap a l’hotel</h3><h2>Escolta i tria el carrer.</h2>')
gent=P['gent'].replace('<h3>A l’estació</h3><h2>Qui t’espera? Escolta i toca la persona.</h2>','<h3>A l’estació</h3><h2>Qui ens espera? Escolta i toca la persona.</h2>')
JOCS=[('gent','Dilluns','A l’estació',gent),('cami','Dimarts','Cap a l’hotel',cami),('ordre','Dimecres','El pla del dia',ordre_),('noticies','Dijous','Notícies dels amics',tria('Dijous','Notícies dels amics','Llegeix el missatge',NOT,[0,0],'log')),('compres','Divendres','Les compres',tria('Divendres','Lliga caps','Les compres',COM,[0,0],'log')),('finestra','Dissabte','Des de la finestra',tapat_),('maleta','Diumenge','Fem la maleta',tria('Diumenge','Contrarellotge','Fem la maleta',[mal(0),mal(1)],[70,50],'car'))]
PIS=[('N','QUERALT','la Queralt','Aquí plou sovint. Porta el paraigua!'),('E','ROC','el Roc','Un riu molt ample passa pel mig de la ciutat.'),('S','PAU','el Pau','Els cotxes van per l’esquerra.'),('O','QUERALT','la Queralt','A la tarda, hem pres te amb llet.'),('R','BIEL','el Biel','He volat vora un rellotge molt gran, dalt d’una torre.'),('D','ROC','el Roc','Hem pujat a una roda enorme, vora el riu.'),('L','PAU','el Pau','Els autobusos són vermells i tenen dos pisos.')]
FL='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="#5c3510" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
EST=A7[A7.index("EST='''")+7:A7.index("'''\ndef una(")]+'#surt{border:0;padding:0}.nv em u{display:block;width:26px;height:26px;border-radius:7px;background:#dcd8cc;border:2px solid #b9b4a4}'
FONT='@font-face{font-family:Quicksand;font-weight:300 700;src:url(Quicksand.ttf)}\n'
FONS='<path d="M0 690Q100 660 210 684T390 670V780H0z" fill="#3a6b56"/>'
for j,dia,nom,H in JOCS:
    H=re.sub(r'/\* Lletra Quicksand.*?\*/\n@font-face\{.*?\}\n','',H,flags=re.S);H=re.sub(r'<meta name="claude:search"[^>]*>\n?','',H)
    H=sub1(H,'</title>','</title><meta name="claude:search" content="Un joc curt en català del Viatge del Bosc de Quebiroc. S’obre des de la pàgina principal.">')
    H=sub1(H,'<style>','<style>\n'+FONT);H=sub1(H,'</style>',EST+'</style>')
    for a,b in(('@@DEFS',J['defs']),('@@QUERALT',J['queralt']),('@@ESTELS',J['estels']),('@@GLA',js(esp['GLA'])),('@@MON',js(esp['COIN']))):H=H.replace(a,b)
    H=sub1(H,"$('pr').innerHTML = fets[k] > 1 ? MON : GLA;","{ const re = location.hash === '#fet' || fets[0] + fets[1] + (fets[2] || 0) > 1; $('pr').innerHTML = re ? MON : GLA; parent.postMessage({viatge: 'fet'}, '*'); }")
    H=re.sub(r'<div class="dos">(.*?)</div>',r'\1',H);H,n=re.subn(r'<button class="b" id="alt"></button><button class="b c" id="torna">Torna a jugar</button>','<div class="fin"><button class="b" id="alt"></button><button class="b c" onclick="parent.postMessage({viatge:\'surt\'},\'*\')">El viatge</button><button class="b c" id="torna" aria-label="Torna a jugar">↻</button></div>',H);assert n==1,j
    H=sub1(H,'<section class="pan" id="ini">',f'<section class="pan" id="ini"><button id="surt" aria-label="Torna al viatge" onclick="parent.postMessage({{viatge:\'surt\'}},\'*\')">{FL}</button>')
    H=H.replace('<h1 style="left:4px"></h1>',f'<h1 style="left:4px">{dia}</h1>')
    assert '@@' not in H,(j,re.findall(r'@@\w+',H));open(f'{AQUI}/prova/{j}.html','w').write(H)
L=open(AQUI+'/index.src.html').read()
P2=dict(JOCS=[[a,b,c] for a,b,c,_ in JOCS],PIS=PIS,ESP=esp,BUS=bus,REL=rel,NOR=noria)
for a,b in(('@@DEFS',J['defs']),('@@ESTELS',J['estels']),('@@DADES',js(P2)),('@@FL',FL)):L=L.replace(a,b)
assert '@@' not in L;open(AQUI+'/prova/index.html','w').write(L);print('fet')
