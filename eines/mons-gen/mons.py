# Fa els MONS dels nivells 2-5 per a casa (paisatge.html) a partir dels esbossos que ella va triar (23-12-2026).
# Cada premi surt dues vegades (apagat .pf / encès .po) dins <g class="pz" data-s="v|c|g|r" data-i="N">; casa encén els que toquen.
# La foguera (o l'estufa) porta data-fog i la lluna data-moon (botó amagat de proves). S'executa des d'aquesta carpeta: python3 mons.py
import os, random, re, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath('../../')
def wrap(ns):
    C = {'v': 0, 'c': 0, 'g': 0, 'r': 0}
    def W(name, sec, pos, extra=''):
        f = ns[name]
        def g(*a, **k):
            a = list(a)
            if len(a) > pos: a0 = a[:]; a0[pos] = False; a1 = a[:]; a1[pos] = True; off = f(*a0, **k); on = f(*a1, **k)
            else: off = f(*a, **{**k, 'on': False}); on = f(*a, **{**k, 'on': True})
            i = C[sec]; C[sec] += 1
            ex = extra(a) if callable(extra) else ''
            return f'<g class="pz off" data-s="{sec}" data-i="{i}"><g class="pf">{off}</g><g class="po">{ex}{on}</g></g>'
        ns[name] = g
    W('star', 'v', 3); W('hep', 'c', 3); W('acorn', 'r', 3)
    if 'stoneB' in ns: W('stoneB', 'g', 2, lambda a: f'<ellipse cx="{a[0]}" cy="{a[1]}" rx="17" ry="12" fill="#bfe0ff" opacity=".35"/>')
    if 'stones' in ns: ns['stones'] = lambda pts: ''.join(ns['stoneB'](x, y, False, 10, 6.5) for x, y in pts)
    for fn in ('fire', 'e2'):
        if fn in ns:
            f0 = ns[fn]; ns[fn] = (lambda f0: lambda *a, **k: '<g data-fog style="cursor:pointer">' + f0(*a, **k) + '</g>')(f0)
    return C
def build(gen, split, after, defs):
    src = open(gen).read(); a, b = src.split(split, 1)
    ns = {'__name__': 'mons'}; exec(a, ns); C = wrap(ns); exec(after(split + b), ns)
    svg = f'<svg viewBox="0 0 {ns["W"]} {ns["H"]}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">{ns[defs]}{ns["BODY"]}</svg>'
    if 'MOON' in ns: svg = svg.replace(ns['MOON'], '<g data-moon style="cursor:pointer">' + ns['MOON'] + '</g>')
    return svg, C
def cut(s, stop): return s.split(stop)[0]
M = {
 2: ('gen7.py', 'rows=(', lambda s: cut(s, "open('/tmp/n2") + '\nBODY=body', 'DEF3'),
 3: ('gen11.py', 'SR=stars_row', lambda s: cut(s, 'V=[') + '\nBODY=' + [l for l in s.split('\n') if "'v4')" in l][0].strip().rstrip(','), 'DEF4'),
 4: ('gen14.py', "for k in 'abcd':", lambda s: 'random.seed(5)\nBODY=make("a")', 'DEF5'),
 5: ('gen16.py', 'for k,f in enumerate', lambda s: 'random.seed(41)\nBODY=g1()', 'DEF5'),
}
for lv, (gen, sp, af, d) in M.items():
    random.seed(lv)
    svg, C = build(gen, sp, af, d)
    print(lv, C, len(svg))
    open(f'{OUT}/mon{lv}.js', 'w').write(f'// Món del Nivell {lv} (fet amb eines/mons-gen/mons.py; esbós d\'ella, 23-12-2026)\nwindow.MON={repr(svg)};\n')
