exec(open('gen6.py').read().split("def rowsA()")[0])
DEF3=DEF2.replace('</defs>','<linearGradient id="steel" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e3f1ff"/><stop offset=".45" stop-color="#6aa8dc"/><stop offset="1" stop-color="#2f6aa0"/></linearGradient></defs>')
def stoneB(x,y,on,rx=8,ry=6):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{"url(#steel)" if on else "#6b6b62"}" stroke="{"#24527d" if on else "rgba(0,0,0,.35)"}" stroke-width="1.2"/>'+(f'<ellipse cx="{x-3}" cy="{y-2.5}" rx="3.5" ry="1.6" fill="#fff" opacity=".8"/>' if on else '')
NX=lambda i: 28+i*15.6
rows=(shelf(24,116,156)+''.join(f'<path d="M{NX(i)} 125 V{146+(i%2)*14}" stroke="#d8c39a" stroke-width="1"/>'+star(NX(i),156+(i%2)*14,8,i<LIT['v']) for i in range(10))
      +shelf(24,276,156)+''.join(hep(NX(i),256,7.5,i<2)+pot(NX(i),264) for i in range(10))
      +shelf(24,366,156)+''.join(stoneB(NX(i),360,i<1) for i in range(10)))
steps=''.join(f'<path d="M{316+(k%2)*14} {258+k*36} h32 l-5 7 h-27z" fill="#c98a4a" stroke="#8a5a2b" stroke-width="2"/>' for k in range(5))
def tower(x,y0,y1,w=24,seed=1):
    import random as R
    rr=R.Random(seed)
    cols=['#c0392b','#2e8b57','#e0a100','#2f6aa0','#e67e22','#7a4a1c','#16a085','#a04000','#5d6d7e']
    s=f'<circle cx="{x+w/2}" cy="{(y0+y1)/2}" r="{(y1-y0)*.55}" fill="url(#lamp)" opacity=".6"/><rect x="{x-3}" y="{y0-6}" width="{w+6}" height="{y1-y0+12}" rx="3" fill="#4a2c12"/>'
    y=y0+34; k=0
    while y<=y1:
        bx=x; mode=(k+seed)%4
        if mode==3 and w>30:   # pila de llibres estirats + alguns drets
            for j in range(3):
                bw=w*0.55-rr.randint(0,4); s+=f'<rect x="{x+1}" y="{y-6*(j+1)}" width="{bw}" height="5.4" rx="1" fill="{rr.choice(cols)}" stroke="#2a1a0c" stroke-width=".6"/>'
            bx=x+w*0.6
        while bx<x+w-3:
            bw=rr.choice([4.5,5.5,6.5,7.5,8.5]); h=rr.randint(20,32)
            if bx+bw>x+w: break
            c=rr.choice(cols)
            if mode==1 and bx+bw+6>x+w and w>20:   # l'últim, inclinat
                s+=f'<rect x="{bx}" y="{y-h}" width="{bw-.6}" height="{h}" rx="1" fill="{c}" stroke="#2a1a0c" stroke-width=".7" transform="rotate(14 {bx} {y})"/>'
                break
            s+=f'<rect x="{bx}" y="{y-h}" width="{bw-.6}" height="{h}" rx="1" fill="{c}" stroke="#2a1a0c" stroke-width=".7"/><rect x="{bx+1}" y="{y-h+rr.randint(3,8)}" width="{bw-2.6}" height="2" fill="#fff" opacity=".4"/>'
            bx+=bw+(rr.random()<.15)*3
        s+=f'<rect x="{x-3}" y="{y}" width="{w+6}" height="4" fill="#8a5a2b"/>'
        y+=36; k+=1
    return s
towers=lambda: tower(200,80,236,40,3)+tower(336,80,236,22,8)
body=(wall()+niche(12,104,180,300)+'<circle cx="102" cy="170" r="105" fill="url(#lamp)"/>'+rows
      +hole(290,160,40,76,outside2(290,160,38,72,(4,-44)))+towers()+floor(H-70)+steps+e2(232,352).replace(pipe(246,352),'<path d="M246 352 V292" stroke="#2b2b2b" stroke-width="12"/><ellipse cx="246" cy="290" rx="11" ry="5" fill="#1a1a1a" stroke="#555" stroke-width="2"/>')+rug)
open('/tmp/n2/n2v.html','w').write(f'<!doctype html><body style="margin:0;width:360px;background:#000">{HEAD}<svg width="360" height="{H}" viewBox="0 0 {W} {H}" style="display:block">{DEF3}{body}</svg>{TAB}</body>')
