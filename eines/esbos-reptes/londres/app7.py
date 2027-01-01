# FA ../../../repte-*.html (els set jocs del Repte del dia, dins de l'app) a partir de les plantilles d'aquí. No tocar els repte-*.html a mà
import json,re,subprocess
exec(open('dades7.py').read())
A='../../../';J=json.loads(open(A+'reptes-dib.js').read().split('window.RDIB = ')[1].rstrip().rstrip(';'))
VD=json.loads(subprocess.run(['node','-e',"global.window={};require('/home/claude/elboscdequebiroc/reptes-vent-dib.js');const V=window.VENT_DIB,K=JSON.parse(process.argv[1]);console.log(JSON.stringify(Object.fromEntries(K.map(k=>{if(!V[k])throw k;return[k,V[k]]}))))",json.dumps(sum(CD,[]))],capture_output=True,text=True,check=True).stdout)
def casa(k):return [carta(dict(q=q,a=a,f=f),3+k,VD[CD[k][i]]) for i,(q,a,f) in enumerate(CA[k])]
def cap1(s):return s
js=lambda x:json.dumps(x,ensure_ascii=False).replace('</script','<\\/script')
def tria(dia,nom,tema,dades,seg,tip):
    H=open('plantilla-tria.html').read()
    for a,b in(('@@DIA',dia),('@@NOM',nom),('@@TEMA',tema),('@@DADES',js(dades)),('@@SEG',js(seg)),('@@TIP',js(tip))):H=H.replace(a,b)
    return H
P={'logica':tria('Dilluns','Lliga caps','Llegeix i pensa',LOG,[0,0],'log'),'carta':tria('Dimarts','Una carta de…','Londres',LON,[0,0],'car'),'ordre':open('plantilla-ordre.html').read(),
 'misteris':open('plantilla-misteris.html').read().replace('@@DADES',js(MIS)).replace('@@DIB',js(MDIB)),'rellotge':tria('Divendres','Contrarellotge','Coses de casa',[casa(0),casa(1)],[70,50],'car'),'tapat':open('plantilla-tapat.html').read(),'jeroglific':open('plantilla-jeroglific.html').read()}
def escolta(nom,sub,js_,css):
    H=open('plantilla-escolta.html').read()
    for a,b in(('@@NOM',nom),('@@SUB',sub),('@@CSS',css),('@@JS',open(js_).read())):H=H.replace(a,b)
    return H
P['cami']=escolta('Per on hi vaig?','Escolta i tria el carrer.','joc8-cami.js','''#camp{overflow:hidden;background:#e9dfcf}#mapa{display:block;width:100%;height:100%;font-family:Quicksand,sans-serif;font-weight:700}.fl{cursor:pointer;transition:opacity .2s}.fl .r{fill:#2f6fc0;stroke:#fff;stroke-width:4}.fl.si .r{fill:#2f8a3e}.fl.mal .r{fill:#d63c2c}.anant .fl{opacity:0;pointer-events:none}.fl{outline:none}.fl:focus-visible .r{stroke:#ffe08a}.arr{display:flex;flex-direction:column;align-items:center;font-size:24px}.arr u{text-decoration:none;font-size:72px;line-height:1.15}@media (max-height:600px){.arr u{font-size:50px}}''')
def una0(s,a,b):
    assert s.count(a)==1,a[:50];return s.replace(a,b)
