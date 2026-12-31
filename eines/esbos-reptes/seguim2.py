# SEGUIM JUGANT, BOSC: 3 mes (daus en fila, fanals, rodanxes de tronc)
exec(open('seguim.py').read().split("t=open('curiositats.py')")[0])
DEF=DEF.replace('</defs>','<linearGradient id="df" x2=".6" y2="1"><stop stop-color="#fffdf6"/><stop offset="1" stop-color="#efe4cd"/></linearGradient><linearGradient id="dt" y1="1" y2="0"><stop stop-color="#fff"/><stop offset="1" stop-color="#f3ead8"/></linearGradient><linearGradient id="ds"><stop stop-color="#cdbf a5"/><stop offset="1" stop-color="#a99878"/></linearGradient><radialGradient id="tl"><stop stop-color="#f3d3a0"/><stop offset=".8" stop-color="#e2b577"/><stop offset="1" stop-color="#d3a062"/></radialGradient><linearGradient id="vidre" y2="1"><stop stop-color="#fff6d0"/><stop offset="1" stop-color="#ffd977"/></linearGradient></defs>').replace('#cdbf a5','#d2c5ac')
def dau3(x,y,ic_,k=1):  # cub arrodonit en perspectiva
    pt=lambda a,b,c='#4a3626':f'<ellipse cx="{a}" cy="{b}" rx="4" ry="7" fill="{c}" transform="skewY(-38)"/>'
    return f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="10" cy="58" rx="66" ry="8" fill="#0d1430" opacity=".35"/><g stroke-linejoin="round" stroke-width="12"><path d="M-44 -46L-24 -66H64L46 -46z" fill="url(#dt)" stroke="#fbf5e8"/><path d="M50 -42L66 -60V26L50 46z" fill="url(#ds)" stroke="#c3b496"/></g><rect x="-54" y="-50" width="106" height="106" rx="20" fill="url(#df)" stroke="#d8cbb0" stroke-width="2"/><path d="M-40 -46H38" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="9" cy="-58" rx="12" ry="5" fill="#e2542f"/><g transform="translate(62 -22) skewY(-40)"><ellipse rx="3.8" ry="6.6" fill="#4a3626" cy="-10"/><ellipse rx="3.8" ry="6.6" fill="#4a3626" cy="16"/><ellipse rx="3.8" ry="6.6" fill="#4a3626" cy="42"/></g><g transform="translate(-1 4)"><g transform="scale(.9)">{ic_}</g></g></g>'
