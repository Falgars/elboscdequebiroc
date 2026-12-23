exec(open('gen5.py').read().split("# ---------- NIVELL 2 arreglat")[0])
exec("\n".join(l for l in open('gen5.py').read().split('\n') if False))
src=open('gen5.py').read()
exec(src[src.index("FL='<g"):src.index("def fang(")])
exec(src[src.index("def pipe("):src.index("def e1(")]); exec(src[src.index("def e2("):src.index("def e3(")])
PC=['#e76f51','#f4a261','#e9c46a','#2a9d8f','#8e7dbe','#d4577a','#4f86c6','#c97b3a','#6bb07a','#b5838d']
def star(x,y,r,on):
    import math
    pts=' '.join(f'{x+(r if i%2==0 else r*.45)*math.sin(i*math.pi/5):.1f},{y-(r if i%2==0 else r*.45)*math.cos(i*math.pi/5):.1f}' for i in range(10))
    g=f'<circle cx="{x}" cy="{y}" r="{r*1.5}" fill="#ffd34d" opacity=".25"/>' if on else ''
    return g+f'<polygon points="{pts}" fill="{"url(#gold)" if on else "#6b6b62"}" stroke="{"#8a6508" if on else "#4f4f47"}" stroke-width="1.2" stroke-linejoin="round"/>'
def hep(x,y,r,on):
    p=''.join(f'<ellipse cx="{x}" cy="{y-r*.5}" rx="{r*.33}" ry="{r*.55}" transform="rotate({a} {x} {y})" fill="{"#b48be3" if on else "#6b6b62"}" stroke="{"#7b55b8" if on else "none"}" stroke-width=".8"/>' for a in range(0,360,60))
    c=f'<circle cx="{x}" cy="{y}" r="{r*.27}" fill="{"#f6f2ff" if on else "#55554d"}"/>'
    g=f'<circle cx="{x}" cy="{y}" r="{r*1.3}" fill="#c9a8ff" opacity=".22"/>' if on else ''
    return g+p+c
def pot(x,y): return f'<path d="M{x-8} {y} h16 l-3 13 h-10z" fill="#c2703a" stroke="#8a4a20" stroke-width="1"/><rect x="{x-9}" y="{y-2}" width="18" height="4" rx="1.5" fill="#d98a50"/>'
def stone(x,y,k,on,rx=11,ry=7):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{PC[k] if on else "#6b6b62"}" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/>'+(f'<ellipse cx="{x-3}" cy="{y-2.5}" rx="4" ry="2" fill="#fff" opacity=".6"/>' if on else '')
def deco_books(x,y,n,cols=('#8a3b2b','#2f5a3a','#6b4a2a','#3a4a6b')):
    return ''.join(f'<rect x="{x+i*9}" y="{y-28+(i%2)*3}" width="8" height="{28-(i%2)*3}" rx="1.5" fill="{cols[i%4]}" stroke="#2a1a0c" stroke-width=".6"/>' for i in range(n))
SX=lambda i: 30+i*18.4
def rowsA():  # estels drets en peanyes, hepàtiques en testets, pedres
    s=''
    for k,y in enumerate((190,282,374)):
        s+=shelf(26,y,182)
    s+=''.join(f'<rect x="{SX(i)-2}" y="182" width="4" height="8" fill="#8a5a2b"/>'+star(SX(i),170,8.5,i<LIT['v']) for i in range(10))
    s+=''.join(hep(SX(i),258,9,i<2)+pot(SX(i),267) for i in range(10))
    s+=''.join(stone(SX(i),367,i,i<1,8,6) for i in range(10))
    return s
def rowsB():  # estels penjant de fils, hepàtiques en testets, pedres en un safareig de fusta; llibres de decoració als costats
    s=shelf(26,120,182)+shelf(26,282,182)+shelf(26,374,182)
    s+=''.join(f'<path d="M{SX(i)} 129 V{150+(i%2)*14}" stroke="#d8c39a" stroke-width="1"/>'+star(SX(i),160+(i%2)*14,8.5,i<LIT['v']) for i in range(10))
    s+=deco_books(30,282,4)+''.join(hep(78+i*13.5,262,7.5,i<2)+pot(78+i*13.5,270) for i in range(10))
    s+=f'<rect x="28" y="356" width="178" height="18" rx="4" fill="#a8743d" stroke="#6b4220" stroke-width="2"/>'+''.join(stone(40+i*17.2,362,i,i<1,8,5.5) for i in range(10))
    return s
def rowsC():  # estels dins de pots de vidre (com cuques de llum), hepàtiques, pedres
    s=''.join(shelf(26,y,182) for y in (196,282,374))
    for i in range(5):
        for j in range(2):
            idx=i*2+j; x=40+i*36+j*16; on=idx<LIT['v']
            s+=f'<rect x="{x-7}" y="{176}" width="14" height="20" rx="4" fill="#cfe6ff" opacity=".35" stroke="#e8f4ff" stroke-width="1"/><rect x="{x-6}" y="173" width="12" height="4" rx="1" fill="#8a5a2b"/>'+star(x,187,6,on)
    s+=''.join(hep(SX(i),258,9,i<2)+pot(SX(i),267) for i in range(10))
    s+=''.join(stone(SX(i),367,i,i<1,8,6) for i in range(10))
    return s
def rowsD():  # garlanda d'estels a dalt del nínxol, jardinera llarga d'hepàtiques, pedres en fila; llibres de decoració
    s=f'<path d="M30 150 Q117 186 204 150" stroke="#d8c39a" stroke-width="1.5" fill="none"/>'
    import math
    for i in range(10):
        t=i/9; x=30+174*t; y=150+36*4*t*(1-t)*.98+8
        s+=star(x,y+4,8.5,i<LIT['v'])
    s+=shelf(26,282,182)+f'<rect x="30" y="266" width="174" height="16" rx="3" fill="#8a5a2b" stroke="#5e3a17" stroke-width="1.5"/>'+''.join(hep(SX(i),252,9,i<2)+f'<path d="M{SX(i)} 261 v6" stroke="#2f6f3f" stroke-width="2"/>' for i in range(10))
    s+=shelf(26,374,182)+''.join(stone(SX(i),367,i,i<1,8,6) for i in range(10))+deco_books(150,240,6)
    return s
def baseNoBooks():
    return wall()+niche(14,110,206,330)+'<circle cx="117" cy="170" r="110" fill="url(#lamp)"/>'
def n2(rows):
    return baseNoBooks()+rows+hole(292,170,58,88,outside2(292,170,56,84,(4,-50)))+lamp(150,8,26)+''.join(f'<path d="M{268+(k%2)*20} {272+k*18} h36 l-6 7 h-30z" fill="#c98a4a" stroke="#8a5a2b" stroke-width="2"/>' for k in range(3))+floor(H-70)+e2(300,340)+rug
for k,r in zip('abcd',[rowsA(),rowsB(),rowsC(),rowsD()]):
    open(f'/tmp/n2/p{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{n2(r)}</svg>{TAB}</body>')
