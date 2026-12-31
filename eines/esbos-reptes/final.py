# TRIAT (31-12-2026): bustia 2 (ferro), sense quadrats. Dos moments: carta nova / repte d'avui fet
exec(open('gen7.py').read().split("P={'1':lambda:amb")[0])
quad=lambda x,y:''
carta0,band0=carta,band
def mom(nova):
    global carta,band
    carta=carta0 if nova else '';band=band0 if nova else '<path d="M44 8V48" stroke="#4a2a10" stroke-width="5"/><path d="M42 30h-0v18h26v-17h-26z" fill="#ff8f22" stroke="#7a3a08" stroke-width="2"/>'
    return amb(ferro,286,394,1.2).replace('translate(262 528','translate(262 528')
P={'1':lambda:mom(1),'2':lambda:mom(0)}
HC={k:'#222c60' for k in P}
t=open('gen4.py').read().split("for k in P}\n")[1].replace('Reptes tres variacions de nit','Reptes pantalla triada').replace('(2410,1600)','(1610,1600)').replace('(1205,800)','(805,800)')
exec(t)
