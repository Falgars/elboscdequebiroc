exec(open('gen.py').read().split("W,H=360,520")[0])
W,H=360,520
def wall():
    s=f'<rect width="{W}" height="{H}" fill="#6b4220"/>'
    for i,x in enumerate(range(-20,W+40,22)):
        b=(x-180)*.35
        s+=f'<path d="M{x} -10 Q{x+b} {H/2} {x} {H+10}" stroke="{"#5a3618" if i%2 else "#7a4c24"}" stroke-width="{5 if i%2 else 3}" fill="none" opacity=".8"/>'
    s+=f'<rect width="{W}" height="{H}" fill="url(#curve)"/>'
    return s
def floor(y):
    return f'<ellipse cx="180" cy="{y+70}" rx="230" ry="90" fill="#9a6a3a"/>'+''.join(f'<ellipse cx="180" cy="{y+70}" rx="{230-k*28}" ry="{90-k*11}" fill="none" stroke="#7a4c24" stroke-width="2.5" opacity=".7"/>' for k in range(1,8))
def hole(cx,cy,rx,ry,inner):
    p=f'M{cx-rx} {cy} C{cx-rx} {cy-ry*1.1} {cx+rx*.9} {cy-ry*1.2} {cx+rx} {cy-ry*.1} C{cx+rx*1.05} {cy+ry} {cx-rx*.8} {cy+ry*1.15} {cx-rx} {cy}Z'
    cid=f'h{cx}{cy}'
    return f'<clipPath id="{cid}"><path d="{p}"/></clipPath><g clip-path="url(#{cid})">{inner}</g><path d="{p}" fill="none" stroke="#3b2412" stroke-width="14"/><path d="{p}" fill="none" stroke="#a8743d" stroke-width="4" transform="translate(0 2)" opacity=".7"/>'
def outside(cx,cy,r,moon=(0,0)):
    return (f'<rect x="{cx-r*2}" y="{cy-r*2}" width="{r*4}" height="{r*4}" fill="#1b2a4d"/>'+stars(25,W,H)+
            f'<g transform="translate({cx+moon[0]} {cy+moon[1]}) scale(.8)">{MOON}</g>'+
            f'<path d="M{cx-r*1.6} {cy+r*.35} Q{cx} {cy-r*.1} {cx+r*1.6} {cy+r*.5}" stroke="#5e3a17" stroke-width="10" fill="none"/>'+
            f'<ellipse cx="{cx-r*.55}" cy="{cy+r*.05}" rx="{r*.55}" ry="{r*.3}" fill="#2f6f3f"/><ellipse cx="{cx+r*.6}" cy="{cy+r*.2}" rx="{r*.55}" ry="{r*.3}" fill="#2a6438"/>'+
            oak_acorns(cx,cy+r*.15,r*.95,LIT['r']))
def niche(x,y,w,h):
    return (f'<path d="M{x} {y+h} V{y+40} Q{x} {y} {x+w/2} {y} Q{x+w} {y} {x+w} {y+40} V{y+h}Z" fill="#2c1a0b"/>'+
            f'<path d="M{x} {y+h} V{y+40} Q{x} {y} {x+w/2} {y} Q{x+w} {y} {x+w} {y+40} V{y+h}" fill="none" stroke="#3b2412" stroke-width="10"/>')
def shelvesIn(x,y,w,gap):
    return ''.join(shelf(x,y+gap*k,w)+books(x,y+gap*k,w,kind,h=32) for k,kind in enumerate('vcg'))
DEF2=DEFS.replace('</defs>','<radialGradient id="curve" cx=".5" cy=".45" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient></defs>').replace('<radialGradient id="lamp"','<linearGradient id="gold" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#e8b923"/><stop offset="1" stop-color="#a87a06"/></linearGradient><radialGradient id="lamp"')
# 1: forat a dalt al mig, nínxol a sota
V1=wall()+hole(180,92,105,62,outside(180,92,70,(55,-25)))+niche(22,182,316,250)+f'<circle cx="180" cy="230" r="120" fill="url(#lamp)"/>'+shelvesIn(40,246,280,66)+floor(H-70)
# 2: forat alt a l'esquerra, nínxol a la dreta
V2=wall()+hole(78,190,58,120,outside(78,190,62,(0,-80)))+niche(150,120,196,320)+f'<circle cx="248" cy="180" r="110" fill="url(#lamp)"/>'+''.join(shelf(162,190+92*k,172)+books(162,190+92*k,172,kind,h=34) for k,kind in enumerate('vcg'))+floor(H-70)
# 3: forat gran ample a dalt, nínxol ample a baix
V3=wall()+hole(180,105,160,80,outside(180,105,88,(90,-30)))+niche(14,215,332,225)+f'<circle cx="180" cy="270" r="140" fill="url(#lamp)"/>'+shelvesIn(30,272,300,62)+floor(H-70)
# 4: nínxol a l'esquerra, forat rodó a la dreta, llumeta penjada
V4=wall()+niche(14,110,210,330)+f'<circle cx="120" cy="170" r="110" fill="url(#lamp)"/>'+''.join(shelf(26,190+92*k,186)+books(26,190+92*k,186,kind,h=34) for k,kind in enumerate('vcg'))+hole(292,215,56,80,outside(292,215,58,(0,-50)))+f'<path d="M290 0v40" stroke="#2a1a0c" stroke-width="2"/><path d="M282 40h16l-3 20h-10z" fill="#e0a100"/><circle cx="290" cy="64" r="6" fill="#ffd27a"/><circle cx="290" cy="64" r="40" fill="url(#lamp)"/>'+floor(H-70)
HEAD='<div style="height:56px;background:#1f5a3d;display:flex;align-items:center;padding:0 12px;gap:8px;font:700 21px system-ui;color:#fff">Nivell 2 <span style="background:#164630;color:#ffd34d;font-size:16px;padding:3px 9px;border-radius:12px">10/40</span><span style="flex:1"></span><span style="background:#fff;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;color:#2f6f3f">▮</span><span style="background:#fff;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;color:#1f5a3d">?</span></div>'
TAB='<div style="height:64px;background:#10261b;display:flex;gap:4px;padding:6px">'+''.join(f'<div style="flex:1;background:{c};border-radius:10px"></div>' for c in ['#e8902a','#5a4410','#1f5a3d','#1b4a5a','#6a4fb0'])+'</div>'
for k,body in zip('1234',[V1,V2,V3,V4]):
    open(f'/tmp/n2/r{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{body}</svg>{TAB}</body>')
