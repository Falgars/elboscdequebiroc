import random
random.seed(7)
VOC=('url(#gold)','#8a6508'); COM=('#b48be3','#7b55b8'); GRA=('#5f9fd6','#2f6aa0'); OFF=('#5b5f58','#46493f')
LIT={'v':4,'c':2,'g':1,'r':3}
def acorn(x,y,s=1,on=True):
    nut='#d98c2b' if on else '#6b6b5e'; cap='#7a4a1c' if on else '#4f4f45'
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M-6 0 Q-7 10 0 15 Q7 10 6 0Z" fill="{nut}"/><path d="M-8 1 Q0 -9 8 1Z" fill="{cap}"/><path d="M0 -6v-4" stroke="{cap}" stroke-width="2"/></g>'
def books(x,y,w,kind,n=10,h=34,lean=True):
    col={'v':VOC,'c':COM,'g':GRA}[kind]; out=[]; bw=w/n
    for i in range(n):
        on=i<LIT[kind]; c=col if on else OFF; hh=h-random.randint(0,8); bx=x+i*bw
        out.append(f'<rect x="{bx+1:.1f}" y="{y-hh}" width="{bw-2:.1f}" height="{hh}" rx="2" fill="{c[0]}" stroke="{c[1]}" stroke-width="1.2"/>')
        out.append(f'<rect x="{bx+2.5:.1f}" y="{y-hh+6}" width="{bw-5:.1f}" height="3" fill="{c[1]}" opacity=".7"/>')
        if on:
            cx=bx+bw/2; cy=y-hh/2+5
            if kind=='v': out.append(f'<path d="M{cx} {cy-5} l1.5 3.3 3.6.4-2.7 2.4.8 3.6-3.2-1.9-3.2 1.9.8-3.6-2.7-2.4 3.6-.4z" fill="#fff8d0" stroke="#8a6508" stroke-width=".5"/>')
            elif kind=='c': out.append(''.join(f'<ellipse cx="{cx}" cy="{cy-2.4}" rx="1.6" ry="2.6" transform="rotate({a} {cx} {cy})" fill="#f3ecff"/>' for a in range(0,360,60))+f'<circle cx="{cx}" cy="{cy}" r="1.2" fill="#fff"/>')
            else: out.append(f'<ellipse cx="{cx}" cy="{cy}" rx="4.2" ry="3" fill="#dcefff" stroke="#2f6aa0" stroke-width=".5"/>')
        if False and on and kind=='v': out.append(f'<rect x="{bx+2.5:.1f}" y="{y-hh+12}" width="{bw-5:.1f}" height="2" fill="#fff8d0" opacity=".9"/><circle cx="{bx+bw/2:.1f}" cy="{y-hh/2+4:.1f}" r="2" fill="#fff8d0"/>')
        if on: out.append(f'<rect x="{bx+1:.1f}" y="{y-hh}" width="{bw-2:.1f}" height="{hh}" rx="2" fill="url(#glow)" opacity=".35"/>')
    return ''.join(out)
def shelf(x,y,w): return f'<rect x="{x-6}" y="{y}" width="{w+12}" height="9" rx="3" fill="#8a5a2b"/><rect x="{x-6}" y="{y+7}" width="{w+12}" height="3" fill="#5e3a17"/>'
def oak_acorns(cx,cy,r,lit):
    pts=[(cx-r*.6,cy-r*.2),(cx-r*.25,cy+r*.35),(cx+r*.2,cy-r*.45),(cx+r*.6,cy+r*.1),(cx-r*.05,cy-r*.05),(cx+r*.35,cy+r*.45),(cx-r*.45,cy+r*.55),(cx+r*.7,cy-r*.4),(cx-r*.75,cy+r*.2),(cx+r*.05,cy+r*.6)]
    return ''.join(acorn(px,py,1.1,k<lit) for k,(px,py) in enumerate(pts))
MOON='<circle r="22" fill="#fff6d6"/><circle r="30" fill="#fff6d6" opacity=".18"/>'
DEFS='<defs><linearGradient id="glow" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="gold" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#e8b923"/><stop offset="1" stop-color="#a87a06"/></linearGradient><radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>'
def stars(n,w,h):
    return ''.join(f'<circle cx="{random.randint(0,w)}" cy="{random.randint(0,h)}" r="{random.choice([1,1.3,1.7])}" fill="#fff" opacity="{random.choice([.5,.7,.9])}"/>' for _ in range(n))
