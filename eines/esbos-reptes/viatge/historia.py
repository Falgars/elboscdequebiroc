# EL VIATGE COM UNA HISTÒRIA (prova, 1-1-2027): una vegada a la setmana, 5 jocs amb una escena abans de cada un. Les 4 primeres pistes donen una lletra; l'última, totes les que falten. Es pot parar i continuar. Fa historia/*.html
# EN PROVA: aquesta és la 1a ciutat. La 2a, guardada sencera a ciutat-2-historia.py i .src.html (idea: 4 ciutats que es van repetint). web.py ho posa a l'app.
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)));S0=open('viatge.py').read();exec(S0[:S0.index("JOCS=[('gent'")]) # textos i plantilles de viatge.py
OH='stroke="#2a1a0e" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"'
pont=f'<rect width="200" height="150" fill="#cfe9f5"/><rect y="92" width="200" height="58" fill="#4f93c9"/><path d="M0 84Q100 34 200 84V104H168Q160 72 128 76T88 104H72Q66 78 40 82T14 104H0z" fill="#c8402c" {OH}/><path d="M0 70Q100 20 200 70M30 60v14M65 48v14M100 44v14M135 48v14M170 60v14" fill="none" stroke="#2a1a0e" stroke-width="4"/><path d="M20 126h34M96 134h44" stroke="#a9d4ee" stroke-width="4" stroke-linecap="round"/>'
moli=f'<rect width="200" height="150" fill="#cfe3ee"/><path d="M0 122h200v28H0z" fill="#8fc06a"/><path d="M78 126L87 62H113L122 126z" fill="#a8703a" {OH}/><path d="M84 62Q100 40 116 62z" fill="#5c3a1e" {OH}/><rect x="93" y="104" width="14" height="22" fill="#4a2c16" {OH}/><g transform="rotate(20 100 62)">'+''.join(f'<g transform="rotate({a} 100 62)"><path d="M100 62V6" {OH}/><path d="M101 12h15v38h-15z" fill="#fff8e6" {OH}/><path d="M101 25h15M101 37h15" stroke="#2a1a0e" stroke-width="1.500"/></g>' for a in(0,90,180,270))+f'</g><circle cx="100" cy="62" r="4" fill="#2a1a0e"/>'
TAP=[[dict(id=i,op=o,d=d) for i,o,d in[('el tramvia',['la moto','el tramvia','l’avió','el cavall'],em('🚋','#cfe0ea')),('el pont',['la font','el semàfor','el pont','la clau'],W(pont)),('el vaixell',['el vaixell','el taxi','l’avió','la moto'],em('⛴️','#bfe3f2')),('el gat',['el gos','el cavall','el peix','el gat'],em('🐈','#e9dcc0')),('la guitarra',['la poma','la guitarra','el paraigua','la fulla'],em('🎸','#e9c9a0'))]],
 [dict(art=a,w=w,id=a+('' if a=='l’' else ' ')+w,d=d) for a,w,d in[('la','barca',em('⛵','#bfe3f2')),('l’','arbre',em('🌳','#dcebc4')),('el','gos',em('🐕','#e9dcc0')),('la','bicicleta',em('🚲','#cfe0ea')),('el','tren',em('🚆','#cfe0ea'))]]]
i=tapat_.index('const N=');e=tapat_.index('const GLA',i);tapat_=tapat_[:i]+'const N='+js(TAP)+';\n'+tapat_[e:]
x=COM[0][2];x.update(i='Cada amic hi va d’una manera: amb tramvia, amb metro o a peu.',x=['El Roc hi va a peu.','La Queralt no hi va amb metro.'],p=[['Roc','a peu','👣'],['Queralt','amb tramvia','🚋'],['Pau','amb metro','🚇']],o=[['amb tramvia','🚋'],['amb metro','🚇'],['a peu','👣']],a='amb metro',s='El Roc, a peu. La Queralt, amb tramvia. El Pau, amb metro.')
COM[0][3]['t']='El menjar'
JOCS=[('gent','Matí','A l’estació',gent),('cami','Migdia','Cap a l’hotel',cami),('compres','Tarda','Les compres',tria('Tarda','Lliga caps','Les compres',COM,[0,0],'log')),('finestra','Vespre','La finestra',tapat_.replace('>Dissabte<','>Vespre<')),('maleta','Nit','La maleta',tria('Nit','Contrarellotge','Fem la maleta',[mal(0),mal(1)],[70,50],'car'))]
PIS=[('B','QUERALT','la Queralt','Hem menjat uns pastissets de crema.'),('S','ROC','el Roc','Moltes cases tenen rajoles de colors a la façana.'),('O','PAU','el Pau','Molts carrers fan pujada.'),('I','QUERALT','la Queralt','Hi ha tramvies petits i grocs.'),('AL','BIEL','el Biel','Un pont vermell, molt llarg, passa per damunt del riu.')]
# persones dretes (el Pau i l'Anna), amb els dibuixos de «Qui m'espera?»
G9=open('joc9-gent.js').read();i=G9.index('const dib = a =>');cod=G9[G9.index('const COL ='):G9.index(', PELL')]+';const tria=L=>L[0],atz=()=>0;'+G9[i:G9.index('\nconst ',i+10)]
def pers(**k):
    a=dict(pell='#e8b98c',cab='#1f1713',blancs=False,llargs=False,peca='jersei',color='verd',faldilla='',cap='',ulleres=False,barba=False,bufanda=False,dur='',pant='#39455f');a.update(k)
    return subprocess.run(['node','-e',cod+'console.log(dib(JSON.parse(process.argv[1])))',json.dumps(a)],capture_output=True,text=True,check=True).stdout.strip()
esp['PAUD']=pers();esp['ANNA']=pers(pell='#9a643d',llargs=True,peca='abric',color='groc',bufanda=True)
T1=S0[S0.index("\nFL='<svg")+1:S0.index("\nL=open(AQUI+")].replace("/prova/{j}","/historia/{j}").replace("El viatge</button>","Continua ➜</button>")
# v2 (1-1-2027): en entrar a un joc, PRIMER els nivells; després l'escena i el joc comença de seguida
T1=T1.replace("    assert '@@' not in H,(j","    H=sub1(H,\"b.onclick = () => comenca(+b.dataset.n)\",\"b.onclick = () => parent.postMessage({viatge:'nivell',n:+b.dataset.n},'*')\");H=sub1(H,'\\ninici();',\"\\naddEventListener('message', e => { if (e.source === parent && e.data && e.data.viatge === 'juga') comenca(e.data.n); });\\ninici();\")\n    assert '@@' not in H,(j",1);exec(T1)
L=open(AQUI+'/historia.src.html').read();P2=dict(JOCS=[[a,b,c] for a,b,c,_ in JOCS],PIS=PIS,ESP=esp,PONT=pont)
for a,b in(('@@DEFS',J['defs']),('@@ESTELS',J['estels']),('@@DADES',js(P2)),('@@FL',FL)):L=L.replace(a,b)
assert '@@' not in L;open(AQUI+'/historia/index.html','w').write(L);print('fet')
