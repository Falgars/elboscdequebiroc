exec(open('gen14.py').read().split("PAL={")[0])
HEAD5=HEAD.replace('Nivell 2','Nivell 5')
SKY='<defs><linearGradient id="s5" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0f1d3a"/><stop offset=".55" stop-color="#1f3d6b"/><stop offset=".85" stop-color="#4a7fb0"/><stop offset="1" stop-color="#a9cde6"/></linearGradient></defs>'
def sky5(hz): return SKY+f'<rect width="{W}" height="{hz+40}" fill="url(#s5)"/>'+''.join(f'<circle cx="{random.randint(0,W)}" cy="{random.randint(0,hz-30)}" r="1" fill="#fff" opacity=".6"/>' for _ in range(20))
def cabin(x,y,s=1,side=0,flip=False):
    # x,y = base al mig de la façana; side>0 = es veu el costat (3/4)
    f=-1 if flip else 1
    g=f'<g transform="translate({x} {y}) scale({s*f} {s})">'
    if side:
        g+=f'<path d="M50 0 L{50+side} -18 L{50+side} -78 L50 -60Z" fill="#7a4c24" stroke="#4a2c12" stroke-width="2"/>'
        g+=''.join(f'<path d="M50 {-8-k*10} L{50+side} {-26-k*10}" stroke="#5e3a17" stroke-width="2"/>' for k in range(5))
        g+=f'<path d="M-6 -58 L44 -104 L{44+side} -122 L{56+side} -78 Z" fill="#5e3a17" stroke="#3a2210" stroke-width="2"/>'
        g+=f'<rect x="{side*0.5+52}" y="-150" width="12" height="34" fill="#6b5a4a"/>'
    g+='<path d="M-50 0 V-60 L0 -104 L50 -60 V0Z" fill="#8a5a2b" stroke="#4a2c12" stroke-width="2"/>'
    g+=''.join(f'<path d="M-50 {-8-k*10} H50" stroke="#6b4220" stroke-width="2"/>' for k in range(6))
    g+=''.join(f'<circle cx="{sx}" cy="{-4-k*10}" r="3.5" fill="#c98a4a" stroke="#6b4220" stroke-width="1"/>' for k in range(6) for sx in (-50,50))
    g+='<path d="M-60 -56 L0 -112 L60 -56" stroke="#3a2210" stroke-width="10" fill="none" stroke-linejoin="round"/>'
    g+='<rect x="-14" y="-40" width="28" height="40" rx="3" fill="#4a2c12"/><circle cx="8" cy="-20" r="2" fill="#e0a100"/>'
    g+='<rect x="-42" y="-44" width="20" height="18" fill="#ffd27a" stroke="#4a2c12" stroke-width="3"/><path d="M-32 -44 v18 M-42 -35 h20" stroke="#4a2c12" stroke-width="2"/>'
    g+='<circle cx="-32" cy="-35" r="24" fill="url(#lamp)"/>'
    if not side: g+='<rect x="26" y="-118" width="12" height="34" fill="#6b5a4a"/>'
    g+='</g>'
    smx=x+(f*(side*0.5+58)*s if side else f*32*s); smy=y-(150 if side else 118)*s
    g+=''.join(f'<circle cx="{smx+k*6}" cy="{smy-k*14}" r="{6+k*2}" fill="#c9d3e0" opacity="{.45-k*.08}"/>' for k in range(4))
    return g
def slate(pts): return ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*.45:.1f}" fill="#2b2f33" stroke="#151719" stroke-width="1.2"/><ellipse cx="{x-rx*.3:.1f}" cy="{y-rx*.12:.1f}" rx="{rx*.35:.1f}" ry="{rx*.1:.1f}" fill="#5a6168" opacity=".6"/>' for x,y,rx in pts)
def pine(x,y,s=1,c='#24553a'): return f'<g transform="translate({x} {y}) scale({s})"><rect x="-4" y="-12" width="8" height="14" fill="#5e3a17"/><path d="M0 -70 L22 -32 H12 L28 -10 H-28 L-12 -32 H-22Z" fill="{c}"/></g>'
def roundt(x,y,s=1,c='#2f6f3f'): return f'<g transform="translate({x} {y}) scale({s})"><rect x="-5" y="-20" width="10" height="24" fill="#5e3a17"/><ellipse cx="0" cy="-38" rx="26" ry="24" fill="{c}"/></g>'
def path_line(p0,p1,n=6,r0=6,r1=13):
    return [(p0[0]+(p1[0]-p0[0])*i/(n-1)+((-1)**i)*4, p0[1]+(p1[1]-p0[1])*i/(n-1), r0+(r1-r0)*i/(n-1)) for i in range(n)]
ground=lambda y,c='#3f7a44': f'<path d="M0 {H} V{y} Q180 {y-18} {W} {y} V{H}Z" fill="{c}"/>'
STS=[(25,40),(75,70),(130,35),(185,60),(240,30),(295,58),(340,35),(55,110),(160,105),(275,100)]
def base5(hz=230): return sky5(hz)+sky_stars(STS)+ridge(hz+15,30,'#4f6f8a',31,26)+ridge(hz+30,25,'#3f6a6a',32,30)
V=[]
# 1 de cara: cabana al mig, rierol a l'esquerra, camí cap a nosaltres
def v1():
    riv=sinu(60,280,525,30,1.4,0,-20)
    return (base5()+moon(300,140,.7)+ground(275)+pine(30,300,.9)+pine(330,300,1)+roundt(300,320,1)+river_draw(riv,8,48)+stones_on(riv[2:-1])+
      cabin(190,360,1)+slate(path_line((190,372),(205,515),6))+oak(310,470,.65)+fl([(110,380),(130,410),(105,440),(135,470),(115,500),(250,390),(270,420),(245,450),(280,500),(255,505)])+glow(140,330,60)+fire(140,345,.55))
