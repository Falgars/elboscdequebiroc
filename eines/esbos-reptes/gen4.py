# Tres variacions de l'E2 (31-12-2026), amb el cel de la clariana
exec(open('gen3.py').read().split("P={'E1'")[0])
DEF=DEF.replace('</defs>','<linearGradient id="cap" x2="0" y2="1"><stop stop-color="#222c60"/><stop offset=".5" stop-color="#3a3f80"/><stop offset=".8" stop-color="#6a4a86"/><stop offset="1" stop-color="#8d5585"/></linearGradient></defs>')
def cel(lluna,seed,riu=0):
    R=random.Random(seed);x,y=lluna
    s=f'<rect width="{W}" height="380" fill="url(#cap)"/>'+''.join(f'<circle cx="{R.uniform(5,385):.0f}" cy="{R.uniform(40,320):.0f}" r="{R.uniform(.8,1.8):.1f}" fill="#fff3cf" opacity=".85"/>' for _ in range(40))
    s+=f'<circle cx="{x}" cy="{y}" r="31" fill="#fff" opacity=".13"/><circle cx="{x}" cy="{y}" r="21" fill="#fff3d0"/>'
    s+='<path d="M0 372Q100 340 210 366T390 350V564H0z" fill="#3a6b56"/><path d="M0 418Q190 388 390 418V564H0z" fill="#458560"/>'
    if riu:s+='<path d="M176 402C150 430 196 446 160 470C120 500 40 510 -5 520V564H60C120 540 210 520 214 476C216 446 176 430 190 402z" fill="#4f93d6"/><path d="M168 446q8 -4 16 0M150 488q10 -5 20 0M60 530q12 -5 24 0" stroke="#d8ecff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/>'
    return s+('' if riu else '<path d="M0 470Q190 442 390 470V564H0z" fill="#4f9562"/>'+herba(478,555,20,'#7cbf80'))
def cuques(L):return ''.join(f'<circle cx="{x}" cy="{y}" r="15" fill="url(#glow)"/><circle cx="{x}" cy="{y}" r="2.8" fill="#fff6c2"/>' for x,y in L)
def penjats(cx,m=0):
    a,b=cx-101,cx+99
    return ''.join(corda(x,50,100)+corda(x,180,214) for x in(a,b))+taula(cx,136,262,86,'Seguim|jugant','j',29,claus=0)+taula(cx,250,262,82,'Curiositats','c',28,claus=0,ix=48)
def branqueta(x,y,k=1):return f'<path d="M{x} {y}Q{x-36} {y-14} {x-58} {y-4}" stroke="#2f1a08" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M{x} {y-2}Q{x-36} {y-16} {x-58} {y-6}" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/>'
# 1: la mes neta
def V1():
    s=cel((212,338),5)+roureE(1)+f'<circle cx="139" cy="190" r="190" fill="url(#glow)" opacity=".3"/>'+penjats(139)
    s+=branqueta(388,210)+fanal(332,268,208,140,1.1)
    return s+forat(308,418,1.32,1,1)+ombra(98,492,46)+bustia(98,392,1.32,58)+sign(104,528,'Repte del dia',184,26)
# 2: girada, el sense fanal: cuques de llum i flors blanques
def V2():
    s=cel((176,340),8)+mir(roureE(1))+penjats(251)
    s+='<path d="M212 500V372Q212 350 192 350Q176 350 176 362" stroke="#2f1a08" stroke-width="0" fill="none"/>'
    s+=f'<circle cx="80" cy="410" r="130" fill="url(#glow)" opacity=".5"/>'+forat(80,418,1.32)
    s+=ombra(292,492,46)+f'<circle cx="292" cy="400" r="120" fill="url(#glow)" opacity=".45"/>'+bustia(292,392,1.32,58)
    s+=sign(286,528,'Repte del dia',184,26)
    s+=flors([(26,524),(58,540),(94,526),(130,542)])
    return s+cuques([(206,420),(170,488),(222,372),(30,330),(120,330),(366,350)])
# 3: la porta de dalt, tancada (la sala que vindra), amb esglaons
def V3():
    s=cel((214,340),11)+roureE(1)+penjats(139)
    s+='<g>'+porta(334,190,1.3)+'<path d="M304 226H364" stroke="#2f1a08" stroke-width="10" stroke-linecap="round"/><path d="M304 225H364" stroke="#a8703a" stroke-width="5" stroke-linecap="round"/></g>'
    for i,(x,y) in enumerate(((372,256),(358,288),(374,320),(370,352))):s+=f'<path d="M{x-14} {y}H{x+14}" stroke="#2f1a08" stroke-width="11" stroke-linecap="round"/><path d="M{x-14} {y-1}H{x+14}" stroke="#c08a42" stroke-width="6" stroke-linecap="round"/>'
    s+=branqueta(322,268).replace('stroke-width="13"','stroke-width="11"')if 0 else ''
    s+=fanal(306,290,250,130,.95)+'<path d="M298 250Q306 243 314 250" stroke="#2f1a08" stroke-width="5" fill="none"/>'
    return s+forat(308,424,1.26,1,1)+ombra(98,492,46)+bustia(98,392,1.32,58)+sign(104,528,'Repte del dia',184,26)
P={'1':V1,'2':V2,'3':V3};HC={k:'#222c60' for k in P}
t=open('gen2.py').read().split("'H':'#8a4a1c'}\n")[1].replace("'EFGH'[i]","list(P)[i]").replace('Reptes amb la bustia a terra','Reptes tres variacions de nit').replace('(1610,3180)','(2410,1600)').replace('20+(i%2)*800,20+(i//2)*1580','20+i*800,20').replace('(805,1590)','(1205,800)')
exec(t)
