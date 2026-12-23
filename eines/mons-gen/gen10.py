exec(open('gen9.py').read().split("# A: boca gran a la dreta")[0].replace('translate({moonx} {ytop+40})','translate({moonx} {ytop+95})'))
import math
def mouth_path(cx,top,half,bottom=470):
    return f'M{cx-half} {bottom} C{cx-half-8} {top+140} {cx-half*.55} {top} {cx} {top} C{cx+half*.55} {top} {cx+half+8} {top+140} {cx+half} {bottom}Z'
def river(pts,w0,w1):
    # cinta que s'eixampla de w0 (lluny) a w1 (a prop)
    L=[];R=[]
    for i,(x,y) in enumerate(pts):
        t=i/(len(pts)-1); w=w0+(w1-w0)*t
        if i<len(pts)-1: dx=pts[i+1][0]-x; dy=pts[i+1][1]-y
        else: dx=x-pts[i-1][0]; dy=y-pts[i-1][1]
        n=math.hypot(dx,dy); nx,ny=-dy/n*w/2,dx/n*w/2
        L.append((x+nx,y+ny)); R.append((x-nx,y-ny))
    d='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in L)+' L'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in reversed(R))+'Z'
    return d
def bez(p0,p1,p2,n=24): return [((1-t)**2*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0],(1-t)**2*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]) for t in [i/(n-1) for i in range(n)]]
def stones_on(pts,n=10):
    idx=[int(round(i*(len(pts)-1)/(n-1))) for i in range(n)]
    return stones([pts[i] for i in idx])
def stars_row(x0,x1,lens): n=10; return hang([x0+(x1-x0)*i/(n-1) for i in range(n)],0,lens)
def stars_arc(cx,top,half,n=10):
    s=''
    for i in range(n):
        t=i/(n-1); ang=math.pi*(1-t); x=cx+math.cos(ang)*(half+22); y=top+60-math.sin(ang)*60+ (0 if 0.15<t<0.85 else 60)
        s+=f'<path d="M{x} 0 V{y}" stroke="#d8c39a" stroke-width="1"/>'+star(x,y+8,8.5,i<LIT['v'])
    return s
def scene(cx,top,half,ground,treex,moonx,flx0,flx1,riv,w0,w1,firexy,starsvg,cid):
    p=mouth_path(cx,top,half)
    out=outside2b(cx-half,cx+half,top,ground,treex,moonx,flrow(flx0,flx1,ground+12,10,10))
    rp=riv
    return (cave_bg()+starsvg+mouthP(p,out,cid)+cfl(470)+
        f'<path d="{river(rp,w0,w1)}" fill="#3f7fbf"/><path d="{river(rp,w0,w1)}" fill="none" stroke="#7fb8e6" stroke-width="2" opacity=".6"/>'+
        stones_on(rp[3:-2])+glow(firexy[0],firexy[1]-10,90)+fire(firexy[0],firexy[1],.8))
V=[
 # 1 boca al mig; riu entra pel mig i surt per baix a l'esquerra
 scene(180,120,120,360,250,120,70,300, bez((185,358),(190,450),(40,525)),12,70,(300,488), stars_row(25,335,[40,60,35,70,45,55,38,66,42,52]),'s1'),
 # 2 boca al mig; riu entra i surt per baix a la dreta; foguera a l'esquerra
 scene(180,110,130,350,110,250,60,300, bez((175,348),(170,450),(330,525)),12,70,(60,488), stars_row(25,335,[55,35,65,40,60,30,58,44,62,38]),'s2'),
 # 3 boca a l'esquerra gran; riu travessa cap a baix a la dreta
 scene(130,110,120,355,80,185,20,240, bez((140,352),(200,430),(370,500)),12,64,(70,490), stars_arc(130,110,120),'s3'),
 # 4 boca a la dreta gran; riu cap a baix a l'esquerra; foguera al mig
 scene(235,105,120,355,280,175,125,345, bez((225,352),(160,430),(-10,500)),12,64,(250,492), stars_row(20,330,[45,65,40,72,48,60,42,68,46,58]),'s4'),
 # 5 boca ample i baixa al mig; riu recte cap a nosaltres; estels en arc seguint la boca
 scene(180,150,140,370,260,95,60,310, bez((180,368),(178,450),(185,525)),10,90,(310,490), stars_arc(180,150,140),'s5'),
 # 6 boca al mig, riu fa una S; foguera a l'esquerra davant
 scene(180,115,118,355,105,250,70,300, [(180+60*math.sin(t*math.pi*1.3)*t, 352+t*175) for t in [i/23 for i in range(24)]],12,66,(55,490), stars_row(30,330,[38,58,34,64,44,54,36,60,40,50]),'s6'),
]
for k,body in enumerate(V,1):
    open(f'/tmp/n2/u{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD3}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF4}{body}</svg>{TAB}</body>')
