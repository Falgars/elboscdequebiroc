exec(open('gen4.py').read().split("# a: escala recta")[0])
import random
random.seed(3)
def fire(x,y,s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><circle r="60" cy="-12" fill="url(#lamp)"/>'
      '<path d="M-22 6 L22 -2 M-22 -2 L22 6" stroke="#6b3a12" stroke-width="6" stroke-linecap="round"/>'
      '<path d="M-14 2 Q-12 -26 0 -40 Q4 -22 12 -30 Q18 -12 14 2Z" fill="#ff8a1f"/><path d="M-7 2 Q-4 -18 2 -26 Q6 -12 8 2Z" fill="#ffd27a"/>'
      + ''.join(f'<ellipse cx="{a}" cy="8" rx="6" ry="4" fill="#8c8c84"/>' for a in (-22,-11,0,11,22)) + '</g>')
# ---------- NIVELL 2 arreglat: forat alt amb glans a dalt i foguera a baix
def view2(cx,cy,rx,ry):
    top=cy-ry
    return (f'<rect x="{cx-rx*2}" y="{top-20}" width="{rx*4}" height="{ry*3}" fill="#1b2a4d"/>'+stars(20,W,H)+
      f'<g transform="translate({cx+18} {top+28}) scale(.6)">{MOON}</g>'+
      f'<path d="M{cx-rx*1.3} {top+ry*.55} Q{cx} {top+ry*.35} {cx+rx*1.3} {top+ry*.6}" stroke="#5e3a17" stroke-width="8" fill="none"/>'+
      f'<ellipse cx="{cx-rx*.45}" cy="{top+ry*.62}" rx="{rx*.55}" ry="{ry*.16}" fill="#2f6f3f"/><ellipse cx="{cx+rx*.45}" cy="{top+ry*.6}" rx="{rx*.55}" ry="{ry*.15}" fill="#2a6438"/>'+
      acorns_in(cx,top+ry*.68,rx*.95,ry*.32,LIT['r'],1)+
      f'<path d="M{cx-rx*1.5} {cy+ry*.45} Q{cx} {cy+ry*.3} {cx+rx*1.5} {cy+ry*.45} V{cy+ry*1.2} H{cx-rx*1.5}Z" fill="#24553a"/>'+
      fire(cx,cy+ry*.78,.55))
N2=base()+hole(292,232,62,128,view2(292,232,62,128))+lamp(292,10,30)+''.join(f'<path d="M{262+(k%2)*22} {370+k*26} h40 l-6 8 h-34z" fill="#c98a4a" stroke="#8a5a2b" stroke-width="2"/>' for k in range(4))+floor(H-70)+rug
# ---------- NIVELL 3: la cova
CRY={'v':('#ffe680','#e8b923','#8a6508'),'c':('#e3d0ff','#b48be3','#6f4aa8'),'g':('#bfe0ff','#5f9fd6','#2f6aa0')}
def crystal(x,y,h,kind,on,rot=0):
    hi,mid,dk=CRY[kind] if on else ('#8a8a80','#6b6b62','#4f4f47')
    w=h*.42
    s=f'<g transform="translate({x} {y}) rotate({rot})"><path d="M{-w/2} 0 V{-h*.7} L0 {-h} L{w/2} {-h*.7} V0Z" fill="{mid}" stroke="{dk}" stroke-width="1.2"/><path d="M0 {-h} L0 0 L{w/2} 0 V{-h*.7}Z" fill="{dk}" opacity=".35"/><path d="M{-w/2+2} {-h*.68} L0 {-h+3}" stroke="{hi}" stroke-width="2"/>'
    if on:
        s=f'<circle cx="{x}" cy="{y-h/2}" r="{h*.8}" fill="{mid}" opacity=".18"/>'+s
        cy=-h*.45
        if kind=='v': s+=f'<path d="M0 {cy-4} l1.2 2.6 2.9.3-2.2 1.9.7 2.9-2.6-1.5-2.6 1.5.7-2.9-2.2-1.9 2.9-.3z" fill="#fff8d0"/>'
        elif kind=='c': s+=''.join(f'<ellipse cx="0" cy="{cy-2}" rx="1.3" ry="2.1" transform="rotate({a} 0 {cy})" fill="#fff"/>' for a in range(0,360,60))
        else: s+=f'<ellipse cx="0" cy="{cy}" rx="3.4" ry="2.4" fill="#eef7ff"/>'
    return s+'</g>'
