# La D de les primeres quatre, al dia, per al raco. 1 = amb la bustia; 2 = amb la carta
_g7=open('gen7.py').read().split("P={'1':lambda:amb")[0]
exec(_g7);_r=open('raco.py').read();exec(_r.split("P={'1':R1")[0].split('\n',2)[2])
def D(fu):  # fons IGUAL que la D: crema, prat, branca, cercle clar; dau mes petit
    s=f'<rect width="390" height="{H}" fill="#fff1d8"/>'
    branca=lambda y:f'<path d="M190 {y+16}Q290 {y+4} 400 {y+24}" stroke="#6b3f1a" stroke-width="15" fill="none" stroke-linecap="round"/>'
    prat=lambda y,c,a=118:f'<path d="M0 {y+146}Q200 {y+a+4} 390 {y+142}V{y+180}H0z" fill="{c}"/>'
    ful=lambda y:fulla(222,y+20,.42,'#6fae45','#3f7426',188)+fulla(286,y+18,.46,'#f7c64a','#a8740f',179)+fulla(346,y+24,.42,'#c4482a','#7d2a14',170)
    L=[('#f28c3a','#b85a18','#ffab63','#3d1a00','Seguim|jugant',lambda y:branca(y)+(ful(y)+em(262,y+128,62) if fu else em(292,y+94,88))),('#69a850','#3f7426','#86c06b','#fff','Curiositats',lambda y:prat(y,'#4f8a3c',122)+lupa(294,y+68,1.3)),('#ffd257','#c98a0b','#ffe28f','#4a2a00','Repte|del dia',lambda y:prat(y,'#7db560')+ombra(288,y+152,34)+ferro(288,y+78,1.15))]
    for i,(c,d,h,f,t,g) in enumerate(L):
        y=18+i*194;q=t.split('|')
        s+=f'<clipPath id="d{i}"><rect x="16" y="{y}" width="358" height="168" rx="26"/></clipPath><rect x="16" y="{y+7}" width="358" height="168" rx="26" fill="{d}"/><g clip-path="url(#d{i})"><rect x="16" y="{y}" width="358" height="168" fill="{c}"/><circle cx="306" cy="{y+76}" r="98" fill="{h}"/>{g(y)}</g>'+''.join(T(36,y+96+(j-(len(q)-1)/2)*38,l,31 if len(q)<2 else 35,f,'start') for j,l in enumerate(q))
    return s
P={'1':lambda:D(1),'2':lambda:D(0)};HC={k:'#8a5a2b' for k in P}
exec("t=open('gen4.py')"+_r.split("t=open('gen4.py')")[1].replace('Reptes al raco','Reptes al raco targetes'))
