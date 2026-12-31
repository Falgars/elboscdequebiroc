# TRIAT (31-12-2026): cartell 1 (dau, sense fulles), pantalla 2 (roure i fanal a l'esquerra, cuques, sense lluna), bandereta taronja. 3 colors de bustia
exec(open('gen5.py').read().split("P={'1':V1")[0])
_ic=ic;_b=bustia
em=lambda x,y,z:f'<text x="{x}" y="{y}" font-size="{z}" text-anchor="middle" dominant-baseline="central">🎲</text>'
def ic(n,x,y,k=1):return _ic('c',x,y,k) if n=='c' else em(x,y+2,62)
quad=lambda x,y:f'<rect x="{x-15}" y="{y-13}" width="30" height="30" rx="8" fill="#000" opacity=".25"/><rect x="{x-15}" y="{y-15}" width="30" height="30" rx="8" fill="#e4e7e3" stroke="#fff" stroke-width="2.5"/><rect x="{x-16.5}" y="{y-16.5}" width="33" height="33" rx="9" fill="none" stroke="#9aa39a" stroke-width="1"/>'
def bus(x,y,k,post,c1,c2,l,f,fl):return _b(x,y,k,post).replace('#e2542f',c1).replace('#c23e20',c2).replace('#7a1e25',l).replace('#5a1418',l).replace('#ffd166',f).replace(f'M42 -44h22v14h-22z" fill="{f}" stroke="{l}"',f'M42 -46h28v18h-28z" fill="{f}" stroke="{fl}"')
def pant(*col):
    s=cel(8)+mir(roureE(1))
    s+=''.join(corda(x,50,100)+corda(x,180,214) for x in(150,350))+taula(251,136,262,86,'Seguim|jugant','j',30,claus=0,ix=50)+taula(251,250,262,82,'Curiositats','c',28,claus=0,ix=48)
    s+=mir(branqueta(388,210))+fanal(58,268,208,140,1.1)
    s+=forat(80,418,1.32)+ombra(292,492,46)+bus(288,392,1.32,58,*col)+sign(286 if quad(0,0)=='' else 262,528,'Repte del dia',184,26)
    s+=quad(368,98)+quad(368,214)+quad(367,513)
    return s+flors([(26,524),(58,540),(94,526),(130,542)])+cuques([(192,332),(168,376),(206,440),(166,476),(372,440)])
P={'1':lambda:pant('#d63c2c','#ad2a20','#661418','#ff9a2e','#661418'),'2':lambda:pant('#3f9a5c','#2f7a47','#173f26','#ff8f22','#7a3a08'),'3':lambda:pant('#b0743a','#8c5828','#4a2a10','#ff8f22','#7a3a08')}
HC={k:'#222c60' for k in P}
t=open('gen4.py').read().split("for k in P}\n")[1].replace('Reptes tres variacions de nit','Reptes bandereta taronja')
exec(t)
