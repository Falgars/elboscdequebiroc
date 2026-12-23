exec(open('gen10.py').read().split("V=[")[0])
def river_draw(pts,w0,w1):
    n=len(pts); out=''
    for col,extra in (('#7fb8e6',4),('#3f7fbf',0)):
        for i in range(n-1):
            w=w0+(w1-w0)*i/(n-1)+extra
            (x1,y1),(x2,y2)=pts[i],pts[i+1]
            out+=f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w:.1f}" stroke-linecap="round"/>'
    return out
def scene(cx,top,half,ground,treex,moonx,flx0,flx1,riv,w0,w1,firexy,starsvg,cid):
    p=mouth_path(cx,top,half)
    out=outside2b(cx-half,cx+half,top,ground,treex,moonx,flrow(flx0,flx1,ground+12,10,10))
    return (cave_bg()+starsvg+mouthP(p,out,cid)+cfl(470)+river_draw(riv,w0,w1)+stones_on(riv[3:-2])+glow(firexy[0],firexy[1]-10,90)+fire(firexy[0],firexy[1],.8))

def sinu(x0,y0,y1,amp,turns,phase=0,drift=0,n=40):
    pts=[]
    for i in range(n):
        t=i/(n-1); y=y0+(y1-y0)*t
        a=amp*(0.25+0.75*t)   # més ample a prop
        pts.append((x0+drift*t+a*math.sin(phase+t*math.pi*turns), y))
    return pts
SR=stars_row(30,330,[38,58,34,64,44,54,36,60,40,50])
V=[
 scene(180,115,118,355,105,250,70,300, sinu(180,352,528,70,2.2),10,62,(55,490),SR,'v1'),
 scene(180,115,118,355,255,110,70,300, sinu(185,352,528,85,2.6,math.pi),10,60,(305,490),SR,'v2'),
 scene(180,115,118,355,105,250,70,300, sinu(175,352,528,75,3.0,0,-30),10,58,(310,492),SR,'v3'),
 scene(180,115,118,355,255,110,70,300, sinu(180,352,528,95,1.8,math.pi*.5,20),10,66,(50,490),SR,'v4'),
]
for k,body in enumerate(V,1):
    open(f'/tmp/n2/w{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD3}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF4}{body}</svg>{TAB}</body>')
