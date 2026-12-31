# SEGUIM JUGANT, BOSC: 3 propostes (5 jocs). Decidit abans: Curiositats = lupes (la 2), grans encara que calgui baixar
exec(open('curiositats.py').read().split('# 1: carpetes de color')[0])
def cap2(bg=None):return (f'<rect width="390" height="84" fill="{bg}"/>' if bg else '')+fl+casa+T(72,46,'Seguim jugant',28,'#fff','start')
bola=lambda x,y,l,r=15,c='#fff8e6',z=17,t='#4a2a00',b='#8a5a2b':f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{b}" stroke-width="2.5"/>'+T(x,y+z*.36,l,z,t)
def d_abc(k=1):return ''.join(bola(x,y,l,17,'#e0a046',21,'#3a2006','#7a4f1c') for x,y,l in((-21,10,'A'),(0,-19,'B'),(21,10,'C')))
def d_vent():return fulla(6,34,.3,'#e88232','#a34c12',22)+'<path d="M-42 -16h26a9 9 0 1 0 -9 -9M-44 0h20M-42 15h22a8 8 0 1 1 -8 8" stroke="#5b9fd0" stroke-width="5" fill="none" stroke-linecap="round"/>'
def d_par():return bola(-31,-2,'P',14,'#3f9a5c',18,'#fff','#2b7a42')+bola(0,-2,'?',14,'#fff8e6',20)+bola(31,-2,'R',14,'#fff8e6',18,'#2b7a42','#3f9a5c')+'<path d="M-40 22h18M-9 22h18M22 22h18" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>'
def d_tem():return '<path d="M-14 -20L16 16M-14 16L16 -20" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>'+''.join(f'<rect x="{x-14}" y="{y-13}" width="28" height="26" rx="6" fill="{c}" stroke="{d}" stroke-width="2.5"/>' for x,y,c,d in((-26,-20,'#e88232','#a34c12'),(-26,18,'#2f7fd0','#1f5a99'),(27,-20,'#2f7fd0','#1f5a99'),(27,18,'#e88232','#a34c12')))
# 31-12-2026: SILUETES, al lloc de Parelles de temes (d_tem, guardada). Dues targetes: el conill en negre i en color (dibuix meu)
def _con(x,y,neg):
    c,b,p=('#1d1712','#1d1712','#1d1712') if neg else ('#d9a066','#7a4a1e','#f6dcc0')
    return f'<g transform="translate({x} {y}) scale(.92)" stroke="{b}" stroke-width="2" stroke-linejoin="round"><path d="M-9 -9C-16 -28 -8 -31 -4 -12zM1 -12C2 -32 11 -30 6 -9z" fill="{c}"/><circle cx="14" cy="15" r="5" fill="{p}"/><path d="M-11 22C-14 12 -8 5 1 5C12 6 15 14 13 22z" fill="{c}"/><ellipse cx="-3" cy="-2" rx="12" ry="10.500" fill="{c}"/>'+('' if neg else '<circle cx="-8" cy="-4" r="1.8" fill="#2a1a0e" stroke="none"/><path d="M-14.500 -1l3 1.500" fill="none"/>')+'</g>'
def d_sil():return ''.join(f'<rect x="{x-21}" y="-29" width="42" height="58" rx="9" fill="{f}" stroke="#8a5a2b" stroke-width="2.5"/>'+_con(x,3,n) for x,f,n in((-24,'#fff8e6',1),(24,'#d9f2d9',0)))
# 31-12-2026: ON ÉS?, al lloc de Paraula amagada (d_par, guardada): sis dibuixos i el trobat, encerclat
def d_one():
    F=(lambda x,y:f'<circle cx="{x}" cy="{y+1}" r="6.500" fill="#d63c2c"/><path d="M{x} {y-5}q1 -4 4 -5" stroke="#4a2a00" stroke-width="2" fill="none" stroke-linecap="round"/>',lambda x,y:f'<path d="M{x-8} {y+5}h16v-7l-8 -7l-8 7z" fill="#5f9fd6"/>',lambda x,y:f'<path d="M{x} {y-8}l2.500 5l5.500 .8l-4 4l1 5.500l-5 -2.600l-5 2.600l1 -5.500l-4 -4l5.500 -.8z" fill="#f4b400"/>',lambda x,y:f'<path d="M{x} {y+8}V{y}M{x} {y+2}q-8 0 -8 -8q8 0 8 8M{x} {y}q0 -8 8 -8q0 8 -8 8" fill="#4f9a4a" stroke="#2b6a34" stroke-width="1.500"/>',lambda x,y:f'<circle cx="{x}" cy="{y}" r="7.500" fill="#fff" stroke="#3a2412" stroke-width="2"/><path d="M{x} {y-4}v4l3 2" stroke="#3a2412" stroke-width="2" fill="none" stroke-linecap="round"/>',lambda x,y:f'<path d="M{x-8} {y-1}a8 8 0 0 1 16 0zM{x} {y-1}v7q-3 3 -4 -1" fill="#8e6ad0" stroke="#5a3a9a" stroke-width="1.600"/>')
    return ''.join(f'<rect x="{x-13.5}" y="{y-13.5}" width="27" height="27" rx="6" fill="#fff8e6" stroke="#8a5a2b" stroke-width="2"/>'+F[i](x,y) for i,(x,y) in enumerate((x,y) for y in(-16,16) for x in(-31,0,31)))+'<circle cx="0" cy="16" r="19" fill="none" stroke="#e88232" stroke-width="5"/>'
