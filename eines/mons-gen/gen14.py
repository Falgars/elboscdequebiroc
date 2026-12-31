exec(open('gen13.py').read().split("STA=[")[0])
STA=[(25,40),(75,70),(130,35),(185,65),(240,30),(295,60),(340,35),(55,120),(160,115),(270,110)]
PAL={
 'a':dict(sky=['#0f1d3a','#1f3d6b','#4a7fb0','#a9cde6'],r=['#6f8fa8','#56788f','#3f6a6a','#335c45'],mist='#dfeef7'),   # capvespre blau
 'b':dict(sky=['#14203f','#2c4a73','#8fa98a','#e9d9a0'],r=['#8a9a7a','#6f8a66','#4f7454','#3b6040'],mist='#f3ecd0'),   # daurat suau
 'c':dict(sky=['#0b1430','#16285a','#245a7a','#5fa3a8'],r=['#3d6a7a','#2f5a64','#2f5a4a','#244a38'],mist='#cfe8e6'),   # blau verdós
 'd':dict(sky=['#18213a','#33476a','#a38a5a','#e6c27a'],r=['#8a7a5a','#6f6a4a','#56653f','#3f5a34'],mist='#efe2c4'),   # ocre de bosc
}
def robin(x,y,s=1):
    return (f'<g transform="translate({x} {y}) scale({s})">'
      '<path d="M14 2 l10 10 l-4 1z" fill="#5a3a1f"/>'                      # cua
      '<ellipse cx="0" cy="0" rx="16" ry="13" fill="#7a5a3a"/>'               # cos
      '<ellipse cx="-6" cy="3" rx="10" ry="9" fill="#e8642a"/>'               # pit vermell-taronja
      '<circle cx="-9" cy="-10" r="9" fill="#7a5a3a"/><circle cx="-12" cy="-9" r="6.5" fill="#e8642a"/>'
      '<circle cx="-13" cy="-12" r="1.8" fill="#1a1a1a"/><path d="M-21 -10 l-6 2 l6 1.5z" fill="#3a2a1a"/>'
      '<path d="M-2 12 v6 M4 12 v6" stroke="#3a2a1a" stroke-width="1.6"/></g>')
def branch():
    # dues branques tortuoses que surten del vèrtex de baix a la dreta: una puja, l'altra va cap a l'esquerra (molt a prop nostre)
    up='M372 540 C352 500 362 470 346 440 C330 410 350 380 336 350 C326 330 336 312 330 296'
    lf='M372 540 C340 530 312 518 290 522 C270 526 258 514 244 512'
    tw=('<path d="M346 440 q-22 -8 -30 -26" /><path d="M336 350 q14 -12 30 -10" /><path d="M290 522 q-6 -18 -22 -24" />')
    leaves=''.join(f'<path d="M{x} {y} q{dx} -14 {dx*1.8} -6 q-{dx*.8} 12 -{dx*1.8} 6z" fill="{c}"/>' for x,y,dx,c in
        [(316,414,-10,'#2f6f3f'),(366,340,10,'#2a6438'),(268,500,-10,'#2f6f3f'),(330,296,8,'#2f6f3f'),(244,512,-8,'#2f6f3f')])
    # 31-12-2026 (v590): la branca és d'un CIRERER D'ARBOÇ, fet amb eines/esbos-niu/cim.py. ABANS:
    # return (f'<path d="{up}" stroke="#4a2c12" stroke-width="30" fill="none" stroke-linecap="round"/>'
    # f'<path d="{lf}" stroke="#4a2c12" stroke-width="26" fill="none" stroke-linecap="round"/>'
    # f'<path d="{up}" stroke="#6b4220" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>'
    # f'<path d="{lf}" stroke="#6b4220" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>'
    # f'<g stroke="#4a2c12" stroke-width="6" fill="none" stroke-linecap="round">{tw}</g>'+leaves+robin(318,494,1.45))
    return open('../esbos-niu/branca-cim.svg').read()+robin(318,494,1.45)
def make(k):
    P=PAL[k]
    g=f'<linearGradient id="sk{k}" x1="0" x2="0" y1="0" y2="1">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in zip((0,.45,.8,1),P['sky']))+'</linearGradient>'
    hz=180
    s=f'<defs>{g}</defs><rect width="{W}" height="{hz+60}" fill="url(#sk{k})"/>'+''.join(f'<circle cx="{random.randint(0,W)}" cy="{random.randint(0,80)}" r="1" fill="#fff" opacity=".6"/>' for _ in range(18))
    s+=sky_stars(STA)+moon(80,135,.7)
    m=lambda y: f'<rect x="0" y="{y-8}" width="{W}" height="12" rx="6" fill="{P["mist"]}" opacity=".18"/>'
    s+=ridge(hz+10,25,P['r'][0],21,22)+m(hz+22)+ridge(hz+45,35,P['r'][1],22,26)+m(hz+60)+ridge(hz+90,45,P['r'][2],23,30)+m(hz+105)+ridge(hz+140,50,P['r'][3],24,34)
    riv=sinu(180,360,525,34,1.6,math.pi,0)
    s+=ledge(f'M-10 {H} L10 420 Q100 360 180 352 Q260 360 350 420 L370 {H}Z')+edge_rocks([(18,428,40,20),(300,430,45,22)])
    s+=river_draw(riv,8,46)+stones_on(riv[2:-1])+oak(78,462,.72)+fl([(222,404),(246,424),(226,446),(252,464),(270,440),(128,470),(146,490),(110,488),(118,452),(56,492)])+glow(292,420,60)+fire(292,434,.6)+branch()
    return s
for k in 'abcd':
    random.seed(5)
    open(f'/tmp/n2/q4{k}.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD4}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF5}{make(k)}</svg>{TAB}</body>')
