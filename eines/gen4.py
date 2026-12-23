exec(open('gen3.py').read().split("rug=")[0])
rug=f'<ellipse cx="180" cy="{H-34}" rx="110" ry="20" fill="#2f8a4c" opacity=".75"/><ellipse cx="180" cy="{H-34}" rx="92" ry="14" fill="none" stroke="#e0a100" stroke-width="3" opacity=".8"/>'
def acorns_in(cx,cy,rx,ry,lit,s=1.05):
    P=[(-.55,-.12),(-.15,-.2),(.3,-.15),(.62,.05),(-.62,.3),(-.22,.2),(.18,.25),(.55,.42),(-.3,.62),(.12,.62)]
    return ''.join(acorn(cx+a*rx,cy+b*ry,s,k<lit) for k,(a,b) in enumerate(P))
base=lambda: wall()+niche(14,110,206,330)+'<circle cx="117" cy="170" r="110" fill="url(#lamp)"/>'+shelvesL(26,182)
win=lambda: hole(292,225,60,95,outside2(292,225,58,90,(5,-58)))+lamp(292,22,44)
def lad(x1,y1,x2,y2,w=26,col='#c98a4a',n=6):
    import math
    dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy); nx,ny=-dy/L*w/2,dx/L*w/2
    s=f'<path d="M{x1+nx} {y1+ny} L{x2+nx} {y2+ny} M{x1-nx} {y1-ny} L{x2-nx} {y2-ny}" stroke="{col}" stroke-width="6" stroke-linecap="round"/>'
    for i in range(1,n+1):
        t=i/(n+1); px,py=x1+dx*t,y1+dy*t
        s+=f'<path d="M{px+nx} {py+ny} L{px-nx} {py-ny}" stroke="{col}" stroke-width="5" stroke-linecap="round"/>'
    return s
# a: escala recta vertical del forat al terra
A=base()+win()+lad(292,318,292,H-62)+floor(H-70)+rug
# b: escala inclinada, recolzada a la vora del forat
B=base()+win()+lad(300,312,258,H-58,26)+floor(H-70)+rug
# c: escala de corda (travessers de fusta i cordes)
def rope(x,y1,y2,w=24):
    s=f'<path d="M{x-w/2} {y1} Q{x-w/2-4} {(y1+y2)/2} {x-w/2} {y2} M{x+w/2} {y1} Q{x+w/2+4} {(y1+y2)/2} {x+w/2} {y2}" stroke="#d8c39a" stroke-width="3" fill="none"/>'
    for y in range(int(y1)+14,int(y2),20): s+=f'<rect x="{x-w/2-3}" y="{y}" width="{w+6}" height="6" rx="2" fill="#c98a4a"/>'
    return s
C=base()+win()+rope(292,316,H-58)+floor(H-70)+rug
# d: graons tallats al tronc (fusta clara sortint de la paret)
D=base()+win()+''.join(f'<path d="M{262+(k%2)*22} {336+k*30} h40 l-6 8 h-34z" fill="#c98a4a" stroke="#8a5a2b" stroke-width="2"/>' for k in range(5))+floor(H-70)+rug
for k,body in zip('abcd',[A,B,C,D]):
    open(f'/tmp/n2/s{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF2}{body}</svg>{TAB}</body>')
