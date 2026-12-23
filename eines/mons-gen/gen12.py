exec(open('gen11.py').read().split("SR=stars_row")[0])
HEAD4=HEAD.replace('Nivell 2','Nivell 4')
DEF5=DEF4.replace('</defs>','<linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1d2650"/><stop offset=".45" stop-color="#5a3f7a"/><stop offset=".75" stop-color="#d9775a"/><stop offset="1" stop-color="#f6b26b"/></linearGradient></defs>')
def sky(hz): return f'<rect width="{W}" height="{hz}" fill="url(#dusk)"/>'+''.join(f'<circle cx="{random.randint(0,W)}" cy="{random.randint(0,int(hz*.45))}" r="1" fill="#fff" opacity=".6"/>' for _ in range(18))
def ridge(y,amp,col,seed,step=30):
    rr=random.Random(seed); pts=[(0,y)]
    x=0
    while x<W: x+=step; pts.append((x,y-rr.random()*amp))
    return f'<path d="M0 {H} L'+' L'.join(f'{a} {b:.0f}' for a,b in pts)+f' L{W} {H}Z" fill="{col}"/>'
def sky_stars(pts): return ''.join(star(x,y,10,i<LIT['v']) for i,(x,y) in enumerate(pts))
def oak(x,y,s=1):
    return f'<g transform="translate({x} {y}) scale({s})"><rect x="-8" y="-10" width="16" height="70" fill="#6b4220"/><ellipse cx="0" cy="-50" rx="60" ry="48" fill="#2f6f3f"/><ellipse cx="0" cy="-50" rx="60" ry="48" fill="none" stroke="#24553a" stroke-width="3"/>{oak_acorns(0,-52,52,LIT["r"])}</g>'
def moon(x,y,s=.75): return f'<g transform="translate({x} {y}) scale({s})">{MOON}</g>'
def fl(pts): return ''.join(f'<path d="M{x} {y+4} v12" stroke="#24553a" stroke-width="2"/>'+hep(x,y,9,i<2) for i,(x,y) in enumerate(pts))
def rock(x,y,w,h,c='#7a6a5a'): return f'<path d="M{x} {y} q{w*.2} {-h} {w*.5} {-h} q{w*.35} 0 {w*.5} {h}Z" fill="{c}" stroke="#4f4237" stroke-width="2"/>'
ST1=[(30,60),(85,40),(140,70),(195,35),(250,62),(305,30),(60,110),(120,120),(230,115),(330,95)]
# 1: prat de cim al davant; estany petit a l'esquerra del qual neix el rierol; roure a la dreta
def v1():
    riv=sinu(60,300,528,60,1.6,math.pi*.2,140)
    return (sky(300)+sky_stars(ST1)+moon(290,150)+ridge(285,40,'#6d5a8f',1)+ridge(300,30,'#4f4a78',2)+ridge(330,25,'#3b5a5a',3)+
       f'<path d="M0 {H} V310 Q180 280 {W} 315 V{H}Z" fill="#4f8a4a"/>'+f'<ellipse cx="60" cy="300" rx="48" ry="12" fill="#3f7fbf" stroke="#7fb8e6" stroke-width="2"/>'+
       river_draw(riv,10,60)+stones_on(riv[3:-2])+oak(300,360,.9)+fl([(40,380),(25,420),(60,445),(30,470),(70,500),(240,420),(260,450),(230,480),(275,505),(250,505)])+
       rock(110,330,50,26)+glow(215,470,80)+fire(215,485,.8))
# 2: vora del cim a l'esquerra amb roques i foguera; el rierol baixa en cascades pel pendent
def v2():
    riv=[(240+30*math.sin(t*math.pi*2.4), 300+t*228) for t in [i/39 for i in range(40)]]
    return (sky(320)+sky_stars([(20,50),(70,85),(120,45),(170,90),(215,40),(260,80),(310,45),(340,110),(40,140),(150,150)])+moon(300,170,.7)+
       ridge(300,35,'#6d5a8f',4)+ridge(330,30,'#4f4a78',5)+
       f'<path d="M0 {H} V250 Q80 240 150 300 Q220 360 {W} 380 V{H}Z" fill="#4f8a4a"/>'+rock(10,262,80,40)+rock(60,280,60,28,'#8a7a68')+
       river_draw(riv,8,56)+stones_on(riv[3:-2])+oak(110,400,.85)+fl([(300,330),(325,355),(305,385),(335,410),(310,440),(340,470),(150,470),(170,495),(140,510),(320,505)])+
       glow(55,320,80)+fire(55,335,.75))
# 3: cel molt gran, estels en arc, muntanyes porpres; rierol sinuós al davant; roure a l'esquerra
def v3():
    riv=sinu(190,360,528,80,2.0,math.pi,30)
    arc=[(180+150*math.cos(math.pi*(1-i/9)),190-120*math.sin(math.pi*(i/9))) for i in range(10)]
    return (sky(360)+sky_stars(arc)+moon(180,150,.85)+ridge(330,50,'#7a5a8f',6,24)+ridge(350,40,'#55507f',7,26)+ridge(370,30,'#3b5a5a',8)+
       f'<path d="M0 {H} V380 Q180 360 {W} 385 V{H}Z" fill="#4f8a4a"/>'+
       river_draw(riv,8,60)+stones_on(riv[3:-2])+oak(60,440,.8)+fl([(120,400),(140,430),(110,460),(150,490),(120,510),(260,400),(280,430),(250,460),(300,490),(270,510)])+
       glow(320,470,80)+fire(320,486,.75))
# 4: un roure gran emmarca l'esquerra; foguera vora una roca; rierol que neix d'una font entre roques
def v4():
    riv=sinu(250,330,528,70,1.9,0,-90)
    return (sky(310)+sky_stars([(150,50),(200,90),(250,45),(300,85),(340,40),(180,140),(240,130),(320,150),(120,100),(280,190)])+moon(230,230,.6)+
       ridge(295,40,'#6d5a8f',9)+ridge(315,30,'#4f4a78',10)+ridge(340,22,'#3b5a5a',11)+
       f'<path d="M0 {H} V340 Q180 310 {W} 335 V{H}Z" fill="#4f8a4a"/>'+rock(225,338,60,30,'#8a7a68')+
       river_draw(riv,8,58)+stones_on(riv[3:-2])+oak(70,380,1.15)+fl([(150,380),(170,410),(140,440),(175,470),(150,500),(300,400),(320,430),(295,460),(330,490),(310,510)])+
       glow(320,370,70)+fire(320,384,.7))
for k,f in enumerate([v1,v2,v3,v4],1):
    random.seed(k)
    open(f'/tmp/n2/m{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD4}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF5}{f()}</svg>{TAB}</body>')