C=escolta('D’on són les postals?','Mira, escolta i tria la ciutat.','joc11-ciutats.js','''#dit p{font-size:clamp(20px,5.9vw,25px)}#camp{display:flex;flex-direction:column;gap:12px}#esc{position:relative;flex:1;min-height:0}#corda{position:absolute;left:-10px;top:0;width:calc(100% + 20px);height:13%;overflow:visible}.dia{position:absolute;padding:0;background:none;transition:left .6s ease,top .6s ease,width .6s ease,height .6s ease,transform .6s ease,opacity .35s}.dia svg{display:block;width:100%;height:100%;background:#fff;border:6px solid #fffdf6;border-radius:5px;box-shadow:0 4px 9px rgba(5,10,35,.5)}
.dia.fora{left:5%;top:-16%;width:90%;height:78%;opacity:0;pointer-events:none;transform:rotate(-9deg)}.dia.gran{left:3%;top:10%;width:94%;height:80%;z-index:4;transform:rotate(-1deg)}.feta{width:30.5%;height:33%;z-index:2}.feta svg{border-width:4px}.feta.q0{left:1.500%;top:7%;transform:rotate(-4deg)}.feta.q1{left:34.700%;top:9.500%;transform:rotate(2.500deg)}.feta.q2{left:68%;top:7%;transform:rotate(-2deg)}.feta.q3{left:13%;top:45%;width:74%;height:54%;z-index:1;transform:rotate(1.500deg)}.feta.q3 svg{border-width:7px}
@media (max-height:620px){.feta.q3{left:22%;width:56%}}
.feta:not(.q3)::before{content:"";position:absolute;left:50%;top:-10px;width:11px;height:25px;margin-left:-5px;border-radius:3px;background:linear-gradient(90deg,#d9a860 46%,#8a5a2b 46% 54%,#d9a860 54%);box-shadow:0 1px 2px rgba(0,0,0,.5);z-index:2}
#op{flex:none;height:clamp(126px,22svh,156px);display:grid;grid-template:1fr 1fr/1fr 1fr;gap:11px;padding:0 4px 5px;opacity:0}#op.surt{opacity:1;transition:opacity .4s}#op button{border-radius:16px;background:#fff8e6;color:#2a1a0e;font-size:clamp(21px,6.2vw,25px);line-height:1.05;padding:3px 6px;box-shadow:0 5px 0 #c9a66b}#op .si{background:#2f8a3e;color:#fff;box-shadow:0 5px 0 #1d5a29}#op .mal{background:#d63c2c;color:#fff;box-shadow:0 5px 0 #8f2116;animation:ny .4s}#op .no{opacity:.45}
.ciu{display:flex;flex-wrap:wrap;justify-content:center;gap:9px}.ciu span{width:30%;font-size:16.5px;line-height:1.15}.ciu svg{display:block;width:100%;height:clamp(54px,11svh,84px);border-radius:12px;border:4px solid #c9bba4;margin-bottom:3px}.ciu .si svg{border-color:#4cc264}''')
C=una0(C,'<button class="nv m" data-n="1"><b>🌿</b><span>Mitjà</span><em></em></button>','');C=una0(C,'<button class="nv d" data-n="2">','<button class="nv d" data-n="1">')
C=una0(C,"['Fes el mitjà', 'Fes el difícil', 'Fes el fàcil'][k]","['Fes el difícil', 'Fes el fàcil'][k]");P['ciutats']=una0(C,'comenca((k + 1) % 3)','comenca((k + 1) % 2)')
# v618: passat a Vocabulari (Plantes → Flors); la versió de Reptes, a pendent/repte-flors.html
# P['flors']=open('plantilla-flors.html').read().replace('@@FLORS',js(json.load(open('flors.json'))))
P['places']=escolta('Quina plaça és?','Escolta i toca la plaça.','joc12-places.js','''#pla{height:100%;display:flex;flex-direction:column;gap:11px}#pla button{flex:1;min-height:0;padding:0;border-radius:16px;overflow:hidden;background:#cfe6f2;border:5px solid #fffaf0;box-shadow:0 4px 0 #b9a67f}#pla svg{display:block;width:100%;height:100%}#pla .si{border-color:#2f9e44;box-shadow:0 0 0 4px #2f9e44}#pla .mal{border-color:#d63c2c;box-shadow:0 0 0 4px #d63c2c;animation:ny .4s}#pla .no{opacity:.45}#camp{padding:5px}.trob2{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.trob2 span{width:calc(50% - 3px);height:76px;border-radius:10px;overflow:hidden;border:4px solid #c9bba4}.trob2 .si{border-color:#4cc264}.trob2 svg{display:block;width:100%;height:100%}#ini .amb{padding-top:0!important;overflow:hidden}#ini .amb h2{color:#2a1a0e;font-size:23px}.ent{display:block;align-self:stretch;width:auto;margin:0 -16px;height:clamp(112px,24svh,200px)}.amb h1{display:none}''')
P['gent']=escolta('A l’estació','Qui t’espera? Escolta i toca la persona.','joc9-gent.js','''#ini .amb{padding-top:0!important;overflow:hidden}#ini .amb h2{color:#2a1a0e;font-size:23px}.ent{display:block;align-self:stretch;width:auto;margin:0 -16px;height:clamp(96px,22svh,190px)}.amb h1{display:none}.ent svg{overflow:visible}#gent{height:100%;display:grid;gap:9px}.g3{grid-template:repeat(2,minmax(0,1fr))/repeat(4,1fr)}.g3 button{grid-column:span 2}.g3 button:last-child{grid-column:2/4}.g4{grid-template:repeat(2,minmax(0,1fr))/repeat(2,1fr)}.g6{grid-template:repeat(2,minmax(0,1fr))/repeat(3,1fr)}#gent button{position:relative;padding:6px 2px 2px;border-radius:16px;background:#f3ead8;box-shadow:0 4px 0 #b9a67f;overflow:hidden}#gent svg{display:block;width:100%;height:100%;overflow:visible}#gent .si{background:#c9efc9;box-shadow:0 0 0 5px #2f9e44}#gent .mal{background:#ffd0c8;box-shadow:0 0 0 5px #d63c2c;animation:ny .4s}#gent .no{opacity:.45}#camp{padding:5px}.trob{display:flex;gap:5px}.trob span{flex:1;background:#f3ead8;border-radius:10px;padding:3px 0;border:3px solid #c9bba4}.trob .si{border-color:#4cc264;background:#e4f6e4}.trob svg{display:block;width:100%;overflow:visible}''')
FL='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="#5c3510" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
EST='''#app{height:100svh!important}.nv em .qmk{--qs:30px}.nv em .qmk b{color:#fff!important}
#surt{position:absolute;left:14px;top:12px;width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center;z-index:3}#ini h1{left:auto!important;right:104px;top:-50px!important}
#cartes{margin:18px auto 0;display:flex;align-items:center;gap:9px;min-height:50px;padding:4px 20px;border-radius:17px;background:#fff8e6;color:#5c3510;font-size:19px;text-decoration:none;box-shadow:0 5px 0 #c9a66b}
.fin{display:flex;align-items:stretch;gap:9px;width:100%;flex:none}.fin .b{flex:1;display:grid;place-items:center;min-height:50px!important;padding:4px 6px!important;margin:0!important;font-size:18px!important;line-height:1.1;text-decoration:none;text-align:center}.fin #torna{flex:0 0 54px;font-size:30px!important;line-height:1}#fi #pr{flex:none;height:54px}
@media (max-height:640px){.fin .b{min-height:44px!important}#fi #pr{height:36px}}
'''
def una(s,a,b):
    assert s.count(a)==1,(a[:60],s.count(a));return s.replace(a,b)
