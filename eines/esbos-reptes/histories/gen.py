# Dibuixos dels personatges per a les històries de la setmana → histories-dib.js (window.HDIB). Personatges del bosc i l'Anna: els de la prova del Viatge; els altres, fets amb el mateix motlle (joc9-gent.js).
import json,subprocess,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
H=open('../viatge/historia/index.html').read();i=H.index('const D = ')+10;E=json.JSONDecoder().raw_decode(H[i:])[0]['ESP']
G=open('../londres/joc9-gent.js').read();i=G.index('const dib = a =>');cod=G[G.index('const COL ='):G.index(', PELL')]+';const tria=L=>L[0],atz=()=>0;'+G[i:G.index('\nconst ',i+10)]
def pers(**k):
    a=dict(pell='#c98f62',cab='#3b2417',blancs=False,llargs=True,peca='jersei',color='groc',faldilla='',cap='',ulleres=False,barba=False,bufanda=False,dur='',pant='#39455f');a.update(k)
    return ' '.join(subprocess.run(['node','-e',cod+'console.log(dib(JSON.parse(process.argv[1])))',json.dumps(a)],capture_output=True,text=True,check=True).stdout.split())
O='stroke="#2a1a0e" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"'
def mes(s,x):return s.replace('</svg>',x+'</svg>')
D={k:E[k] for k in('BIEL','ROC','QUERALT','PAUD','ANNA')}
D['CAR']=mes(pers(cap='gorra'),f'<path d="M40 74L86 128" stroke="#7a4a22" stroke-width="6"/><path d="M62 118h46v44H62z" fill="#a9662f" {O}/><path d="M62 118l23 20l23-20" fill="#c98442" {O}/><path d="M74 104h22v16H74z" fill="#fffaf0" {O}/>')
D['MET']=mes(pers(peca='abric',color='blau').replace('#2f6fc0','#fdfdfb'),f'<path d="M51 76Q46 104 60 106T69 76" fill="none" stroke="#33363f" stroke-width="3"/><circle cx="60" cy="108" r="5" fill="#b9bec6" {O}/><rect x="84" y="146" width="36" height="28" rx="5" fill="#7a4a22" {O}/><path d="M95 146v-7h14v7" fill="none" {O}/>')
D['CUI']=mes(pers(color='vermell').replace('#c8202c','#fdfdfb'),f'<path d="M42 26V10Q30 4 40 -6Q48 -16 60 -10Q72 -16 80 -6Q90 4 78 10V26z" fill="#fff" {O}/><path d="M44 92H76V150H44z" fill="#e88232" {O}/><path d="M104 140V96" stroke="#8a5a2b" stroke-width="5"/><ellipse cx="104" cy="88" rx="8" ry="12" fill="#b9743a" {O}/>')
D['PES']=mes(pers(color='verd',cap='barret'),f'<path d="M102 150L112 -6" stroke="#8a5a2b" stroke-width="4"/><path d="M112 -6Q124 40 118 92" fill="none" stroke="#555" stroke-width="1.500"/><text x="106" y="112" font-size="22">🐟</text>')
T=lambda e,x,y,z:f'<text x="{x}" y="{y}" font-size="{z}">{e}</text>'
DAV=lambda c:f'<path d="M44 88H76V152H44z" fill="{c}" {O}/>'
D['PIN']=mes(pers(color='blau'),DAV('#fffaf0')+'<circle cx="52" cy="104" r="4" fill="#d3262f"/><circle cx="66" cy="116" r="5" fill="#2f6fc0"/><circle cx="54" cy="132" r="4.500" fill="#e8a72c"/>'+T('🎨',86,150,30))
D['FUS']=mes(pers(color='vermell'),DAV('#b98a55')+T('🔨',86,150,28))
D['JAR']=mes(pers(color='verd',cap='barret'),DAV('#d9b37a')+T('🪴',86,152,28))
D['SER']=mes(pers(color='blau'),DAV('#6b7280')+T('🔧',86,150,28))
D['VEI']=pers(color='vermell',blancs=True,ulleres=True)
D['MES']=mes(pers(color='verd',blancs=True,ulleres=True),T('📖',84,152,28))
D['FOR']=mes(pers(color='groc',blancs=True),DAV('#fffaf0')+T('🥖',84,152,28))
D['METV']=mes(pers(peca='abric',color='blau',blancs=True).replace('#2f6fc0','#fdfdfb'),f'<path d="M51 76Q46 104 60 106T69 76" fill="none" stroke="#33363f" stroke-width="3"/><circle cx="60" cy="108" r="5" fill="#b9bec6" {O}/>'+T('🩺',86,152,26))
D['MOD']=mes(pers(color='vermell',blancs=True),T('🧵',84,152,28))
D['OMAR']=pers(color='blau',llargs=False,barba=True)
D['FORN']=mes(pers(color='vermell',llargs=False,barba=True).replace('#c8202c','#fdfdfb'),f'<path d="M42 26V14Q34 8 42 0Q50 -9 60 -4Q70 -9 78 0Q86 8 78 14V26z" fill="#fff" {O}/>'+DAV('#f3e3c0')+T('🥖',84,152,28))
open('../../../histories-dib.js','w').write('/* FET per eines/esbos-reptes/histories/gen.py: no tocar a mà */\nwindow.HDIB='+json.dumps(D,ensure_ascii=False)+';\n');print('fet')
