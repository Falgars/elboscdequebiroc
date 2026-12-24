#!/usr/bin/env python3
"""Cofres de paraules dels quizzos de Reptes (24-12-2026, ella).
Text: eines/cofres/<carpeta>.txt  ->  reptes-cofres.js
Format:  ## carpeta:ronda:nivell   i una línia per paraula:  DIBUIX | paraula
  DIBUIX = emoji · #text (xifres o símbols grans: #½ #€ #km) · %zona (minimapa del món amb la zona en color: af am as eu oc an pa at in ar) · @clau (dibuix meu, dibuixos.py) · emoji^x,y (emoji amb un cercle groc que marca una part, x,y de 0 a 100)
Comprova: 14-20 paraules, nombre PARELL, sense repetides, sense emoji prohibits, cada paraula surt a les preguntes o respostes d'aquell nivell."""
import json, re, sys, unicodedata, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from dibuixos import D
PROHIBITS = ['🐖','🐷','🐽','🐗','🥓','🍖','🌽','💃','🍷','🍺','🍻','🥂','🍾','🍶','🥃','🍸','🍹','🌙','🌛','🌜','🌒','🌘','🌓','🌗','✝','☪','✡','🕎','⛪','🕌','🕍','🎄','🏳','🏴','🇦']
def norm(t):
    t = unicodedata.normalize('NFD', t.lower()); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return t.replace('’', "'").replace('·', '')
ART = re.compile(r"^(el|la|els|les|l'|un|una|uns|unes)\s*")
def stem(w):
    w = ART.sub('', norm(w)).strip(); tok = re.split(r"[\s\-]", w)[0]
    tok = re.sub(r"(-se|'s)$", '', tok)
    st = tok if len(tok) <= 3 else tok[:max(3, len(tok) - 2)] if len(tok) > 5 else tok[:-1]
    return st
# text de cada nivell (preguntes + respostes), tret de reptes-quiz.html
js = r"""
const s=require('fs').readFileSync(process.argv[1],'utf8');const K={RONDES:'animals',GEO:'geo',MON:'mon',PLANTES:'pla',COS:'cos',ESPAI:'esp',TEMPS:'tem',MATERIA:'mtr',TERRA:'ter',MATES:'mat',DINOS:'din'};const o={};
for(const n in K){const i=s.indexOf('const '+n+' = [');let j=s.indexOf('[',i),d=0,k=j;for(;k<s.length;k++){const c=s[k];if(c==='['||c==='{')d++;else if(c===']'||c==='}'){d--;if(!d)break}}
for(const r of eval('('+s.slice(j,k+1)+')')){if(!r.q)continue;r.q.forEach((lv,L)=>{o[K[n]+':'+r.id+':'+L]=lv.map(q=>JSON.stringify(q)).join(' ')})}}
console.log(JSON.stringify(o));"""
TXT = json.loads(subprocess.run(['node', '-e', js, str(ROOT / 'reptes-quiz.html')], capture_output=True, text=True, check=True).stdout)
out, errs, used, LLIURE = {}, [], set(), set()
for f in sorted((ROOT / 'eines/cofres').glob('*.txt')):
    key = None
    for ln in f.read_text().splitlines():
        if not ln.strip() or ln.startswith('#!'): continue
        if ln.startswith('## '): key = ln[3:].split()[0]; out[key] = []; continue
        if '|' not in ln: errs.append(f'{key}: línia sense |: {ln}'); continue
        pic, w = [x.strip() for x in ln.split('|', 1)]
        lliure = w.endswith(' !'); w = w[:-2].strip() if lliure else w   # « !» al final: no cal que surti a les preguntes (fer-ho poc)
        if lliure: LLIURE.add((key, w))
        if pic.startswith('%') and pic[1:] not in ('af', 'am', 'as', 'eu', 'oc', 'an', 'pa', 'at', 'in', 'ar'): errs.append(f'{key}: zona de mapa desconeguda {pic}')
        if not w: errs.append(f'{key}: paraula buida'); continue
        if pic.startswith('@'):
            if pic[1:] not in D: errs.append(f'{key}: falta el dibuix {pic}')
            used.add(pic[1:])
        if any(p in pic for p in PROHIBITS): errs.append(f'{key}: emoji prohibit {pic}')
        out[key].append([pic, w])
for k, L in out.items():
    if k not in TXT: errs.append(f'{k}: aquesta ronda/nivell no existeix'); continue
    n = len(L)
    if n < 14 or n > 20 or n % 2: errs.append(f'{k}: {n} paraules (han de ser 14-20 i parell)')
    ws = [w for _, w in L]
    if len(set(ws)) != len(ws): errs.append(f'{k}: paraules repetides {[w for w in ws if ws.count(w) > 1]}')
    t = norm(TXT[k])
    for w in ws:
        if (k, w) in LLIURE: continue
        st = stem(w); cands = {st, st[:-1] + 'q' if st.endswith('c') else st, st[:-1] + 'gu' if st.endswith('g') else st, st.replace('c', 'ç'), st.replace('ç', 'c'), st.replace('j', 'g'), st[:-1] + 'e' if st.endswith('a') else st}
        if not any(c in t for c in cands): errs.append(f'{k}: «{w}» no surt a les preguntes ({st})')
falten = sorted(set(TXT) - set(out))
print(f'{len(out)} cofres, {sum(map(len, out.values()))} paraules · falten {len(falten)}')
if '-v' in sys.argv and falten: print('  ', ' '.join(falten))
for e in errs: print('  !', e)
lib = {k: D[k] for k in sorted(used)}
(ROOT / 'reptes-cofres.js').write_text(
    "/* COFRES DE PARAULES dels quizzos de Reptes (24-12-2026, ella). FITXER FET PER eines/cofres/build.py: NO EL TOQUIS A MÀ; canvia els .txt d'eines/cofres i torna'l a fer.\n"
    "   Clau = carpeta:ronda:nivell (0 Fàcil, 1 Mitjà, 2 Difícil). Cada paraula: [dibuix, paraula]. Dibuix: emoji · '@clau' (DIBUIXOS, meus i provisionals) · 'emoji^x,y' (emoji + cercle groc a la part). */\n"
    "window.DIBUIXOS = " + json.dumps(lib, ensure_ascii=False) + ";\n"
    "window.COFRES = " + json.dumps(out, ensure_ascii=False, indent=0).replace('\n', '') + ";\n")
sys.exit(1 if errs else 0)