P.pop('gent') # v621 (ella): fora de la web; còpia a pendent/repte-gent.html
for j,H in P.items():
    H=re.sub(r'/\* Lletra Quicksand.*?\*/\n@font-face\{.*?\}\n','',H,flags=re.S);assert '@@FONT' not in H
    H=re.sub(r'<meta name="claude:search"[^>]*>\n?','',H);H=re.sub(r'<title>.*?</title>',lambda m:m.group(0).replace('</title>',' · Quebiroc</title>'),H,flags=re.S)
    H=una(H,'<meta charset="utf-8">','<meta charset="utf-8">\n<!-- FET per eines/esbos-reptes/londres/app7.py: no tocar a mà -->\n<script src="porta.js"></script><script src="nivells.js"></script>\n<meta name="theme-color" content="#222c60"><link rel="manifest" href="manifest.webmanifest?v=4"><link rel="icon" href="icons/icon.svg">\n<link href="lletres/lletres.css" rel="stylesheet">')
    H=una(H,'</style>',EST+'</style>')
    for a,b in(('@@DEFS',J['defs']),('@@QUERALT',J['queralt']),('@@ESTELS',J['estels'])):H=H.replace(a,b)
    H=una(H,'const GLA = @@GLA, MON = @@MON, ',"const JOC = '"+j+"', GLA = '', MON = '', ")
    H=una(H,"e.innerHTML = !fets[i] ? '<u></u>' : GLA + (fets[i] > 1 ? MON + (fets[i] > 2 ? fets[i] - 1 : '') : '')","e.innerHTML = DIA.marca(JOC, i)")
    H=una(H,"$('pr').innerHTML = fets[k] > 1 ? MON : GLA;","DIA.fi(JOC, k);")
    H=re.sub(r'<div class="dos">(.*?)</div>',r'\1',H);H,n=re.subn(r'<button class="b" id="alt"></button><button class="b c" id="torna">Torna a jugar</button>','<div class="fin"><button class="b" id="alt"></button><a class="b c" href="reptes-dia.html#prest">Un altre joc</a><button class="b c" id="torna" aria-label="Torna a jugar">↻</button></div>',H);assert n==1,j
    H=una(H,'<section class="pan" id="ini">',f'<section class="pan" id="ini"><a id="surt" href="reptes.html" aria-label="Torna a Reptes">{FL}</a>')
    if j=='misteris':H=una(H,"DIA.marca(JOC, i)","DIA.marca(JOC, +e.closest('.nv').dataset.n)")
    i=H.index('id="ini"');e=H.index('</section>',i);H=H[:e]+'<a id="cartes" href="reptes-dia.html#prest">✉️ Les altres cartes</a>'+H[e:]
    i=H.index('<script>\n{');H=H[:i]+'<script src="simbols.js"></script><script src="colors-data.js"></script><script src="espurnes.js"></script><script src="repte-dia.js"></script>\n'+H[i:]
    assert '@@' not in H,(j,re.findall('@@\w+',H));open(A+f'repte-{j}.html','w').write(H)
