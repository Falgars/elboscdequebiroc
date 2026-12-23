exec(open('gen2.py').read().split("# 1: forat")[0])
g=open('gen.py').read(); exec("\n".join(l for l in g.splitlines() if l.startswith('HEAD=') or l.startswith('TAB=')))
def acorns_in(cx,cy,rx,ry,lit,s=1.15):
    P=[(-.55,-.05),(-.2,.25),(.2,-.1),(.5,.2),(-.4,.5),(0,.55),(.35,.55),(-.7,.3),(.65,-.15),(.05,.05)]
    return ''.join(acorn(cx+a*rx,cy+b*ry,s,k<lit) for k,(a,b) in enumerate(P))
def outside2(cx,cy,rx,ry,moon):
    return (f'<rect x="{cx-rx*2}" y="{cy-ry*2}" width="{rx*4}" height="{ry*4}" fill="#1b2a4d"/>'+stars(30,W,H)+
            f'<g transform="translate({cx+moon[0]} {cy+moon[1]}) scale(.75)">{MOON}</g>'+
            f'<path d="M{cx-rx*1.3} {cy+ry*.15} Q{cx} {cy-ry*.25} {cx+rx*1.3} {cy+ry*.1}" stroke="#5e3a17" stroke-width="9" fill="none"/>'+
            f'<ellipse cx="{cx-rx*.5}" cy="{cy+ry*.05}" rx="{rx*.5}" ry="{ry*.28}" fill="#2f6f3f"/><ellipse cx="{cx+rx*.5}" cy="{cy}" rx="{rx*.5}" ry="{ry*.26}" fill="#2a6438"/><ellipse cx="{cx}" cy="{cy+ry*.4}" rx="{rx*.6}" ry="{ry*.25}" fill="#2f6f3f"/>'+
            acorns_in(cx,cy,rx,ry*.85,LIT['r']))
def lamp(x,y,l=40):
    return f'<path d="M{x} 0v{l}" stroke="#2a1a0c" stroke-width="2"/><path d="M{x-8} {l}h16l-3 20h-10z" fill="#e0a100"/><circle cx="{x}" cy="{l+24}" r="6" fill="#ffd27a"/><circle cx="{x}" cy="{l+24}" r="46" fill="url(#lamp)"/>'
def shelvesL(x,w,y0=190,gap=92): return ''.join(shelf(x,y0+gap*k,w)+books(x,y0+gap*k,w,kind,h=34) for k,kind in enumerate('vcg'))
def ell(cx,cy,rx,ry,inner):
    p=f'M{cx-rx} {cy} A{rx} {ry} 0 1 0 {cx+rx} {cy} A{rx} {ry} 0 1 0 {cx-rx} {cy}Z'; cid=f'e{cx}{cy}'
    return f'<clipPath id="{cid}"><path d="{p}"/></clipPath><g clip-path="url(#{cid})">{inner}</g><path d="{p}" fill="none" stroke="#3b2412" stroke-width="14"/><path d="{p}" fill="none" stroke="#a8743d" stroke-width="4" transform="translate(0 2)" opacity=".7"/>'
rug=f'<ellipse cx="180" cy="{H-34}" rx="110" ry="20" fill="#2f8a4c" opacity=".75"/><ellipse cx="180" cy="{H-34}" rx="92" ry="14" fill="none" stroke="#e0a100" stroke-width="3" opacity=".8"/>'
# a: forat rodó més gran
VA=wall()+niche(14,110,206,330)+'<circle cx="117" cy="170" r="110" fill="url(#lamp)"/>'+shelvesL(26,182)+ell(290,250,64,64,outside2(290,250,60,60,(10,-38)))+lamp(290,40,60)+floor(H-70)
# b: forat ovalat alt, llum sobre el nínxol
VB=wall()+niche(14,120,206,320)+shelvesL(26,182,200)+lamp(117,30,40)+ell(290,235,60,110,outside2(290,235,58,100,(0,-62)))+floor(H-70)
# c: forat irregular (nus de l'arbre) + catifa
VC=wall()+niche(14,110,206,330)+'<circle cx="117" cy="170" r="110" fill="url(#lamp)"/>'+shelvesL(26,182)+hole(292,240,60,92,outside2(292,240,58,88,(5,-55)))+lamp(292,30,50)+floor(H-70)+rug
# d: forat rodó a mitja alçada, llum al mig del nínxol, lluna sencera
VD=wall()+niche(14,96,206,344)+shelvesL(26,182,206,90)+lamp(117,20,58)+ell(292,200,62,62,outside2(292,200,58,58,(-15,-30)))+f'<path d="M262 280 q30 10 60 0" stroke="#3b2412" stroke-width="6" fill="none"/>'+floor(H-70)
for k,body in zip('abcd',[VA,VB,VC,VD]):
    open(f'/tmp/n2/q{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{body}</svg>{TAB}</body>')
