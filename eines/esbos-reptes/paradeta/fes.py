# LA PARADETA D'EN PAU, setmana pilot: un sol fitxer per provar (no es publica a la web) → /tmp/paradeta.html
import re,base64,os,subprocess,json
A=os.path.dirname(os.path.abspath(__file__));W=A+'/../../../';r=lambda p:open(W+p).read()
G=open(A+'/../londres/joc9-gent.js').read();i=G.index('const dib = a =>');cod=G[G.index('const COL ='):G.index(', PELL')]+';const tria=L=>L[0],atz=()=>0;'+G[i:G.index('\nconst ',i+10)]
lei=subprocess.run(['node','-e',cod+'console.log(dib(JSON.parse(process.argv[1])))',json.dumps(dict(pell='#c98f62',cab='#1f1713',blancs=False,llargs=True,peca='abric',color='blau',faldilla='',cap='',ulleres=False,barba=False,bufanda=False,dur='',pant='#5a4632'))],capture_output=True,text=True,check=True).stdout
m=r('historia.js')
def t(a,b):
    global m
    assert m.count(a)==1,(a[:60],m.count(a));m=m.replace(a,b)
i=m.index('  /* EL CAU (v623');j=m.index('  /* ───── NIVELLS');m=m[:i]+open(A+'/llibreta.js').read()+m[j:]
t("const {L, DIES} = HISTORIES, D = HDIES,","const {DIES} = HISTORIES, L = [PILOT.h], D = window.HDIES,")
t("setmana(h, c); else torna(); }","llibreta(c); else llibreta(); }")
t("${ult && !E.ok ? 'Resol el misteri' : CAU() ? 'El llibre' : 'Les pistes'}","La llibreta")
t("if (ult && !E.ok && !nova) return resol(); ","")
t("${HDIB[C.qui]}<p>","${HDIB[C.qui0].replace('0 0 120 226', '14 4 92 130')}<p>")
t("Guarda la pista ➜","Apunta-ho a la llibreta ➜")
t("['la Rosa', 'de la Rosa']","['la Marta', 'de la Marta']")
t("  CAU() ? llibre(D.ara()) : cau();","  casa();")
t("E = D.est(h), nova","E = D.est(0), nova")
m=m.replace("s.map(x => `<p>${x}</p>`).join('')}<button","s.map(x => `<p>${x}</p>`).join('')}<button")
h=r('historia.html');css=h[h.index('<style>')+7:h.index('</style>')]
font=base64.b64encode(open(W+'lletres/Quicksand.ttf','rb').read()).decode()
css2=open(A+'/estil.css').read()
stub='''window.HDIES=(()=>{const K='quebiroc-paradeta-prova';let E={f:[0,0,0,0,0,0],ok:0};try{E=JSON.parse(localStorage.getItem(K))||E}catch{}return{N:1,est:()=>E,desa(){try{localStorage.setItem(K,JSON.stringify(E))}catch{}},surten:()=>6,visible:()=>true,seg:()=>E.f.findIndex(x=>!x),ara:()=>0}})();
window.QREP=(()=>{const K='quebiroc-paradeta-fets';let F={};try{F=JSON.parse(localStorage.getItem(K))||{}}catch{}return{marca:u=>`<b class="mk ${F[u]?'f':''}">${F[u]?'✓':''}</b>`,acaba(u){const n=!F[u];F[u]=1;try{localStorage.setItem(K,JSON.stringify(F))}catch{}return{gla:n}}}})();'''
js=[r('simbols.js'),r('espurnes.js'),stub,r('histories-dib.js'),'HDIB.LEI='+json.dumps(' '.join(lei.split()))+';',r('histories-data.js'),open(A+'/dades.js').read(),m]
out='<!DOCTYPE html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>La paradeta d’en Pau · prova</title><meta name="claude:search" content="Joc per aprendre català al mòbil: en Pau, un noi de 20 anys, té una paradeta de coses velles al costat d’un roure i et demana ajuda. Sis proves curtes, de dilluns a dissabte, donen sis pistes que s’apunten a una llibreta fins a saber què hi ha dins d’una capsa tancada. Fons verd i dibuixos plans."><meta name="theme-color" content="#2f5d3a"><style>@font-face{font-family:Quicksand;src:url(data:font/ttf;base64,'+font+') format("truetype");font-weight:300 700}'+css+css2+'</style></head><body class="par_"><i id="ests" hidden></i><main id="app"></main>'+''.join('<script>'+x.replace('</script','<\\/script')+'</script>' for x in js)+'</body></html>'
open('/tmp/paradeta.html','w').write(out);print(len(out)//1024,'KB')
