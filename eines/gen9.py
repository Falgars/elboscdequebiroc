exec(open('gen8.py').read().split("# 1: boca al fons")[0])
def outside2b(mx0,mx1,ytop,yground,treex,moonx,flw):
    s=f'<rect x="0" y="0" width="{W}" height="{H}" fill="#1b2a4d"/>'+stars(50,W,320)
    s+=f'<g transform="translate({moonx} {ytop+40}) scale(.7)">{MOON}</g>'
    s+=f'<path d="M0 {yground} Q{(mx0+mx1)/2} {yground-20} {W} {yground}V{H}H0z" fill="#2f6f3f"/>'
    s+=f'<rect x="{treex-8}" y="{yground-70}" width="16" height="80" fill="#6b4220"/><ellipse cx="{treex}" cy="{yground-110}" rx="62" ry="52" fill="#2f6f3f"/><ellipse cx="{treex}" cy="{yground-110}" rx="62" ry="52" fill="none" stroke="#24553a" stroke-width="3"/>'
    s+=oak_acorns(treex,yground-112,54,LIT['r'])
    s+=''.join(f'<path d="M{x} {y+4} v12" stroke="#24553a" stroke-width="2"/>'+hep(x,y,9,i<2) for i,(x,y) in enumerate(flw))
    return s
def flrow(x0,x1,y,n=10,dy=14):
    return [(x0+(x1-x0)*i/(n-1), y+(i%2)*dy) for i in range(n)]
# A: boca gran a la dreta; rierol del forat fosc (esquerra) cap a la boca
pA='M150 470 C140 280 190 110 280 95 C350 100 372 200 365 470Z'
A=(cave_bg()+f'<ellipse cx="50" cy="330" rx="40" ry="28" fill="#120a04"/>'+mouthP(pA,outside2b(150,365,95,380,290,200,flrow(165,350,395)),'a')+cfl(440)+
   stream('M30 340 Q90 360 120 400 Q150 440 200 450 Q260 455 360 445 L360 470 Q260 482 190 478 Q130 470 100 420 Q70 380 20 360Z')+
   stones([(60,350),(90,368),(112,392),(135,420),(160,440),(190,455),(225,462),(260,464),(295,462),(330,458)])+
   hang([20+i*13 for i in range(10)],0,[50,35,60,40,55,30,65,45,38,52])+glow(120,470,80)+fire(115,488,.7))
# B: boca gran al mig; el rierol surt de la cova cap a fora
pB='M40 470 C30 260 90 110 180 100 C270 110 330 260 320 470Z'
B=(cave_bg()+mouthP(pB,outside2b(40,320,100,370,240,110,flrow(55,305,385)),'b')+cfl(470)+
   stream('M140 520 Q160 480 170 440 Q175 400 180 372 L200 372 Q205 410 215 450 Q225 490 250 520Z')+
   stones([(175,505),(195,490),(182,470),(204,455),(188,440),(206,425),(192,410),(203,397),(190,385),(198,375)])+
   hang([30+i*33.3 for i in range(10)],0,[30,45,25,50,35,40,28,48,32,42])+glow(60,480,90)+fire(60,498,.7))
# C: boca gran a l'esquerra; rierol d'un túnel a la dreta cap a la boca
pC='M-5 470 V250 C10 140 90 95 170 100 C230 110 225 300 215 470Z'
C=(cave_bg()+f'<ellipse cx="310" cy="320" rx="42" ry="30" fill="#120a04"/>'+mouthP(pC,outside2b(0,215,100,375,80,170,flrow(15,205,390)),'c')+cfl(445)+
   stream('M330 330 Q300 360 270 400 Q240 440 180 452 Q100 462 0 455 L0 478 Q110 486 200 476 Q270 465 300 420 Q330 375 352 345Z')+
   stones([(305,345),(285,370),(265,398),(245,425),(220,445),(190,458),(155,464),(120,467),(85,468),(50,467)])+
   hang([200+i*16 for i in range(10)],0,[45,30,55,38,60,34,50,42,58,36])+glow(300,470,80)+fire(305,488,.7))
# D: arc ample però amb parets de cova als costats; foguera a dins, a la dreta
pD='M25 470 C20 230 80 150 180 145 C280 150 340 230 335 470Z'
D=(cave_bg()+mouthP(pD,outside2b(25,335,145,385,110,265,flrow(140,320,398)),'d')+cfl(462)+
   stream('M60 520 Q90 470 150 445 Q200 425 230 405 L250 412 Q220 440 175 465 Q130 490 120 520Z')+
   stones([(90,500),(110,480),(132,462),(155,452),(178,442),(198,430),(218,418),(236,409),(100,510),(165,458)])+
   hang([30+i*33.3 for i in range(10)],0,[60,80,50,90,65,75,55,85,60,70])+glow(300,480,90)+fire(300,498,.75))
for k,body in zip('abcd',[A,B,C,D]):
    open(f'/tmp/n2/t{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD3}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF4}{body}</svg>{TAB}</body>')