def marques(x,y,k,z=20):  # columna, o 3x3 a l'ABC (x = vora dreta)
    if k==9:return ''.join(qd(x-z/2-(2-j%3)*(z+6),y+(j//3-1)*(z+6),z) for j in range(9))
    return ''.join(qd(x-z/2,y+(j-1)*(z+6),z) for j in range(3))
# 1: un dau i el nom gran, en files
def Z1():
    s=fons(712)+cap2()
    for i,(n,f,c,d,k) in enumerate(J):
        y=156+i*133
        s+=f'<rect x="60" y="{y-52}" width="316" height="106" rx="26" fill="#fff" opacity=".1"/><circle cx="74" cy="{y}" r="92" fill="url(#glow)" opacity=".3"/>'+dau3(74,y+4,f(),.94)+nom(154,y+1,n,27.5 if n!='ABC' else 34,'#fff')+marques(364,y+1,k,20 if k==3 else 17)
    return s
# 2: fanals penjats de la branca
def Z2():
    s=fons(712)+cap2()
    s+='<path d="M-10 104Q190 84 400 106" stroke="#2f1a08" stroke-width="22" fill="none"/><path d="M-10 101Q190 81 400 103" stroke="#7f5128" stroke-width="15" fill="none"/>'+''.join(fulla(x,y,.17,c,d,r) for x,y,c,d,r in((40,108,'#4f9a45','#2f6a2b',200),(194,98,'#4f9a45','#2f6a2b',170),(346,104,'#6fae45','#3f7426',190),(150,96,'#6fae45','#3f7426',20)))
    for i,(n,f,c,d,k) in enumerate(J):
        x=(101,289)[i%2] if i<4 else 195;r=i//2;y=196+r*216
        top=100 if r==0 else (y-92)
        s+=(f'<path d="M{x} 100V{y-66}" stroke="#c9a66b" stroke-width="4"/>' if r==0 else f'<path d="M{x} {y-86}V{y-66}" stroke="#c9a66b" stroke-width="0"/>')
        s+=f'<circle cx="{x}" cy="{y}" r="118" fill="url(#glow)" opacity=".6"/><path d="M{x-17} {y-54}a17 17 0 0 1 34 0" fill="none" stroke="#3a220e" stroke-width="6"/><path d="M{x-62} {y-40}Q{x-40} {y-46} {x-32} {y-60}H{x+32}Q{x+40} {y-46} {x+62} {y-40}z" fill="#6b3f1a" stroke="#2f1a08" stroke-width="3" stroke-linejoin="round"/><rect x="{x-54}" y="{y-40}" width="108" height="98" rx="8" fill="url(#vidre)" stroke="#5a3416" stroke-width="7"/><rect x="{x-62}" y="{y+55}" width="124" height="13" rx="6" fill="#6b3f1a" stroke="#2f1a08" stroke-width="2.5"/><g transform="translate({x} {y+9}) scale(.98)">{f()}</g>'+nom(x,y+(88 if '|' not in n else 96),n,21,'#fff','middle')
        s+=qs(x,y+(113 if '|' not in n else 131),3,18) if k==3 else ''.join(qd(x+74+(j%3)*17-0,y+(j//3-1)*17+6,13) for j in range(9)) if 0 else (qs(x,y+(113 if '|' not in n else 131),3,18) if k==3 else ''.join(qd(x+(j-4)*17,y+113,14) for j in range(9)))
    return s
# 3: rodanxes de tronc
def Z3():
    s=fons(712)+cap2()
    for i,(n,f,c,d,k) in enumerate(J):
        x=(101,289)[i%2] if i<4 else 195;y=170+(i//2)*222;R=random.Random(i+2)
        s+=f'<ellipse cx="{x}" cy="{y+66}" rx="62" ry="9" fill="#0d1430" opacity=".35"/><circle cx="{x}" cy="{y+7}" r="67" fill="#3e2410"/><circle cx="{x}" cy="{y}" r="67" fill="#6b3f1a" stroke="#3e2410" stroke-width="2"/>'+''.join(f'<path d="M{x+63*math.cos(a):.1f} {y+63*math.sin(a):.1f}L{x+68*math.cos(a+.05):.1f} {y+68*math.sin(a+.05):.1f}" stroke="#3e2410" stroke-width="3"/>' for a in [j*.33+R.uniform(0,.1) for j in range(19)])
        s+=f'<circle cx="{x}" cy="{y}" r="58" fill="url(#tl)"/>'+''.join(f'<ellipse cx="{x+R.uniform(-1.5,1.5):.1f}" cy="{y+R.uniform(-1.5,1.5):.1f}" rx="{q}" ry="{q*.96:.1f}" fill="none" stroke="#c08a4c" stroke-width="1.8" opacity=".55"/>' for q in(53,46,38,29,19,9))+f'<circle cx="{x}" cy="{y}" r="45" fill="#fff6e2" opacity=".72"/><g transform="translate({x} {y})">{f()}</g>'
        s+=nom(x,y+(90 if '|' not in n else 98),n,21,'#fff','middle')+(qs(x,y+(115 if '|' not in n else 133),3,18) if k==3 else ''.join(qd(x+(j-4)*17,y+115,14) for j in range(9)))
    return s
import math
t=open('curiositats.py').read();t=t[t.index('with sync_playwright'):].replace('(K1,K2,K3)','(Z1,Z2,Z3)').replace('Curiositats bosc','Seguim jugant bosc tres mes')
exec(t)
