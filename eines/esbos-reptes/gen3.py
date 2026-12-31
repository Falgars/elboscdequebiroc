# Variacions: E1 E2 (retols que pengen) i G1 G2 (pal indicador, retols separats)
G2=open('gen2.py').read();exec(G2.split("P={'E'")[0])
mir=lambda q:f'<g transform="translate({W} 0) scale(-1 1)">{q}</g>'
def nitfons(moon,seed=9,k=1):
    R=random.Random(seed)
    return f'<rect width="{W}" height="{H}" fill="url(#nit)"/>'+''.join(f'<circle cx="{R.uniform(5,385):.0f}" cy="{R.uniform(5,330):.0f}" r="{R.uniform(.8,1.8):.1f}" fill="#fff3cf" opacity=".85"/>' for _ in range(44))+f'<circle cx="{moon[0]}" cy="{moon[1]}" r="{34*k}" fill="#fff" opacity=".12"/><circle cx="{moon[0]}" cy="{moon[1]}" r="{23*k}" fill="#fff3d0"/><path d="M0 370Q150 320 250 356T390 340V564H0z" fill="#2c5a45"/><path d="M0 455Q190 425 390 455V564H0z" fill="#38704f"/>'+herba(470,555,22,'#4f9068')
def fanal(x,y,top,g=130,k=1):return f'<path d="M{x} {top}V{y-30*k}" stroke="#c9a66b" stroke-width="3"/><circle cx="{x}" cy="{y}" r="{g}" fill="url(#glow)" opacity=".8"/><g transform="translate({x-196*k} {y-112*k}) scale({k})"><path d="M174 92L184 82H208L218 92z" fill="#5a3416" stroke="#2f1a08" stroke-width="2.5"/><rect x="178" y="92" width="36" height="42" rx="4" fill="#ffe9a8" stroke="#5a3416" stroke-width="5"/><path d="M196 124c-9-6-4-13 0-22 4 9 9 16 0 22z" fill="#f29a2e"/></g>'
def roureE(n=0):
    s=f'<path d="M276 20C282 220 262 380 196 482Q236 468 262 486Q300 468 330 486Q362 470 410 486V20z" fill="url(#tr)" stroke="#4d2c12" stroke-width="3"/>'+escorca(294,384,90,330,16)
    s+='<path d="M300 78Q160 34 -8 52" stroke="#4d2c12" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M300 75Q160 31 -8 49" stroke="#7f5128" stroke-width="19" fill="none" stroke-linecap="round"/>'
    return s+copa(320,-10,.9,n)+copa(60,-34,.7,n)
def E1():  # de dia, girat: roure a l'esquerra, cami de pedres fins a la bustia
    s=mir(f'<rect width="{W}" height="{H}" fill="url(#dia)"/><circle cx="60" cy="150" r="0"/><path d="M0 330Q100 285 210 318T390 300V564H0z" fill="#a9cf8c"/><path d="M0 400Q190 365 390 400V564H0z" fill="#7db560"/><path d="M0 468Q190 440 390 468V564H0z" fill="#68a34f"/>'+herba(470,555,16,'#4f8a3c')+roureE())
    s+=''.join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{a*.42}" fill="#c9bfa4" stroke="#94896c" stroke-width="2"/>' for x,y,a in((104,502,17),(146,512,15),(186,504,16),(224,512,13)))
    s+=''.join(corda(x,50,100) for x in(152,352))+''.join(corda(x,180,214) for x in(152,352))
    s+=taula(251,136,262,86,'Seguim|jugant','j',29,claus=0)+taula(251,250,262,82,'Curiositats','c',28,claus=0,ix=48)
    s+=forat(80,418,1.32)+ombra(286,492,46)+bustia(286,392,1.32,58)+sign(284,528,'Repte del dia',184,26)
    return s+flors([(24,528),(48,545),(80,532)])
def E2():  # de nit, amb fanal
    s=nitfons((30,310),5,.0001)+roureE(1)
    s=s.replace('<path d="M0 370Q150','<circle cx="36" cy="318" r="0"/><path d="M0 370Q150')
    s+=''.join(corda(x,50,100) for x in(38,238))+''.join(corda(x,180,214) for x in(38,238))
    s+='<circle cx="139" cy="190" r="190" fill="url(#glow)" opacity=".42"/>'
    s+=taula(139,136,262,86,'Seguim|jugant','j',29,claus=0)+taula(139,250,262,82,'Curiositats','c',28,claus=0,ix=48)
    s+='<path d="M388 210Q352 196 330 206" stroke="#2f1a08" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M388 208Q352 194 330 204" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/>'+fanal(332,268,208,140,1.1)
    s+=forat(308,418,1.32,1,1)+ombra(98,492,46)+bustia(98,392,1.32,58)+sign(104,528,'Repte del dia',184,26)
    return s
def roureG():return '<path d="M-20 -5H98C92 200 104 370 176 486Q134 470 104 488Q68 470 34 488Q10 474 -20 488z" fill="url(#tr)" stroke="#2f1a08" stroke-width="3"/>'+escorca(2,82,20,200,12)+copa(0,-40,.8,1)
def G1():  # pal a la dreta, retols rectes i ben separats; fanal damunt del forat
    s=nitfons((356,26),9,.85)+roureG()
    s+='<rect x="316" y="44" width="16" height="430" rx="5" fill="#7a4b23" stroke="#2f1a08" stroke-width="3"/>'
    s+='<path d="M4 236Q34 224 66 232" stroke="#2f1a08" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M4 234Q34 222 66 230" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/>'+fanal(66,292,234,150,1.1)
    s+=taula(246,110,272,88,'Seguim|jugant','j',29,-1,claus=0,ix=54)+taula(246,248,272,84,'Curiositats','c',28,.8,claus=0,ix=50)
    s+=forat(72,420,1.28)+ombra(226,492,46)+bustia(226,396,1.24,60)+sign(226,528,'Repte del dia',184,26)
    return s
def G2():  # girada: les fletxes assenyalen el roure
    s=nitfons((52,30),12,.85)+mir(roureG())
    s+='<rect x="52" y="66" width="16" height="410" rx="5" fill="#7a4b23" stroke="#2f1a08" stroke-width="3"/>'
    s+=taula(146,122,272,88,'Seguim|jugant','j',29,-1,1,0,ix=54)+taula(146,256,272,84,'Curiositats','c',28,.8,1,0,ix=50)
    s+='<path d="M388 246Q358 234 326 242" stroke="#2f1a08" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M388 244Q358 232 326 240" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/>'+fanal(326,298,244,150,1.1)
    s+=forat(316,420,1.28,1,1)+ombra(150,492,46)+bustia(150,396,1.24,60)+sign(150,528,'Repte del dia',184,26)
    return s
P={'E1':E1,'E2':E2,'G1':G1,'G2':G2};HC={'E1':'#4f7d3a','E2':'#1b2752','G1':'#1b2752','G2':'#1b2752'}
t=open('gen2.py').read().split("'H':'#8a4a1c'}\n")[1].replace("'EFGH'[i]","list(P)[i]").replace("',44)","',36)").replace('Reptes amb la bustia a terra','Reptes variacions E i G')
exec(t)
