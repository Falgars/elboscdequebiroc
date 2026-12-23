exec(open('gen12.py').read().split("ST1=")[0])
def mist(y,op=.35): return f'<rect x="0" y="{y-8}" width="{W}" height="16" rx="8" fill="#f3d7e6" opacity="{op}"/>'
def valley(hz):
    s=ridge(hz+10,25,'#7a6a9a',21,22)+mist(hz+22,.4)+ridge(hz+45,35,'#5f5a8a',22,26)+mist(hz+60,.35)
    s+=ridge(hz+90,45,'#4a5f7a',23,30)+f'<path d="M150 {hz+60} Q170 {hz+90} 150 {hz+120} Q130 {hz+150} 175 {hz+175}" stroke="#9fc8ea" stroke-width="3" fill="none" opacity=".8"/>'+mist(hz+105,.3)
    s+=ridge(hz+140,50,'#3d6a5a',24,34)
    return s
def ledge(path,col='#5f8a4a'): return f'<path d="{path}" fill="{col}"/><path d="{path}" fill="none" stroke="#4f4237" stroke-width="3"/>'
def edge_rocks(pts): return ''.join(rock(x,y,w,h,'#8a7a68') for x,y,w,h in pts)
STA=[(25,40),(75,70),(130,35),(185,65),(240,30),(295,60),(340,35),(55,120),(160,115),(270,110)]
# 1: el cim ocupa la part de baix; rierol neix a dalt del cim i cau per la vora dreta en cascada
def a():
    hz=200; riv=sinu(120,390,520,35,1.4,0,170)
    return (sky(hz)+sky_stars(STA)+moon(300,150,.7)+valley(hz)+
      ledge(f'M0 {H} V400 Q60 365 150 372 Q250 378 {W} 395 V{H}Z')+edge_rocks([(10,402,50,22),(300,398,55,24)])+
      f'<circle cx="118" cy="392" r="10" fill="#3f7fbf" stroke="#7fb8e6" stroke-width="2"/>'+river_draw(riv,8,40)+stones_on(riv[2:-1])+
      oak(60,470,.75)+fl([(150,410),(175,440),(145,470),(180,495),(205,412),(230,440),(205,470),(240,500),(120,505),(260,470)])+glow(320,470,70)+fire(320,485,.7))
# 2: cim en punta al mig (un replà petit); tot al voltant cau; roure a l'esquerra, foguera a la dreta
def b():
    hz=190; riv=sinu(180,385,525,30,1.6,math.pi,0)
    return (sky(hz)+sky_stars(STA)+moon(80,140,.7)+valley(hz)+
      ledge(f'M-10 {H} L20 430 Q100 380 180 375 Q260 380 340 430 L370 {H}Z')+edge_rocks([(25,438,40,20),(300,440,45,22)])+
      river_draw(riv,8,44)+stones_on(riv[2:-1])+oak(80,470,.7)+fl([(130,420),(110,450),(140,480),(120,505),(150,510),(230,420),(250,450),(225,480),(255,505),(210,510)])+
      glow(300,480,70)+fire(298,495,.7))
# 3: estem a la vora; a l'esquerra, un penya-segat; rierol corre pel replà cap al buit
def c():
    hz=210; riv=[(330-200*t, 400+60*math.sin(t*math.pi*1.2)+60*t) for t in [i/39 for i in range(40)]]
    return (sky(hz)+sky_stars(STA)+moon(260,160,.7)+valley(hz)+
      ledge(f'M60 {H} L60 400 Q150 370 {W} 380 V{H}Z')+f'<path d="M60 400 L40 {H} H60Z" fill="#6b5a4a"/>'+edge_rocks([(70,404,40,18)])+
      river_draw(riv,40,10)+stones_on(riv[2:-2])+oak(300,460,.7)+fl([(160,400),(190,420),(230,410),(270,415),(150,505),(190,500),(230,505),(270,500),(120,470),(110,500)])+
      glow(100,430,60)+fire(100,440,.6))
# 4: el cim al centre baix amb el roure gran darrere, rierol a cada costat no: un sol rierol en ziga-zaga cap a nosaltres
def d():
    hz=195; riv=sinu(200,380,525,55,2.4,0,-40)
    return (sky(hz)+sky_stars(STA)+moon(310,150,.7)+valley(hz)+
      ledge(f'M0 {H} V390 Q90 360 180 362 Q270 365 {W} 392 V{H}Z')+
      oak(250,400,.75)+river_draw(riv,8,52)+stones_on(riv[2:-1])+fl([(40,410),(70,430),(30,460),(80,480),(50,505),(110,410),(90,500),(310,450),(330,480),(300,505)])+
      glow(60,455,60)+fire(70,460,.6))
for k,f in enumerate([a,b,c,d],1):
    random.seed(k+10)
    open(f'/tmp/n2/o{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD4}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF5}{f()}</svg>{TAB}</body>')
