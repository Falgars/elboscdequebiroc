# REPTES AL RACO: 2 versions (31-12-2026)
exec(open('gen6.py').read().split("P={'1':lambda")[0])
H=611
def planta(x,y,k=1):
    f=''.join(f'<path d="M0 0C{-9} -16 -7 -36 0 -52C7 -36 9 -16 0 0z" fill="{c}" transform="rotate({a}) scale(1 {s})"/>' for a,c,s in((-72,'#2f6b50',.8),(72,'#2f6b50',.8),(-42,'#3f7d4d',.95),(42,'#3f7d4d',.95),(-16,'#5a9c62',1),(16,'#5a9c62',1)))
    return f'<g transform="translate({x} {y}) scale({k})"><g transform="translate(0 -28)">{f}</g><path d="M-20 -30H20L15 0H-15z" fill="#c9693a"/><rect x="-23" y="-34" width="46" height="9" rx="2" fill="#dc8550"/></g>'
def llibres(x,y,L):
    o=''
    for w,h,c in L:o+=f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" rx="2.5" fill="{c}"/><path d="M{x} {y-h+9}h{w}M{x} {y-15}h{w}" stroke="#f7efe0" stroke-width="2.5" opacity=".75"/>';x+=w+1
    return o
def post(y):return f'<path d="M36 {y+8}v18h8v-18M346 {y+8}v18h8v-18" fill="#a87440"/><rect x="18" y="{y}" width="354" height="15" rx="2" fill="#d3a069"/><rect x="18" y="{y+10}" width="354" height="5" rx="2" fill="#b5804a"/>'
def sobre(x,y,k):return f'<g transform="translate({x} {y}) scale({k}) rotate(-4)"><rect x="-44" y="-31" width="88" height="62" rx="6" fill="#fffaf0" stroke="#8a5a2b" stroke-width="3.5"/><path d="M-42 28L-10 0M42 28L10 0" stroke="#d9b98a" stroke-width="3"/><path d="M-42 -28L0 8L42 -28" fill="none" stroke="#8a5a2b" stroke-width="3.5" stroke-linejoin="round"/><circle cx="0" cy="8" r="10" fill="#e88232" stroke="#a34c12" stroke-width="2.5"/></g>'
tick=lambda x,y:f'<circle cx="{x}" cy="{y}" r="15" fill="#2f9a47" stroke="#fff" stroke-width="3"/><path d="M{x-6} {y}l5 5l8 -9" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
def rot(x,y,w,t,z=29):
    L=t.split('|');h=84
    return f'<rect x="{x}" y="{y+5}" width="{w}" height="{h}" rx="16" fill="#b5804a"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="#fffdf7" stroke="#d3a069" stroke-width="3"/>'+''.join(T(x+w/2,y+h/2+z*.35+(i-(len(L)-1)/2)*z*1.1,l,z,'#3a2410') for i,l in enumerate(L))
def R1():  # els prestatges: cada cosa al seu lloc
    s=f'<rect width="390" height="{H}" fill="#f7efe0"/>'
    ys=(250,410,570)
    s+=post(92)+llibres(38,92,[(17,66,'#3f7d4d'),(22,56,'#8a5a34'),(15,72,'#2f6b50'),(20,60,'#dc8128'),(24,68,'#c8602f'),(16,54,'#e3b13c'),(22,62,'#8a5a34'),(17,70,'#5b86a6')])+planta(318,92,.98)
    for y in ys:s+=post(y)
    s+=em(88,ys[0]-46,96)+rot(156,ys[0]-88,204,'Seguim|jugant')
    s+=lupa(82,ys[1]-64,1.3)+rot(156,ys[1]-88,204,'Curiositats')
    s+=sobre(86,ys[2]-38,1.12)+rot(156,ys[2]-88,204,'Repte|del dia')
    return s
def R2():  # tres targetes sobries, amb els colors de l'app
    s=f'<rect width="390" height="{H}" fill="#f7efe0"/>'
    for i,(c,d,f,t,ic_) in enumerate((('#f3a447','#c87a1e','#3d1a00','Seguim|jugant',lambda y:em(88,y+88,96)),('#4f9560','#35704a','#fff','Curiositats',lambda y:lupa(80,y+74,1.25)),('#e9bf52','#b98d1f','#3d2600','Repte|del dia',lambda y:sobre(88,y+84,1.15)))):
        y=18+i*194;L=t.split('|')
        s+=f'<rect x="18" y="{y+7}" width="354" height="168" rx="24" fill="{d}"/><rect x="18" y="{y}" width="354" height="168" rx="24" fill="{c}"/><rect x="30" y="{y+12}" width="122" height="144" rx="18" fill="#fff" opacity=".42"/>{ic_(y)}'+''.join(T(172,y+96+(j-(len(L)-1)/2)*38,l,34,f,'start') for j,l in enumerate(L))
    return s
def R3():  # tauleta al costat de la butaca
    s=f'<rect width="390" height="{H}" fill="#f7efe0"/><rect y="520" width="390" height="100" fill="#c0925c"/><rect y="516" width="390" height="7" fill="#a87440"/><ellipse cx="195" cy="566" rx="180" ry="26" fill="#e7cf9d"/>'
    s+=post(120)+llibres(40,120,[(17,70,'#3f7d4d'),(22,60,'#8a5a34'),(15,76,'#2f6b50'),(20,64,'#dc8128'),(24,72,'#c8602f'),(16,58,'#e3b13c')])+planta(312,120,1.15)
    return s
P={'1':R1,'2':R2};HC={k:'#2f4a5c' for k in P}
t=open('gen4.py').read().split("for k in P}\n")[1].replace('Reptes tres variacions de nit','Reptes al raco').replace('(2410,1600)','(1610,1600)').replace('(1205,800)','(805,800)').replace("']='A'}\")","']='B'}\")").replace('.wait_for_timeout(700)','.wait_for_timeout(1200)')
exec(t.replace('exec(t)','exec(t.replace("=\'A\'}","=\'B\'}"))'))
