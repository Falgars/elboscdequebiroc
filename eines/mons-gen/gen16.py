exec(open('gen15.py').read().split("V=[]")[0])
# cabana gran (~1/5 del dibuix): escala 1.8 aprox.
def g1():  # de cara, rierol a l'esquerra, foguera a la dreta separada
    riv=sinu(40,300,525,25,1.4,0,-10)
    return (base5(210)+moon(300,110,.7)+ground(260)+pine(340,290,1)+river_draw(riv,8,46)+stones_on(riv[2:-1])+
      cabin(195,400,1.8)+slate(path_line((195,410),(205,520),4,10,15))+oak(320,470,.6)+
      fl([(90,420),(160,432),(85,480),(120,508),(100,380),(270,500),(250,470),(290,440),(240,505),(70,508)])+glow(140,458,50)+fire(142,472,.5))   # 23-12-2026: foguera lluny de la paret de fusta i del roure (ella)
def g2():  # tres quarts des de l'esquerra, rierol al davant
    riv=[(t*W, 470+18*math.sin(t*math.pi*2)) for t in [i/39 for i in range(40)]]
    return (base5(200)+moon(60,110,.7)+ground(250)+pine(345,290,.9)+
      cabin(165,420,1.7,side=36)+slate(path_line((160,428),(150,455),2,10,12))+river_draw(riv,26,30)+stones_on(riv[2:-1])+
      oak(55,420,.55)+fl([(300,400),(325,420),(305,440),(335,445),(20,505),(60,512),(100,505),(150,512),(300,512),(340,505)])+glow(310,370,50)+fire(312,384,.5))
def g3():  # des de l'altra riba, rierol ample al davant
    riv=[(t*W, 455+25*math.sin(t*math.pi*1.5)) for t in [i/39 for i in range(40)]]
    return (base5(200)+moon(305,110,.7)+ground(250)+pine(30,280,.9)+
      cabin(200,405,1.75)+f'<path d="M0 {H} V492 Q180 482 {W} 497 V{H}Z" fill="#3f7a44"/>'+river_draw(riv,48,52)+stones_on(riv[2:-1])+
      oak(330,400,.5)+fl([(20,505),(60,512),(100,505),(140,512),(180,505),(220,512),(260,505),(300,512),(340,505),(40,395)])+glow(60,360,50)+fire(62,374,.5))
def g4():  # darrere el roure amb pontet (arreglat): roure a l'esquerra, cabana gran a la dreta, el riu passa per baix
    riv=[(W*t, 455+15*math.sin(t*math.pi)) for t in [i/39 for i in range(40)]]
    return (base5(200)+moon(170,110,.7)+ground(250)+
      cabin(250,410,1.6)+river_draw(riv,28,32)+stones_on([p for p in riv if not 180<p[0]<250][2:-1])+
      '<path d="M186 462 h60" stroke="#8a5a2b" stroke-width="18"/><path d="M186 453 h60 M186 471 h60" stroke="#5e3a17" stroke-width="2"/>'+
      slate(path_line((245,420),(225,446),2,8,10)+path_line((215,482),(190,520),2,11,13))+
      oak(60,420,.85)+fl([(130,420),(150,440),(120,505),(160,500),(280,505),(320,500),(300,512),(340,480),(140,380),(110,520)])+glow(330,470,45)+fire(335,500,.5))
for k,f in enumerate([g1,g2,g3,g4],1):
    random.seed(k+40)
    open(f'/tmp/n2/gc{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD5}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF5}{f()}</svg>{TAB}</body>')