def cluster(pts,kind,hs=(30,38)):
    return ''.join(crystal(x,y,random.randint(*hs),kind,i<LIT[kind],r) for i,(x,y,r) in enumerate(pts))
def outside_cave(cx,cy,rx,ry,treex):
    return (f'<rect x="0" y="0" width="{W}" height="{H}" fill="#1b2a4d"/>'+stars(40,W,int(H*.6))+f'<g transform="translate({cx+rx*.5} {cy-ry*.55}) scale(.7)">{MOON}</g>'+
      f'<path d="M0 {cy+ry*.35} Q{cx} {cy+ry*.2} {W} {cy+ry*.35}V{H}H0z" fill="#24553a"/>'+
      f'<path d="M{cx-rx} {cy+ry*.55} Q{cx} {cy+ry*.4} {cx+rx} {cy+ry*.6} L{cx+rx} {cy+ry*.75} Q{cx} {cy+ry*.6} {cx-rx} {cy+ry*.72}Z" fill="#4f8fc8" opacity=".85"/>'+
      f'<rect x="{treex-7}" y="{cy-ry*.05}" width="14" height="{ry*.45}" fill="#6b4220"/><ellipse cx="{treex}" cy="{cy-ry*.3}" rx="{rx*.55}" ry="{ry*.42}" fill="#2f6f3f"/>'+
      oak_acorns(treex,cy-ry*.3,rx*.5,LIT['r']))
def cave_bg():
    s=f'<rect width="{W}" height="{H}" fill="#3a2414"/>'
    for k in range(14):
        x=random.randint(-40,W); y=random.randint(-40,H)
        s+=f'<ellipse cx="{x}" cy="{y}" rx="{random.randint(40,90)}" ry="{random.randint(25,60)}" fill="{random.choice(["#4a2e18","#33200f","#5a3a1f"])}" opacity=".7"/>'
    return s
def mouth(cx,cy,rx,ry,treex):
    p=f'M{cx-rx} {cy+ry} C{cx-rx*1.1} {cy-ry*.3} {cx-rx*.5} {cy-ry*1.1} {cx} {cy-ry} C{cx+rx*.6} {cy-ry*1.05} {cx+rx*1.15} {cy-ry*.2} {cx+rx} {cy+ry}Z'
    return f'<clipPath id="m{cx}"><path d="{p}"/></clipPath><g clip-path="url(#m{cx})">{outside_cave(cx,cy,rx,ry,treex)}</g><path d="{p}" fill="none" stroke="#24160b" stroke-width="16"/>'
cfloor=f'<path d="M0 {H-90} Q180 {H-120} {W} {H-90}V{H}H0z" fill="#4a2e18"/>'
glow=lambda x,y,r: f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#lamp)"/>'
def arc_pts(x0,x1,y,n,amp=0,rot=0):
    return [(x0+(x1-x0)*i/(n-1), y-amp*(1-((2*i/(n-1))-1)**2), rot) for i in range(n)]
# 1: boca al mig; daurats paret esquerra, liles paret dreta, blaus a terra davant
C1=cave_bg()+mouth(180,230,95,150,230)+glow(180,H-120,150)+fire(180,H-112,1)+cfloor+ \
   cluster([(22+ (i%2)*26, 120+i*30, 18) for i in range(10)],'v')+cluster([(338-(i%2)*26,120+i*30,-18) for i in range(10)],'c')+cluster(arc_pts(30,330,H-30,10,-8),'g',(28,34))
# 2: boca a la dreta; tres vetes horitzontals a l'esquerra
C2=cave_bg()+mouth(268,240,80,160,300)+glow(250,H-120,140)+fire(255,H-110,.95)+cfloor+ \
   cluster([(20+i*19,150+(i%2)*6,0) for i in range(10)],'v',(26,32))+cluster([(20+i*19,250+(i%2)*6,0) for i in range(10)],'c',(26,32))+cluster([(20+i*19,350+(i%2)*6,0) for i in range(10)],'g',(26,32))