def d_vol():return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#cfeaf8" stroke="#3c8fc4" stroke-width="2.5"/><path d="M{x-r*.55} {y-r*.35}A{r*.65} {r*.65} 0 0 1 {x-r*.1} {y-r*.65}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'+T(x,y+r*.42,l,r*1.15,'#1f4f80') for x,y,r,l in((-20,16,19,'G'),(21,4,17,'A'),(-8,-24,16,'T')))
J=[('ABC',d_abc,'#5a9e44','#3a6d2a',9),('Cops de vent',d_vent,'#f0a04a','#b86c1c',3),('On és?',d_one,'#e9bf52','#b98d1f',3),('Siluetes',d_sil,'#8fc07a','#55894a',3),('Lletres|que volen',d_vol,'#7fb4dc','#3f7aa8',3)]
def qs(x,y,n,z=17):  # quadrats petits, centrats a x
    if n==9:return ''.join(qd(x+(i-4)*(z*.72+3),y,z*.72) for i in range(9))
    return ''.join(qd(x+(i-1)*(z+8),y,z) for i in range(n))
def daugran(x,y,ic_,s=1):  # dau amb el dibuix a la cara de davant
    return f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="6" cy="62" rx="64" ry="8" fill="#000" opacity=".25"/><path d="M-52 -46L-34 -66H70L52 -46z" fill="#fff" stroke="#8a7a62" stroke-width="3" stroke-linejoin="round"/><path d="M52 -46L70 -66V40L52 60z" fill="#d6cbb8" stroke="#8a7a62" stroke-width="3" stroke-linejoin="round"/><rect x="-54" y="-48" width="108" height="108" rx="16" fill="#fffaf0" stroke="#8a7a62" stroke-width="3"/><ellipse cx="9" cy="-56" rx="11" ry="4.5" fill="#e2542f"/><ellipse cx="61" cy="-26" rx="3.6" ry="6.5" fill="#4a3a2a"/><ellipse cx="61" cy="24" rx="3.6" ry="6.5" fill="#4a3a2a"/><g transform="translate(0 6) scale(1.02)">{ic_}</g></g>'
# 1: daus
def S1():
    s=fons(700)+cap2()
    for i,(n,f,c,d,k) in enumerate(J):
        x=(101,287)[i%2] if i<4 else 195;y=164+(i//2)*224
        s+=f'<circle cx="{x}" cy="{y}" r="100" fill="url(#glow)" opacity=".28"/>'+daugran(x,y,f(),1)+nom(x,y+(86 if '|' not in n else 94),n,21,'#fff','middle')+qs(x,y+(113 if '|' not in n else 134),k)
    return s
# 2: les fulles de sempre, de nit, penjades de la branca
FH='M8 100C18 60 40 52 58 66C60 34 86 22 104 48C116 18 146 16 156 46C176 24 206 34 204 62C226 52 250 66 246 88Q262 92 282 98V106Q262 108 246 114C250 136 226 150 204 140C206 168 176 178 156 156C146 186 116 184 104 154C86 180 60 168 58 136C40 150 18 142 8 100z'
def S2():
    s=fons(700)+cap2()+'<path d="M372 780V90Q374 60 400 40" stroke="#2f1a08" stroke-width="26" fill="none"/><path d="M372 780V90Q374 60 400 40" stroke="#7f5128" stroke-width="18" fill="none"/>'
    for i,((n,f,c,d,k),(a,b)) in enumerate(zip(J,(('#4f9a45','#2f6a2b'),('#e88232','#a34c12'),('#d9a52a','#99700f'),('#c4573a','#8a3420'),('#6a8f2a','#47641a')))):
        y=92+i*134
        s+=f'<g transform="translate(14 {y-26}) scale(1.27 .74)"><path d="{FH}" fill="{a}" stroke="{b}" stroke-width="5" stroke-linejoin="round"/><path d="M30 101H280M80 101L70 70M80 101L70 132M130 101L124 58M130 101L124 144M184 101L190 62M184 101L190 140" stroke="{b}" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/></g><circle cx="86" cy="{y+49}" r="43" fill="#fffaf0"/><g transform="translate(86 {y+50}) scale(.82)">{f()}</g>'+nom(140,y+(40 if '|' in n else 40),n,24 if '|' not in n else 22,'#fff','start')+qs(200,y+(76 if '|' in n else 70),k,15)
    return s
# 3: retols de fusta un sota l'altre
def S3():
    s=fons(700)+cap2('#222c60')+corda(48,84,700)+corda(342,84,700)
    for i,(n,f,c,d,k) in enumerate(J):
        y=104+i*131
        s+=f'<rect x="16" y="{y+7}" width="358" height="104" rx="20" fill="#5a3416"/><rect x="16" y="{y}" width="358" height="104" rx="20" fill="url(#wood)" stroke="#8a5a2b" stroke-width="3"/><g transform="translate(76 {y+53})">{f()}</g>'+nom(136,y+52,n,28,'#4a2a00')+(''.join(qd(354-22*(j%3),y+30+22*(j//3),16) for j in range(9)) if k==9 else ''.join(qd(352,y+25+27*j,19) for j in range(3)))
    return s
t=open('curiositats.py').read();t=t[t.index('with sync_playwright'):].replace('(K1,K2,K3)','(S1,S2,S3)').replace('Curiositats bosc','Seguim jugant bosc')
exec(t)