W,H=360,520
def shelves3(x,y0,w,gap=62):
    return ''.join(shelf(x,y0+gap*k,w)+books(x,y0+gap*k,w,kind) for k,kind in enumerate('vcg'))
# A: interior, finestra rodona amb branca de glans
A=f'''<rect width="{W}" height="{H}" fill="#3b2412"/><rect y="0" width="{W}" height="{H}" fill="url(#wood)"/>
<path d="M0 0h{W}v{H}H0z" fill="#4a2e16"/>{''.join(f'<path d="M{x} 0v{H}" stroke="#3a2210" stroke-width="2" opacity=".6"/>' for x in range(20,W,38))}
<circle cx="250" cy="108" r="78" fill="#1b2a4d" stroke="#7a4a1c" stroke-width="12"/><g transform="translate(285 70)">{MOON}</g>
<path d="M180 150 Q240 120 330 140" stroke="#5e3a17" stroke-width="9" fill="none"/><ellipse cx="215" cy="128" rx="34" ry="20" fill="#2f6f3f"/><ellipse cx="290" cy="136" rx="36" ry="20" fill="#2f6f3f"/>
{oak_acorns(250,128,62,LIT['r'])}
<circle cx="250" cy="108" r="78" fill="none" stroke="#7a4a1c" stroke-width="12"/><path d="M172 108h156M250 30v156" stroke="#7a4a1c" stroke-width="5"/>
<circle cx="70" cy="70" r="70" fill="url(#lamp)"/><path d="M62 20h16l-3 26h-10z" fill="#e0a100"/><circle cx="70" cy="52" r="7" fill="#ffd27a"/><path d="M70 0v20" stroke="#2a1a0c" stroke-width="2"/>
{shelves3(28,262,304)}
<path d="M0 {H-60}h{W}v60H0z" fill="#6b4220"/><ellipse cx="180" cy="{H-30}" rx="120" ry="18" fill="#b5651d" opacity=".7"/>
<g transform="translate(305 {H-110})"><rect x="0" y="0" width="8" height="110" fill="#c98a4a"/><rect x="34" y="0" width="8" height="110" fill="#c98a4a"/>{''.join(f'<rect x="0" y="{y}" width="42" height="6" fill="#c98a4a"/>' for y in range(10,110,22))}</g>'''
# B: el roure gran tallat (casa de nines), glans a la copa
B=f'''<rect width="{W}" height="{H}" fill="#14213d"/>{stars(40,W,200)}<g transform="translate(300 60)">{MOON}</g>
<path d="M0 {H-50} Q180 {H-90} {W} {H-50}V{H}H0z" fill="#24553a"/>
<ellipse cx="180" cy="120" rx="170" ry="105" fill="#2f6f3f"/><ellipse cx="90" cy="150" rx="80" ry="60" fill="#2a6438"/><ellipse cx="270" cy="150" rx="80" ry="60" fill="#2a6438"/>
{oak_acorns(180,115,140,LIT['r'])}
<path d="M60 {H-60} Q70 300 80 190 H280 Q290 300 300 {H-60}Z" fill="#7a4a1c"/>
<path d="M88 205 H272 V{H-80} H88Z" fill="#f2d7a6"/><path d="M88 205 H272 V{H-80} H88Z" fill="#3b2412" opacity=".75"/>
<circle cx="180" cy="230" r="60" fill="url(#lamp)"/>
{''.join(shelf(100,262+66*k,160)+books(100,262+66*k,160,kind,h=30) for k,kind in enumerate('vcg'))}
<path d="M60 {H-60} Q40 {H-40} 20 {H-45}M300 {H-60} Q320 {H-40} 345 {H-48}" stroke="#7a4a1c" stroke-width="14" fill="none" stroke-linecap="round"/>
<g transform="translate(36 {H-150})"><rect width="7" height="110" fill="#c98a4a"/><rect x="30" width="7" height="110" fill="#c98a4a"/>{''.join(f'<rect y="{y}" width="37" height="5" fill="#c98a4a"/>' for y in range(8,110,20))}</g>'''
# C: biblioteca rodona (paret corba), llar de foc, branca de glans a la finestra
C=f'''<rect width="{W}" height="{H}" fill="#2c1a0b"/>
<path d="M0 0 Q180 60 {W} 0V{H}H0z" fill="#5a3618"/>
<path d="M130 40 Q180 20 230 40 V140 H130Z" fill="#1b2a4d" stroke="#7a4a1c" stroke-width="8"/><g transform="translate(205 70) scale(.7)">{MOON}</g>
<path d="M120 120 Q180 95 240 112" stroke="#5e3a17" stroke-width="6" fill="none"/>{oak_acorns(180,95,46,LIT['r'])}
<path d="M130 40 Q180 20 230 40 V140 H130Z" fill="none" stroke="#7a4a1c" stroke-width="8"/>
<path d="M10 175 Q180 150 350 175" stroke="#8a5a2b" stroke-width="10" fill="none"/>
<g>{books(22,172,316,'v',h=32)}</g>
<path d="M10 245 Q180 220 350 245" stroke="#8a5a2b" stroke-width="10" fill="none"/>{books(22,242,316,'c',h=32)}
<path d="M10 315 Q180 290 350 315" stroke="#8a5a2b" stroke-width="10" fill="none"/>{books(22,312,316,'g',h=32)}
<rect x="120" y="{H-160}" width="120" height="100" rx="8" fill="#8c8c8c"/><rect x="138" y="{H-130}" width="84" height="70" rx="6" fill="#1a0f06"/>
<path d="M160 {H-62} Q170 {H-110} 180 {H-80} Q190 {H-120} 200 {H-62}Z" fill="#ff9f1c"/><path d="M170 {H-62} Q180 {H-95} 190 {H-62}Z" fill="#ffd27a"/>
<circle cx="180" cy="{H-90}" r="90" fill="url(#lamp)"/>
<path d="M0 {H-60}h{W}v60H0z" fill="#6b4220"/><ellipse cx="180" cy="{H-28}" rx="150" ry="20" fill="#2f8a4c" opacity=".6"/>'''
# D: plataforma a dalt de l'arbre, prestatges sota una teulada, cel obert
D=f'''<rect width="{W}" height="{H}" fill="#14213d"/>{stars(60,W,260)}<g transform="translate(70 70)">{MOON}</g>
<ellipse cx="300" cy="90" rx="90" ry="70" fill="#2f6f3f"/><ellipse cx="250" cy="40" rx="70" ry="45" fill="#2a6438"/>{oak_acorns(290,80,70,LIT['r'])}
<path d="M30 150 L180 95 L330 150Z" fill="#a0521d"/><path d="M30 150 L180 95 L330 150" stroke="#6b3410" stroke-width="6" fill="none"/>
<rect x="40" y="150" width="280" height="250" fill="#5a3618"/>
<circle cx="180" cy="200" r="100" fill="url(#lamp)"/>
{shelves3(56,215,248,64)}
<rect x="20" y="400" width="320" height="14" fill="#8a5a2b"/><path d="M60 414 V{H} M300 414 V{H}" stroke="#7a4a1c" stroke-width="22"/>
<path d="M150 414 Q180 470 160 {H}" stroke="#7a4a1c" stroke-width="40" fill="none"/>
{''.join(f'<path d="M{x} 414 l-6 14" stroke="#c98a4a" stroke-width="3"/>' for x in range(30,340,14))}'''
HEAD='<div style="height:56px;background:#1f5a3d;display:flex;align-items:center;padding:0 12px;gap:8px;font:700 21px system-ui;color:#fff">Nivell 2 <span style="background:#164630;color:#ffd34d;font-size:16px;padding:3px 9px;border-radius:12px">10/40</span><span style="flex:1"></span><span style="background:#fff;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;color:#2f6f3f">▮</span><span style="background:#fff;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;color:#1f5a3d">?</span></div>'
TAB='<div style="height:64px;background:#10261b;display:flex;gap:4px;padding:6px">'+''.join(f'<div style="flex:1;background:{c};border-radius:10px"></div>' for c in ['#e8902a','#5a4410','#1f5a3d','#1b4a5a','#6a4fb0'])+'</div>'
for k,body in zip('ABCD',[A,B,C,D]):
    open(f'/tmp/n2/{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEFS}{body}</svg>{TAB}</body>')