# 3: boca al mig ampla; tres arcs al sostre
C3=cave_bg()+mouth(180,270,120,120,240)+glow(180,H-120,150)+fire(180,H-108,1)+cfloor+ \
   cluster([(x,y,0) for x,y,_ in arc_pts(30,330,70,10,-30)],'v',(24,30))+cluster([(x,y,0) for x,y,_ in arc_pts(14,94,150,10)][:5]+[(x,y,0) for x,y,_ in arc_pts(266,346,150,10)][:5],'c',(24,30))+cluster([(x,y,0) for x,y,_ in arc_pts(14,94,230,10)][:5]+[(x,y,0) for x,y,_ in arc_pts(266,346,230,10)][:5],'g',(24,30))
# 4: el riu entra a la cova pel mig; foguera en una lleixa a l'esquerra
def river_in():
    return f'<path d="M150 {H-200} Q170 {H-120} 120 {H} H260 Q200 {H-120} 210 {H-200}Z" fill="#4f8fc8"/>'+''.join(f'<path d="M{160+k*8} {H-170+k*30} q10 -4 20 0" stroke="#bfe0ff" stroke-width="2" fill="none" opacity=".7"/>' for k in range(5))
C4=cave_bg()+mouth(180,200,90,130,220)+cfloor+river_in()+glow(70,H-140,130)+fire(70,H-125,.85)+ \
   cluster([(250+(i%3)*30,110+(i//3)*34,-8) for i in range(10)],'v',(26,32))+cluster([(20+(i%3)*30,110+(i//3)*34,8) for i in range(10)],'c',(26,32))+cluster([(270+(i%3)*30,H-110+(i//3)*28-40,0) for i in range(9)]+[(300,H-30,0)],'g',(22,28))
HEAD3=HEAD.replace('Nivell 2','Nivell 3')
for k,body in [('n2',N2)]: open(f'/tmp/n2/{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{body}</svg>{TAB}</body>')
for k,body in zip('1234',[C1,C2,C3,C4]): open(f'/tmp/n2/c{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD3}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{body}</svg>{TAB}</body>')
def llar(x,y):
    s=f'<g transform="translate({x} {y})">'
    s+='<circle cx="0" cy="40" r="120" fill="url(#lamp)"/>'
    s+='<rect x="-58" y="-6" width="116" height="12" rx="3" fill="#8a5a2b"/>'
    for r in range(5):
        for c in range(6):
            xx=-54+c*18+(9 if r%2 else 0); yy=8+r*16
            if xx>50: continue
            s+=f'<rect x="{xx}" y="{yy}" width="17" height="15" rx="3" fill="{["#9a948a","#8a8478","#a8a296"][(r+c)%3]}"/>'
    s+='<path d="M-30 88 V48 Q0 22 30 48 V88Z" fill="#1a0f06"/>'
    s+='<g transform="translate(0 84) scale(.75)"><path d="M-22 6 L22 -2 M-22 -2 L22 6" stroke="#6b3a12" stroke-width="6" stroke-linecap="round"/><path d="M-14 2 Q-12 -26 0 -40 Q4 -22 12 -30 Q18 -12 14 2Z" fill="#ff8a1f"/><path d="M-7 2 Q-4 -18 2 -26 Q6 -12 8 2Z" fill="#ffd27a"/></g>'
    return s+'</g>'
N2b=base()+hole(292,170,58,88,outside2(292,170,56,84,(4,-50)))+lamp(150,8,26)+''.join(f'<path d="M{268+(k%2)*20} {272+k*18} h36 l-6 7 h-30z" fill="#c98a4a" stroke="#8a5a2b" stroke-width="2"/>' for k in range(3))+floor(H-70)+llar(292,332)+rug
open('/tmp/n2/n2b.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{N2b}</svg>{TAB}</body>')
FL='<g transform="translate(0 0) scale(.75)"><path d="M-22 6 L22 -2 M-22 -2 L22 6" stroke="#6b3a12" stroke-width="6" stroke-linecap="round"/><path d="M-14 2 Q-12 -26 0 -40 Q4 -22 12 -30 Q18 -12 14 2Z" fill="#ff8a1f"/><path d="M-7 2 Q-4 -18 2 -26 Q6 -12 8 2Z" fill="#ffd27a"/></g>'
def logs(x,y,n=5):
    return ''.join(f'<g transform="translate({x+(k%3)*15-15} {y-(k//3)*12})"><rect x="-7" y="-6" width="30" height="11" rx="5" fill="#8a5a2b"/><circle cx="-7" cy="-0.5" r="5.5" fill="#c98a4a" stroke="#6b3a12" stroke-width="1.5"/></g>' for k in range(n))
def fang(x,y):  # llar de fang arrodonida
    return f'<g transform="translate({x} {y})"><circle cy="40" r="120" fill="url(#lamp)"/><path d="M-60 96 V30 Q-60 -10 0 -14 Q60 -10 60 30 V96Z" fill="#c2703a"/><path d="M-60 96 V30 Q-60 -10 0 -14 Q60 -10 60 30 V96" fill="none" stroke="#8a4a20" stroke-width="4"/><path d="M-6 -14 V-60 H6 V-14" fill="#b0622f"/><path d="M-32 96 V56 Q0 26 32 56 V96Z" fill="#1a0f06"/><g transform="translate(0 92)">{FL}</g><path d="M-48 20 q10 -6 20 0 M20 14 q10 -6 22 2" stroke="#e0955a" stroke-width="3" fill="none"/></g>'
def estufa(x,y):  # estufa de ferro + llenya
    return f'<g transform="translate({x} {y})"><circle cy="40" r="110" fill="url(#lamp)"/><path d="M-6 -2 V-70 H6 V-2" fill="#2b2b2b"/><rect x="-42" y="0" width="84" height="80" rx="10" fill="#2f2f2f"/><rect x="-30" y="22" width="60" height="42" rx="6" fill="#1a0f06" stroke="#555" stroke-width="3"/><g transform="translate(0 60)">{FL}</g><rect x="-36" y="80" width="8" height="14" fill="#2b2b2b"/><rect x="28" y="80" width="8" height="14" fill="#2b2b2b"/></g>'+logs(x-62,y+96)
def rodes(x,y):  # foc obert sobre terra, amb olla penjada d'un trípode de branques
    return f'<g transform="translate({x} {y})"><circle cy="60" r="120" fill="url(#lamp)"/><path d="M-50 100 L0 10 L50 100 M0 10 V40" stroke="#7a4a1c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-16 40 h32 v14 q-16 16 -32 0z" fill="#3a3a3a"/>'+''.join(f'<ellipse cx="{a}" cy="98" rx="9" ry="6" fill="#8c7a62"/>' for a in (-30,-15,0,15,30))+f'<g transform="translate(0 92)">{FL}</g></g>'
def fusta(x,y):  # llar amb marc de bigues de fusta i base de fang
    return f'<g transform="translate({x} {y})"><circle cy="40" r="120" fill="url(#lamp)"/><rect x="-62" y="-4" width="124" height="14" rx="4" fill="#7a4a1c"/><rect x="-58" y="10" width="14" height="86" fill="#7a4a1c"/><rect x="44" y="10" width="14" height="86" fill="#7a4a1c"/><rect x="-44" y="10" width="88" height="86" fill="#b5835a"/><path d="M-32 96 V50 Q0 26 32 50 V96Z" fill="#1a0f06"/><g transform="translate(0 92)">{FL}</g>'+''.join(f'<path d="M{-62+k*30} 3 h18" stroke="#5e3a17" stroke-width="2"/>' for k in range(4))+f'<rect x="-40" y="-18" width="16" height="14" rx="2" fill="#e0a100"/><path d="M20 -4 v-12 h10 v12" fill="#c98a4a"/></g>'
def n2with(f):
    return base()+hole(292,170,58,88,outside2(292,170,56,84,(4,-50)))+lamp(150,8,26)+''.join(f'<path d="M{268+(k%2)*20} {272+k*18} h36 l-6 7 h-30z" fill="#c98a4a" stroke="#8a5a2b" stroke-width="2"/>' for k in range(3))+floor(H-70)+f+rug
for k,f in zip('abcd',[fang(292,345),estufa(300,340),rodes(292,328),fusta(292,340)]):
    open(f'/tmp/n2/ll{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{n2with(f)}</svg>{TAB}</body>')
def pipe(x,y):  # tub que puja i gira cap a la paret de la dreta (no trepitja els esglaons)
    return f'<path d="M{x} {y} V{y-40} Q{x} {y-52} {x+12} {y-52} H{W+10}" stroke="#2b2b2b" stroke-width="12" fill="none"/>'
def kettle(x,y):
    return f'<g transform="translate({x} {y})"><path d="M-12 0 Q-14 -16 0 -18 Q14 -16 12 0Z" fill="#8a5a2b"/><path d="M10 -8 l10 -6" stroke="#8a5a2b" stroke-width="3"/><path d="M-8 -18 Q0 -28 8 -18" stroke="#3a2a1a" stroke-width="2" fill="none"/><path d="M18 -22 q4 -8 0 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/></g>'
def e1(x,y):  # panxuda rodona
    return pipe(x,y-46)+f'<g transform="translate({x} {y})"><circle cy="40" r="110" fill="url(#lamp)"/><rect x="-26" y="-46" width="52" height="10" rx="3" fill="#2b2b2b"/><ellipse cx="0" cy="18" rx="44" ry="52" fill="#2f2f2f"/><ellipse cx="-14" cy="0" rx="10" ry="22" fill="#4a4a4a" opacity=".6"/><rect x="-20" y="18" width="40" height="30" rx="8" fill="#1a0f06" stroke="#555" stroke-width="3"/><g transform="translate(0 44) scale(.8)">{FL}</g><path d="M-30 64 l-8 24 M30 64 l8 24" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/></g>'+logs(x-70,y+92,3)
def e2(x,y):  # quadrada amb bullidor
    return pipe(x+14,y)+f'<g transform="translate({x} {y})"><circle cy="40" r="110" fill="url(#lamp)"/><rect x="-44" y="0" width="88" height="78" rx="8" fill="#2f2f2f"/><rect x="-48" y="-6" width="96" height="10" rx="3" fill="#3d3d3d"/><rect x="-30" y="20" width="60" height="42" rx="6" fill="#1a0f06" stroke="#555" stroke-width="3"/><g transform="translate(0 58)">{FL}</g><rect x="-38" y="78" width="8" height="14" fill="#2b2b2b"/><rect x="30" y="78" width="8" height="14" fill="#2b2b2b"/></g>'+kettle(x-20,y-6)+logs(x-70,y+96,3)
def e3(x,y):  # de ferro colat amb ornaments, to marró rogenc
    return pipe(x,y)+f'<g transform="translate({x} {y})"><circle cy="40" r="110" fill="url(#lamp)"/><rect x="-46" y="0" width="92" height="82" rx="12" fill="#4a2a1c"/><rect x="-46" y="0" width="92" height="82" rx="12" fill="none" stroke="#7a4a30" stroke-width="3"/><path d="M-36 12 q8 -6 16 0 q8 6 16 0 q8 -6 16 0 q8 6 16 0" stroke="#a8743d" stroke-width="2" fill="none"/><path d="M-26 74 V46 Q0 24 26 46 V74Z" fill="#1a0f06" stroke="#a8743d" stroke-width="2"/><g transform="translate(0 70) scale(.85)">{FL}</g><path d="M-40 82 q0 12 -6 14 M40 82 q0 12 6 14" stroke="#4a2a1c" stroke-width="6" fill="none"/></g>'+logs(x-72,y+96,3)
def e4(x,y):  # estufa petita sobre una base de pedretes, amb llenya apilada en un racó
    return pipe(x,y)+f'<g transform="translate({x} {y})"><circle cy="40" r="110" fill="url(#lamp)"/><rect x="-54" y="84" width="108" height="12" rx="4" fill="#8c7a62"/><rect x="-38" y="6" width="76" height="76" rx="14" fill="#2f2f2f"/><circle cx="0" cy="44" r="24" fill="#1a0f06" stroke="#555" stroke-width="3"/><g transform="translate(0 60) scale(.8)">{FL}</g><circle cx="0" cy="44" r="24" fill="none" stroke="#6b6b6b" stroke-width="2" stroke-dasharray="3 4"/></g>'+kettle(x+14,y+4)+logs(x-70,y+96,5)
for k,f in zip('abcd',[e1(300,346),e2(300,340),e3(300,338),e4(300,336)]):
    open(f'/tmp/n2/es{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{n2with(f)}</svg>{TAB}</body>')