# 2 tres quarts des de l'esquerra; rierol al davant que travessa
def v2():
    riv=[(t*W, 470+20*math.sin(t*math.pi*2)) for t in [i/39 for i in range(40)]]
    return (base5(220)+moon(70,130,.7)+ground(265)+pine(320,290,1)+pine(350,300,.8)+roundt(40,300,1.1)+
      cabin(170,380,1,side=40)+slate(path_line((160,390),(150,452),4,7,11))+river_draw(riv,26,30)+stones_on(riv[2:-1])+
      oak(60,420,.62)+fl([(250,400),(275,420),(300,405),(320,430),(240,430),(20,505),(60,512),(100,505),(300,512),(340,505)])+glow(270,370,55)+fire(272,384,.55))
# 3 tres quarts des de la dreta (mirall)
def v3():
    riv=sinu(300,300,525,40,1.2,0,40)
    return (base5()+moon(280,130,.7)+ground(275)+pine(20,300,1)+roundt(70,300,.9)+
      cabin(170,370,1,side=40,flip=True)+slate(path_line((180,382),(160,515),6))+river_draw(riv,8,52)+stones_on(riv[2:-1])+
      oak(60,470,.62)+fl([(105,400),(125,425),(100,450),(130,480),(110,508),(230,400),(250,430),(228,460),(255,490),(235,512)])+glow(250,360,55)+fire(255,372,.55))
# 4 lluny: cabana petita a mig prat, rierol fa corbes cap a nosaltres, bosc al fons
def v4():
    riv=sinu(240,300,525,70,1.8,0,-80)
    return (base5(240)+moon(90,150,.7)+ground(285)+''.join(pine(x,300+(i%2)*6,.7) for i,x in enumerate(range(10,360,32)))+
      cabin(120,330,.6)+slate(path_line((120,338),(150,515),7,4,12))+river_draw(riv,6,56)+stones_on(riv[2:-1])+
      oak(300,420,.6)+fl([(40,380),(60,410),(35,440),(70,470),(45,505),(200,360),(215,385),(100,470),(95,500),(300,500)])+glow(60,345,45)+fire(62,355,.45))
# 5 a prop del porxo: cabana gran a la dreta, foguera davant, rierol a l'esquerra
def v5():
    riv=sinu(40,290,525,25,1.3,0,30)
    return (base5(210)+moon(150,120,.7)+ground(300)+pine(180,300,.8)+
      cabin(270,420,1.45)+slate(path_line((250,430),(220,515),3,10,14))+river_draw(riv,10,50)+stones_on(riv[2:-1])+
      oak(150,420,.55)+fl([(110,440),(135,465),(105,490),(140,512),(120,330),(150,355),(190,470),(175,505),(30,330),(60,350)])+glow(170,500,55)+fire(175,512,.55))
# 6 des del rierol: el rierol ample al davant, la cabana a l'altra riba
def v6():
    riv=[(t*W, 440+30*math.sin(t*math.pi*1.5)) for t in [i/39 for i in range(40)]]
    return (base5(230)+moon(300,130,.7)+ground(280)+pine(40,300,1)+roundt(90,305,.9)+pine(330,305,.9)+
      cabin(200,370,.95)+slate(path_line((205,380),(210,412),3,6,8))+f'<path d="M0 {H} V480 Q180 470 {W} 485 V{H}Z" fill="#3f7a44"/>'+river_draw(riv,50,54)+stones_on(riv[2:-1])+
      oak(300,420,.55)+fl([(30,495),(70,505),(110,495),(150,508),(190,498),(110,370),(130,395),(260,380),(280,400),(240,505)])+glow(80,370,55)+fire(82,384,.55))
# 7 des de dalt del pendent: veiem la cabana avall, sostre gran, rierol que passa pel costat
def v7():
    riv=sinu(290,280,525,40,1.5,0,-30)
    return (base5(200)+moon(70,120,.7)+ground(240,'#4a8a4f')+pine(20,270,.8)+pine(340,270,.8)+
      cabin(170,300,.85)+slate(path_line((165,308),(130,515),7,5,13))+river_draw(riv,8,46)+stones_on(riv[2:-1])+
      oak(60,420,.65)+fl([(200,360),(220,390),(195,420),(230,450),(205,480),(100,320),(120,345),(240,330),(20,505),(200,512)])+glow(90,360,55)+fire(92,374,.55))
# 8 per darrere el roure: el roure emmarca a l'esquerra, la cabana al fons a la dreta, camí travessa un pontet
def v8():
    riv=[(W*t, 420+25*math.sin(t*math.pi)) for t in [i/39 for i in range(40)]]
    return (base5(230)+moon(200,130,.7)+ground(275)+pine(330,300,.9)+roundt(160,300,.8)+
      cabin(260,370,.9)+river_draw(riv,30,34)+stones_on(riv[2:-1])+
      f'<path d="M190 424 h60" stroke="#8a5a2b" stroke-width="16"/><path d="M190 416 h60 M190 432 h60" stroke="#5e3a17" stroke-width="2"/>'+
      slate(path_line((250,380),(215,412),3,6,8)+path_line((215,446),(170,515),4,9,13))+
      oak(70,470,1.0)+fl([(150,470),(130,500),(170,500),(280,470),(300,500),(320,470),(250,505),(140,340),(170,350),(300,350)])+glow(320,470,55)+fire(330,484,.55))
for k,f in enumerate([v1,v2,v3,v4,v5,v6,v7,v8],1):
    random.seed(k+30)
    open(f'/tmp/n2/c5{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD5}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF5}{f()}</svg>{TAB}</body>')
