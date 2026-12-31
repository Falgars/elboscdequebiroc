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
FL='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="#5c3510" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
EST='''#app{height:100svh!important}.nv em .qmk{--qs:30px}.nv em .qmk b{color:#fff!important}
#surt{position:absolute;left:14px;top:12px;width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center;z-index:3}#ini h1{left:auto!important;right:104px;top:-50px!important}
#cartes{margin:18px auto 0;display:flex;align-items:center;gap:9px;min-height:50px;padding:4px 20px;border-radius:17px;background:#fff8e6;color:#5c3510;font-size:19px;text-decoration:none;box-shadow:0 5px 0 #c9a66b}
.fin{display:flex;align-items:stretch;gap:9px;width:100%;flex:none}.fin .b{flex:1;display:grid;place-items:center;min-height:50px!important;padding:4px 6px!important;margin:0!important;font-size:18px!important;line-height:1.1;text-decoration:none;text-align:center}.fin #torna{flex:0 0 54px;font-size:30px!important;line-height:1}#fi #pr{flex:none;height:54px}
@media (max-height:640px){.fin .b{min-height:44px!important}#fi #pr{height:36px}}
'''
def una(s,a,b):
    assert s.count(a)==1,(a[:60],s.count(a));return s.replace(a,b)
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
L=open('llista7.html').read()
for a,b in(('@@DEFS',J['defs']),('@@ESTELS',J['estels']),('@@I',js({k:I[k] for k in('jer','log','car','ord','que','rel','tap')})),('@@FL',FL)):L=L.replace(a,b)
assert '@@' not in L;open(A+'reptes-dia.html','w').write(L);print('fet')
