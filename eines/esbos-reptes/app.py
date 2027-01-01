# FA ../../reptes-dib.js: els dibuixos de les pantalles noves de Reptes (peces; la composicio, a reptes.html i reptes-jocs.html)
import json,re
S={};exec(open('nusos2.py').read().split("fora=B['mom']")[0],S)
A,B,tau,nus=S['A'],S['B'],S['tau'],S['nus']
R=lambda s:re.sub(r'(\d+\.\d\d)\d+',r'\1',re.sub(r'\n\s*','',s))
o={}
o['defs']=B['DEF']
# --- BOSC, entrada
c=B['cel'](8);i=c.index('<path d="M0 372');o['estels']=''.join(re.findall(r'<circle [^>]*opacity=".85"/>',c[:i]));o['terra']=c[i:]+B['flors']([(26,524),(58,540),(94,526),(130,542)])
r=B['roureE'](1);k=r.index('<path d="M300 78');tr=r[:k].replace('M276 20C','M276 -400V20C').replace('V20z','V-400z');assert '-400V20C' in tr and 'V-400z' in tr
o['tronc']=B['mir'](tr);o['branca']=B['mir'](r[k:])+S['volta'](367,50,23)
o['r1']=S['taula'](251,136,262,86,'Seguim|jugant','j',30,claus=0,ix=50).replace(S['volta'](367,50,23),'')
o['r2']=S['taula'](251,250,262,82,'Curiositats','c',28,claus=0,ix=48)
o['fanal']=B['mir'](B['branqueta'](388,210))+B['fanal'](58,268,208,140,1.1)
q0=B['queralt'];B['queralt']=lambda *a:'<g class="rq0">'+q0(*a)+'</g>';o['forat']=B['forat'](80,418,1.32);B['queralt']=q0
# v589: el prestatge dels sobres (cartes d'altres dies), dins del forat, i la Queralt una mica més petita a sota
def _sob(x,r,c):return f'<g transform="translate({x} -13) rotate({r}) scale(.8)"><rect x="-13" y="-19" width="26" height="19" rx="2" fill="#fff3d6" stroke="#7a5524" stroke-width="1.5"/><path d="M-12.5 -18.5H12.5L0 -8z" fill="{c}" stroke="#7a5524" stroke-width="1.5" stroke-linejoin="round"/></g>'
# v621: al prestatge, els llibres de les aventures (abans, els sobres)
def _lli(x,w,h,c):return f'<g transform="translate({x} -13)"><rect x="0" y="{-h}" width="{w}" height="{h}" rx="1.5" fill="{c}" stroke="#4d2c12" stroke-width="1.5"/><path d="M1 {-h+5}H{w-1}M1 -5H{w-1}" stroke="#fff3d6" stroke-width="1.6"/></g>'
_pre='<ellipse cx="0" cy="-16" rx="40" ry="26" fill="#ffcf6b" opacity=".28"/>'+''.join(_lli(*t) for t in ((-30,10,22,'#e8792e'),(-20,8,19,'#5a9e5f'),(-12,11,24,'#f2b84b'),(-1,8,20,'#3f86b8'),(7,10,23,'#a34c12'),(17,11,18,'#7fae57')))+'<path d="M-36 -13H36V-8H-36z" fill="#a8703a" stroke="#4d2c12" stroke-width="1.5"/>'
import re as _re
assert o['forat'].count('<g class="rq0">')==1
o['forat']=o['forat'].replace('<g class="rq0">',_pre+'<g class="rq0">')
o['forat'],_n=_re.subn(r'(<g class="rq0"><g transform="translate\([^)]*\) )scale\([^)]*\)',r'\1scale(0.66 0.66)',o['forat']);assert _n==1,o['forat'][-1500:]
o['queralt']=q0(0,0,1.08)
c1,b1=B['carta'],B['band'];b0='<path d="M44 8V48" stroke="#4a2a10" stroke-width="5"/><path d="M42 30v18h26v-17h-26z" fill="#ff8f22" stroke="#7a3a08" stroke-width="2"/>'
B['carta']='<g class="rcarta">'+c1+'</g>';B['band']='<g class="rb1">'+b1+'</g><g class="rb0">'+b0+'</g>'
o['bustia']=B['ombra'](292,492,46)+B['ferro'](286,394,1.2);o['repte']=S['tau'](196,464,180,57,S['W1'],29,0,0)+B['T'](286,488,'El misteri',25,'#3d1f06')+B['T'](286,512,'de la setmana',23,'#3d1f06')  # v621; abans: S['sign'](286,528,'Repte del dia',184,26)
o['sobre']=c1
o['cuques']=[[192,332],[168,376],[206,440],[166,476],[372,440]]
# --- BOSC, Seguim jugant
o['jocs']=[]
for i,(n,f,_,_,k) in enumerate(A['J']):
    o['jocs'].append(tau(16,0,358,104,S['W1'],i*3+11)+nus(31,0)+nus(322,0)+f'<g transform="translate(78 54) scale(1.04)">{f()}</g>'+A['nom'](140,53,n,28 if n!='ABC' else 34,'#3d1f06'))
o['icones']=[f() for n,f,_,_,k in A['J']]
# --- RACO, entrada (3 targetes, sense lletres)
D={};s=open('racod.py').read();exec(s[:s.index("P={'1':lambda:D")],D)
D['ferro']=B['ferro'];D['T']=lambda *a,**k:''
t=D['D'](1);g=re.findall(r'<g clip-path="url\(#d\d\)"><rect [^>]*/>(.*?)</g>(?=<clipPath|$)',t,re.S);assert len(g)==3,len(g)
o['raco']=[f'<g transform="translate(0 {-(18+194*i)})">'+x.replace('M0 ','M-400 ').replace('M190 ','M190 ')+'</g>' for i,x in enumerate(g)]
out={k:(R(v) if isinstance(v,str) else [R(x) if isinstance(x,str) else x for x in v]) for k,v in o.items()}
open('../../reptes-dib.js','w').write('// Fet per eines/esbos-reptes/app.py (no tocar a mà). Dibuixos de Reptes: v587\nwindow.RDIB = '+json.dumps(out,ensure_ascii=False).replace('</script','<\\/script')+';\n')
print({k:len(str(v)) for k,v in out.items()})