# --- la llista: set sobres
S7=open('../sobres7.py').read();G={};exec(S7[S7.index("S='stroke"):S7.index('F=[(')],G);I=G['I'];S=G['S']
I['log']=G['ic'](f'<path d="M13 42C2 30 16 20 26 28S46 40 45 24S28 8 24 16" fill="none" stroke="#3a2412" stroke-width="7" stroke-linecap="round"/><path d="M13 42C2 30 16 20 26 28S46 40 45 24S28 8 24 16" fill="none" stroke="#e88232" stroke-width="3" stroke-linecap="round"/><circle cx="13" cy="43" r="7" fill="#5f9fd6" {S}/><circle cx="24" cy="14" r="7" fill="#ffd45e" {S}/>')
I['cam']=G['ic'](f'<path d="M28 50V30Q28 20 38 20H46" fill="none" stroke="#3a2412" stroke-width="13" stroke-linecap="round"/><path d="M28 50V30Q28 20 38 20H42" fill="none" stroke="#5f9fd6" stroke-width="8" stroke-linecap="round"/><path d="M38 7L53 20L38 33z" fill="#5f9fd6" {S}/><rect x="6" y="8" width="17" height="17" rx="3" fill="#f2b84b" {S}/>')
I['gen']=G['ic'](f'<path d="M11 51Q11 31 28 31T45 51z" fill="#5f9fd6" {S}/><circle cx="28" cy="21" r="12" fill="#e8b98c" {S}/><ellipse cx="28" cy="13" rx="19" ry="4" fill="#a8703a" {S}/><path d="M18 12Q18 3 28 3T38 12z" fill="#a8703a" {S}/>')
I['ciu']=G['ic'](f'<g transform="rotate(-7 28 28)"><rect x="4" y="12" width="48" height="33" rx="2" fill="#fffdf6" {S}/><rect x="9" y="17" width="38" height="23" fill="#bfe0f2"/><path d="M9 40V34Q20 28 30 33T47 31V40z" fill="#4f9562"/><path d="M27 33L31 19L35 33z" fill="#8a6242" {S}/><circle cx="16" cy="22" r="3.500" fill="#ffd23e"/></g>')
I['pla']=G['ic'](f'<path d="M8 44Q9 52 28 52T48 44z" fill="#b9bec6" {S}/><ellipse cx="28" cy="43" rx="20" ry="5" fill="#6db7dd" {S}/><path d="M28 42V20M28 20Q14 14 12 38M28 20Q42 14 44 38" fill="none" stroke="#3f93c9" stroke-width="4" stroke-linecap="round"/>')
I['flo']='<svg class="ic" viewBox="0 0 56 56"><path d="M28 54V30" stroke="#2f8a3c" stroke-width="4.5"/><g fill="#ef6f9a" stroke="#3a2412" stroke-width="2.4">'+''.join(f'<ellipse cx="28" cy="11" rx="6.5" ry="9" transform="rotate({a} 28 21)"/>' for a in range(0,360,60))+'</g><circle cx="28" cy="21" r="6.5" fill="#ffd45e" stroke="#3a2412" stroke-width="2.4"/></svg>'
L=open('llista7.html').read()
for a,b in(('@@DEFS',J['defs']),('@@ESTELS',J['estels']),('@@I',js({k:I[k] for k in('jer','log','car','ord','que','rel','tap','cam','gen','flo','ciu','pla')})),('@@FL',FL)):L=L.replace(a,b)
assert '@@' not in L;open(A+'reptes-dia.html','w').write(L);print('fet')
