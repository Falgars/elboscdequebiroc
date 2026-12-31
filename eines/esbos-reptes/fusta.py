# SEGUIM JUGANT, BOSC: retols de fusta de debo (vetes, nusos, vores irregulars). 3 fustes
import math
exec(open('seguim2.py').read().split('import math\n')[0])
def tauler(x,y,w,h,col,seed,escorca_=0,claus=1):
    c1,c2,vet,vora,omb=col;R=random.Random(seed);g=f'w{seed}'
    def costat(y0,a,n=13):return [(x+8+(w-16)*i/n,y0+R.uniform(-a,a)) for i in range(n+1)]
    a=2.6 if not escorca_ else 3.4
    up=costat(y,a);dn=costat(y+h,a)[::-1]
    # testes serrades: puntes petites
    dre=[(x+w+R.uniform(-5,1),y+h*t) for t in(.14,.3,.42,.6,.74,.88)];esq=[(x+R.uniform(-1,5),y+h*t) for t in(.88,.72,.58,.4,.27,.13)]
    P=up+dre+dn+esq;d='M'+'L'.join(f'{a_:.1f} {b_:.1f}' for a_,b_ in P)+'z'
    ks=[(x+w*R.uniform(.46,.8),y+h*(.13 if (_+seed)%2 else .89) if not escorca_ else y+h*(.19 if (_+seed)%2 else .84),R.uniform(4,5.5)) for _ in range(2 if seed%2 else 1)]+([(x+w*.93,y+h*.5,5)] if 0 else [])
    o=f'<clipPath id="{g}"><path d="{d}"/></clipPath><linearGradient id="{g}g" x2="0" y2="1"><stop stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>'
    o+=f'<path d="{d}" transform="translate(0 8)" fill="{omb}" stroke="{omb}" stroke-width="3" stroke-linejoin="round"/><g clip-path="url(#{g})"><rect x="{x-6}" y="{y-8}" width="{w+12}" height="{h+16}" fill="url(#{g}g)"/>'
    for _ in range(5):  # bandes mes fosques
        yy=y+R.uniform(0,h);o+=f'<path d="M{x-5} {yy:.0f}Q{x+w*.3:.0f} {yy+R.uniform(-9,9):.0f} {x+w*.6:.0f} {yy+R.uniform(-5,5):.0f}T{x+w+5} {yy+R.uniform(-8,8):.0f}" stroke="{vet}" stroke-width="{R.uniform(5,12):.0f}" fill="none" opacity=".13"/>'
    n=int(h/6.2)
    for j in range(n+1):  # vetes que volten els nusos
        b=y+h*j/n+R.uniform(-1.3,1.3);f=R.uniform(.012,.02);ph=R.uniform(0,6);pts=[]
        for xx in range(int(x)-6,int(x+w)+8,7):
            yy=b+1.6*math.sin(xx*f*1.7+ph)+1.1*math.sin(xx*f*4+ph*2)
            for kx,ky,kr in ks:
                q=(xx-kx)/(kr*3.1);s=1 if b>=ky else -1;yy+=s*kr*1.35*math.exp(-q*q)*math.exp(-abs(b-ky)/(kr*2.3))
            pts.append((xx,yy))
        dash=f' stroke-dasharray="{R.randint(60,170)} {R.randint(4,22)}"' if R.random()<.6 else ''
        o+='<path d="M'+'L'.join(f'{a_} {b_:.1f}' for a_,b_ in pts)+f'" stroke="{vet}" stroke-width="{R.uniform(.9,2.1):.1f}" fill="none" stroke-linejoin="round" opacity="{R.uniform(.32,.68):.2f}"{dash}/>'
    for kx,ky,kr in ks:o+=f'<ellipse cx="{kx:.0f}" cy="{ky:.0f}" rx="{kr*1.35:.1f}" ry="{kr:.1f}" fill="{vet}" opacity=".85"/><ellipse cx="{kx:.0f}" cy="{ky:.0f}" rx="{kr*.7:.1f}" ry="{kr*.5:.1f}" fill="{vora}"/>'
    for yy,l,e_ in((y+h*R.uniform(.3,.7),R.uniform(20,40),0),(y+h*R.uniform(.2,.8),R.uniform(16,34),1)):  # esquerdes a les testes
        a0=x+w+2 if e_ else x-2;s=-1 if e_ else 1;o+=f'<path d="M{a0:.0f} {yy-2.4:.0f}L{a0+s*l:.0f} {yy+1:.0f}L{a0:.0f} {yy+2.4:.0f}z" fill="{vora}" opacity=".8"/>'
    if escorca_:o+=''.join(f'<path d="M'+'L'.join(f'{a_:.1f} {b_:.1f}' for a_,b_ in q)+f'" stroke="#4a2c14" stroke-width="15" fill="none" stroke-linejoin="round"/><path d="M'+'L'.join(f'{a_:.1f} {b_:.1f}' for a_,b_ in q)+'" stroke="#7a5230" stroke-width="7" fill="none" stroke-dasharray="17 5 9 7" opacity=".8"/>' for q in(up,dn))
    o+=f'<path d="{"M"+"L".join(f"{a_:.1f} {b_+3:.1f}" for a_,b_ in up)}" stroke="#fff" stroke-width="2.5" fill="none" opacity="{.4 if not escorca_ else 0}"/></g><path d="{d}" fill="none" stroke="{vora}" stroke-width="2.6" stroke-linejoin="round"/>'
    if claus:o+=''.join(f'<circle cx="{a_}" cy="{b_}" r="4.6" fill="#3a3a3e"/><circle cx="{a_-1.3}" cy="{b_-1.4}" r="1.6" fill="#b9b9c0"/>' for a_,b_ in((x+31,y+13 if not escorca_ else y+20),(x+w-31,y+13 if not escorca_ else y+20)))
    return o
def pan(col,tx,esc=0,sh=''):
    s=fons(712)+cap2()+corda(47,84,712)+corda(343,84,712)
    for i,(n,f,c,d,k) in enumerate(J):
        y=104+i*131
        s+=tauler(16,y,358,106,col,i*3+(40 if esc else 11),esc)
        s+=f'<circle cx="82" cy="{y+53}" r="44" fill="#fffaf0" stroke="{col[3]}" stroke-width="2.5"/><g transform="translate(82 {y+53}) scale(.8)">{f()}</g>'
        L=n.split('|');s+=''.join(f'<text x="138" y="{y+53+9.6+(q-(len(L)-1)/2)*30:.0f}" font-family="Quicksand" font-weight="800" font-size="{28 if n!="ABC" else 34}" fill="{tx}" stroke="{sh}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">{l}</text>' for q,l in enumerate(L))
        s+=marques(361,y+55,k,18 if k==3 else 16)
    return s
W1=('#f0c98c','#dba864','#a8713a','#7a4a20','#4d2c12')
W2=('#a8703c','#86532a','#5a3416','#3e2410','#26140a')
W3=('#edc88f','#d9a868','#ab7a42','#5a3416','#2f1a08')
Y1=lambda:pan(W1,'#3d1f06',0,'#f3d6a4');Y2=lambda:pan(W2,'#fff6e2',0,'#4d2c12');Y3=lambda:pan(W3,'#3d1f06',1,'#f0d3a2')
t=open('curiositats.py').read();t=t[t.index('with sync_playwright'):].replace('(K1,K2,K3)','(Y1,Y2,Y3)').replace('Curiositats bosc','Seguim jugant fusta')
exec(t)
