# POSA EL VIATGE A L'APP (v619, 1-1-2027): historia/*.html → viatge.html i viatge-<joc>.html. Primer: python3 historia.py
import os,re
A=os.path.dirname(os.path.abspath(__file__));W=os.path.abspath(A+'/../../..')
CAP='<meta charset="utf-8">\n<!-- FET per eines/esbos-reptes/viatge/web.py: no tocar a mà -->\n<script src="porta.js"></script><script src="nivells.js"></script>\n<meta name="theme-color" content="#222c60"><link rel="manifest" href="manifest.webmanifest?v=4"><link rel="icon" href="icons/icon.svg">\n<link href="lletres/lletres.css" rel="stylesheet">'
LIB='<script src="simbols.js"></script><script src="colors-data.js"></script><script src="espurnes.js"></script>\n'
def una(s,a,b):
    assert s.count(a)==1,(a[:70],s.count(a));return s.replace(a,b)
for f in('index','gent','cami','compres','finestra','maleta'):
    H=open(f'{A}/historia/{f}.html').read()
    H=re.sub(r'<meta name="claude:search"[^>]*>\n?','',H);H=re.sub(r'@font-face\{[^}]*\}\n?','',H);H=una(H,'<meta charset="utf-8">',CAP);H=H.replace('</title>',' · Quebiroc</title>',1)
    i=H.index('<script>\n{');H=H[:i]+LIB+H[i:]
    if f=='index':
        H=una(H,"$('joc').src = JOCS[i][0] + '.html'","$('joc').src = 'viatge-' + JOCS[i][0] + '.html'")
        fl=re.search(r'<button class="tor" aria-label="Torna al viatge">(<svg.*?</svg>)',H).group(1)
        H=una(H,'<h1><!--ENRERE-->El viatge</h1>',f'<div style="display:flex;align-items:center;gap:12px"><a class="tor" href="reptes-dia.html#prest" aria-label="Enrere">{fl}</a><h1>El viatge</h1></div>')
        # el premi de cada nivell: unitat «viatge:1-<joc>:<nivell>»
        H=una(H,"${E.f[i] ? ESP.GLA :","${E.f[i] ? QREP.mini([0, 1, 2].map(n => `viatge:1-${JOCS[i][0]}:${n}`).filter(QREP.feta).slice(0, 1)) :")
    else:
        H=una(H,"const re = location.hash === '#fet' || fets[0] + fets[1] + (fets[2] || 0) > 1;",f"const re = !QREP.acaba('viatge:1-{f}:' + k).gla;")
        H,n=re.subn(r"e\.innerHTML = !fets\[i\] \? '<u></u>' : GLA \+ \(fets\[i\] > 1 \? MON \+ \(fets\[i\] > 2 \? fets\[i\] - 1 : ''\) : ''\)",f"e.innerHTML = QREP.marca('viatge:1-{f}:' + i)",H);assert n==1,f
    open(f"{W}/viatge{'' if f=='index' else '-'+f}.html",'w').write(H)
print('fet')
