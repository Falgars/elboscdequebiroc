exec(open('gen7.py').read().split("rows=(")[0])
src=open('gen5.py').read()
exec(src[src.index("def fire("):src.index("# ---------- NIVELL 2 arreglat")])
exec(src[src.index("def cave_bg"):src.index("def mouth(")])
import random
HEAD3=HEAD.replace('Nivell 2','Nivell 3')
def outside(cx,cy,rx,ry,treex,moon=(.45,-.5)):
    return (f'<rect x="0" y="0" width="{W}" height="{H}" fill="#1b2a4d"/>'+stars(40,W,300)+f'<g transform="translate({cx+rx*moon[0]} {cy+ry*moon[1]}) scale(.6)">{MOON}</g>'+
      f'<path d="M0 {cy+ry*.35} Q{cx} {cy+ry*.15} {W} {cy+ry*.35}V{H}H0z" fill="#24553a"/>'+
      f'<rect x="{treex-6}" y="{cy-ry*.05}" width="12" height="{ry*.45}" fill="#6b4220"/><ellipse cx="{treex}" cy="{cy-ry*.3}" rx="{rx*.55}" ry="{ry*.4}" fill="#2f6f3f"/>'+
      oak_acorns(treex,cy-ry*.3,rx*.48,LIT['r']))
def mouthP(p,inner,cid):
    return f'<clipPath id="{cid}"><path d="{p}"/></clipPath><g clip-path="url(#{cid})">{inner}</g><path d="{p}" fill="none" stroke="#24160b" stroke-width="14"/>'
def hang(xs,y0,lens):
    s=''
    for i,(x,l) in enumerate(zip(xs,lens)):
        s+=f'<path d="M{x-5} {y0} L{x} {y0+l*.55} L{x+5} {y0}Z" fill="#5a3a1f"/>'+f'<path d="M{x} {y0+l*.5} V{y0+l}" stroke="#d8c39a" stroke-width="1"/>'+star(x,y0+l+8,8.5,i<LIT['v'])
    return s
def stream(path):
    return f'<path d="{path}" fill="#3f7fbf"/><path d="{path}" fill="none" stroke="#7fb8e6" stroke-width="2" opacity=".6"/>'
def flowers(pts): return ''.join(f'<path d="M{x} {y+4} v12" stroke="#2f6f3f" stroke-width="2"/>'+hep(x,y,8.5,i<2) for i,(x,y) in enumerate(pts))
def stones(pts): return ''.join(f'<ellipse cx="{x}" cy="{y}" rx="16" ry="11" fill="url(#pglow2)" />'*(i<1)+stoneB(x,y,i<1,10,6.5) for i,(x,y) in enumerate(pts))
DEF4=DEF3.replace('</defs>','<radialGradient id="pglow2"><stop offset="0" stop-color="#bfe0ff" stop-opacity=".7"/><stop offset="1" stop-color="#bfe0ff" stop-opacity="0"/></radialGradient></defs>')
glow=lambda x,y,r: f"<circle cx=\"{x}\" cy=\"{y}\" r=\"{r}\" fill=\"url(#lamp)\"/>"
cfl=lambda y: f'<path d="M0 {y} Q180 {y-25} {W} {y}V{H}H0z" fill="#4a2e18"/>'
# 1: boca al fons al mig; rierol baixa cap a nosaltres; foguera a l'esquerra
p1='M120 330 C110 200 150 140 180 135 C215 140 250 200 240 330Z'
V1=(cave_bg()+mouthP(p1,outside(180,230,60,110,205),'m1')+cfl(330)+
    stream('M165 330 Q170 380 140 430 Q120 480 110 520 H250 Q230 470 220 430 Q200 380 195 330Z')+
    hang([30+i*33.3 for i in range(10)],0,[40,60,30,70,45,55,35,65,40,50])+
    flowers([(60,400),(40,440),(70,470),(30,490),(80,505),(290,400),(315,430),(285,460),(330,480),(300,505)])+
    stones([(160,355),(185,385),(150,410),(175,435),(145,460),(200,460),(160,485),(215,490),(135,505),(185,510)])+
    glow(70,330,110)+fire(70,345,.8))
# 2: boca a la dreta; rierol ve del fons fosc a l'esquerra i surt per la boca
p2='M250 360 C240 220 270 130 320 120 C350 125 365 200 360 360Z'
V2=(cave_bg()+f'<ellipse cx="60" cy="300" rx="40" ry="28" fill="#120a04"/>'+mouthP(p2,outside(305,240,60,120,320,(-.2,-.6)),'m2')+cfl(360)+
    stream('M40 310 Q120 330 160 380 Q200 430 260 420 Q300 410 340 380 L360 410 Q300 450 250 460 Q180 470 140 420 Q100 360 30 330Z')+
    hang([24+i*22 for i in range(10)],0,[50,35,60,40,55,30,65,45,38,52])+
    flowers([(30,400),(55,430),(25,460),(70,480),(40,500),(100,470),(130,500),(170,505),(210,500),(250,505)])+
    stones([(70,320),(105,335),(135,360),(160,390),(190,415),(220,428),(255,438),(285,430),(315,418),(340,400)])+
    glow(235,330,100)+fire(232,345,.75))
# 3: túnel fosc al fons, rierol cap a la boca a l'esquerra; foguera al mig sobre sorra
p3='M10 380 C0 250 30 150 90 140 C140 150 160 260 150 380Z'
V3=(cave_bg()+f'<ellipse cx="290" cy="260" rx="50" ry="40" fill="#120a04"/>'+mouthP(p3,outside(80,260,70,120,95,(.2,-.55)),'m3')+cfl(380)+
    stream('M260 280 Q250 330 200 360 Q150 390 110 400 L100 430 Q170 420 230 380 Q290 340 320 290Z')+
    hang([30+i*33.3 for i in range(10)],0,[35,55,40,60,30,50,45,58,36,48])+
    flowers([(180,330),(215,305),(245,290),(290,320),(310,345),(330,370),(300,395),(260,410),(230,425),(320,420)])+
    stones([(250,300),(235,325),(210,345),(185,362),(160,375),(135,388),(115,402),(275,290),(222,355),(170,382)])+
    f'<ellipse cx="200" cy="470" rx="90" ry="24" fill="#c8a46a" opacity=".6"/>'+glow(200,450,110)+fire(200,465,.85))
# 4: bauma ampla (com la del Toll): sostre de roca a dalt, paisatge ample
p4='M0 520 V230 C60 170 300 170 360 230 V520Z'
V4=(cave_bg()+mouthP(p4,outside(180,330,150,160,250,(-.5,-.45)),'m4')+
    f'<path d="M0 0 H360 V200 C300 160 60 160 0 210Z" fill="#3a2414"/>'+
    hang([30+i*33.3 for i in range(10)],150,[30,45,25,50,35,40,28,48,32,42])+
    stream('M120 520 Q150 440 210 400 Q260 370 330 360 L360 380 Q280 395 240 420 Q190 460 190 520Z')+
    flowers([(100,470),(80,500),(60,450),(40,485),(110,440),(250,470),(280,490),(300,450),(320,480),(340,505)])+
    stones([(150,490),(165,465),(185,440),(205,425),(228,410),(252,398),(276,388),(300,380),(325,373),(345,368)])+
    glow(60,400,100)+fire(60,415,.8))
for k,body in zip('1234',[V1,V2,V3,V4]):
    open(f'/tmp/n2/k{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD3}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF4}{body}</svg>{TAB}</body>')
