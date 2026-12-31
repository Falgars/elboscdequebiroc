# 4 propostes mes (E F G H): la BUSTIA sempre a terra, al costat del FORAT del roure; lupa = Curiositats
src=open('icones.py').read();exec(open('gen.py').read().split("P={'A'")[0]);exec('def lupa'+src.split('def lupa')[1].split('def pila')[0])
def forat(x,y,k=1,q=1,fl=0):
    s=.62
    cua=queralt(0,58,s*1.25,fl) if q else ''
    i=f'h{int(x)}{int(y)}'
    return f'<g transform="translate({x} {y}) scale({k})"><clipPath id="{i}"><path d="M-33 40V-6a33 36 0 0 1 66 0V40z"/></clipPath><path d="M-40 44V-6a40 43 0 0 1 80 0V44z" fill="#a8703a" stroke="#4d2c12" stroke-width="4"/><g clip-path="url(#{i})"><rect x="-40" y="-50" width="80" height="100" fill="#24130a"/><circle cx="0" cy="34" r="60" fill="url(#glow)" opacity=".75"/>{cua}</g><path d="M-33 40V-6a33 36 0 0 1 66 0V40" fill="none" stroke="#4d2c12" stroke-width="3"/></g>'
def ic(n,x,y,k=1):
    if n=='j':
        k*=.8;x-=3;return fulla(x-17*k,y+30*k,.29*k,*FC[0],-22)+fulla(x+17*k,y+30*k,.29*k,*FC[2],20)+dau(x,y+15*k,31*k)
    return lupa(x-6*k,y-6*k,.78*k)
def taula(cx,cy,w,h,t,n,z=27,rot=0,fletxa=0,claus=1,ix=54):
    x=cx-w/2;y=cy-h/2
    d=f'M{x+16} {y}H{x+w-(26 if fletxa else 16)}'+(f'L{x+w} {cy}L{x+w-26} {y+h}' if fletxa else f'Q{x+w} {y} {x+w} {y+16}V{y+h-16}Q{x+w} {y+h} {x+w-16} {y+h}')+f'H{x+16}Q{x} {y+h} {x} {y+h-16}V{y+16}Q{x} {y} {x+16} {y}z'
    L=t.split('|');tt=''.join(T(x+ix+44,cy+z*.35+(i-(len(L)-1)/2)*z*1.1,l,z,a='start') for i,l in enumerate(L))
    c=f'<circle cx="{x+12}" cy="{cy}" r="4" fill="#6b4a2a"/><circle cx="{x+w-12}" cy="{cy}" r="4" fill="#6b4a2a"/>' if claus else ''
    return f'<g transform="rotate({rot} {cx} {cy})"><path d="{d}" transform="translate(0 6)" fill="#5a3416" stroke="#5a3416" stroke-width="2"/><path d="{d}" fill="url(#wood)" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/>{c}{ic(n,x+ix,cy-(4 if n=='j' else 0))}{tt}</g>'
corda=lambda x,a,b:f'<path d="M{x} {a}V{b}" stroke="#7a5022" stroke-width="5"/><path d="M{x} {a}V{b}" stroke="#d9b277" stroke-width="2.5" stroke-dasharray="4 3"/>'
ombra=lambda x,y,r:f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="7" fill="#000" opacity=".2"/>'
def flors(L,c='#fff',m='#f2b330'):return ''.join(''.join(f'<circle cx="{x+4.5*a}" cy="{y+4.5*b}" r="3.2" fill="{c}"/>' for a,b in((1,0),(-1,0),(.3,.95),(-.3,-.95),(.3,-.95),(-.3,.95)))+f'<circle cx="{x}" cy="{y}" r="3" fill="{m}"/>' for x,y in L)
# E: roure a la dreta, dos retols que pengen de la branca
def E():
    s=f'<rect width="{W}" height="{H}" fill="url(#dia)"/><path d="M0 330Q100 285 210 318T390 300V564H0z" fill="#a9cf8c"/><path d="M0 400Q190 365 390 400V564H0z" fill="#7db560"/><path d="M0 468Q190 440 390 468V564H0z" fill="#68a34f"/>'+herba(470,555,20,'#4f8a3c')
    s+='<path d="M276 20C282 220 262 380 196 482Q236 468 262 486Q300 468 330 486Q362 470 410 486V20z" fill="url(#tr)" stroke="#4d2c12" stroke-width="3"/>'+escorca(294,384,90,330,16)
    s+='<path d="M300 78Q160 34 -8 52" stroke="#4d2c12" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M300 75Q160 31 -8 49" stroke="#7f5128" stroke-width="19" fill="none" stroke-linecap="round"/>'
    s+=copa(320,-10,.9)+copa(60,-34,.7)
    s+=''.join(corda(x,50,100) for x in(38,238))+''.join(corda(x,180,214) for x in(38,238))
    s+=taula(139,136,262,86,'Seguim|jugant','j',29,claus=0)+taula(139,250,262,82,'Curiositats','c',28,claus=0,ix=48)
    s+=forat(308,418,1.32)+ombra(98,492,46)+bustia(98,392,1.32,58)+sign(104,528,'Repte del dia',184,26)
    return s
# F: tronc gran al mig, dos retols clavats; a baix, bustia i forat
def F():
    s=f'<rect width="{W}" height="{H}" fill="#bfe0b4"/><circle cx="20" cy="150" r="90" fill="#a5d097"/><circle cx="380" cy="260" r="110" fill="#a5d097"/><path d="M0 455Q190 425 390 455V564H0z" fill="#68a34f"/>'+herba(480,560,20,'#4f8a3c')
    s+='<path d="M72 -5C88 180 92 360 40 500Q88 476 122 500Q170 474 210 500Q250 474 296 500Q330 478 374 502C318 370 308 180 322 -5z" fill="url(#tr)" stroke="#4d2c12" stroke-width="4"/>'+escorca(100,300,10,480,34,5,.38)
    s+=copa(30,-30,.6)+copa(360,-30,.6)
    s+=taula(195,82,346,104,'Seguim|jugant','j',31,-1,ix=72)+taula(195,212,346,104,'Curiositats','c',31,.9,ix=72)
    s+=forat(238,408,1.42)+ombra(92,484,46)+bustia(92,384,1.3,58)+sign(104,524,'Repte del dia',188,26)
    s+=flors([(330,520),(352,538),(300,545)])
    return s
# G: de nit; pal indicador i fanal
def G():
    R=random.Random(9)
    s=f'<rect width="{W}" height="{H}" fill="url(#nit)"/>'+''.join(f'<circle cx="{R.uniform(150,385):.0f}" cy="{R.uniform(5,300):.0f}" r="{R.uniform(.8,1.8):.1f}" fill="#fff3cf" opacity=".85"/>' for _ in range(34))
    s+='<circle cx="338" cy="46" r="38" fill="#fff" opacity=".12"/><circle cx="338" cy="46" r="26" fill="#fff3d0"/><path d="M0 370Q150 320 250 356T390 340V564H0z" fill="#2c5a45"/><path d="M0 455Q190 425 390 455V564H0z" fill="#38704f"/><path d="M190 564Q215 500 300 470L330 474Q262 510 262 564z" fill="#8a7a55" opacity=".55"/>'+herba(470,555,22,'#4f9068')
    s+='<path d="M-20 -5H122C112 200 122 370 186 486Q140 470 108 488Q70 470 34 488Q10 474 -20 488z" fill="url(#tr)" stroke="#2f1a08" stroke-width="3"/>'+escorca(4,100,20,340,16)+copa(10,-26,.85,1)
    s+='<path d="M100 84Q170 60 200 62" stroke="#2f1a08" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M100 82Q170 58 200 60" stroke="#7a4b23" stroke-width="10" fill="none" stroke-linecap="round"/>'
    s+='<path d="M196 62V84" stroke="#c9a66b" stroke-width="3"/><circle cx="196" cy="112" r="150" fill="url(#glow)" opacity=".8"/><path d="M174 92L184 82H208L218 92z" fill="#5a3416" stroke="#2f1a08" stroke-width="2.5"/><rect x="178" y="92" width="36" height="42" rx="4" fill="#ffe9a8" stroke="#5a3416" stroke-width="5"/><path d="M196 124c-9-6-4-13 0-22 4 9 9 16 0 22z" fill="#f29a2e"/>'
    s+='<rect x="333" y="130" width="16" height="345" rx="5" fill="#7a4b23" stroke="#2f1a08" stroke-width="3"/>'
    s+=taula(246,192,276,80,'Seguim|jugant','j',28,-1,1,ix=52)+taula(246,290,276,78,'Curiositats','c',28,1,1,ix=52)
    s+=f'<circle cx="68" cy="420" r="120" fill="url(#glow)" opacity=".5"/>'+forat(72,418,1.3)+ombra(230,492,46)+bustia(230,398,1.2,62)+sign(230,528,'Repte del dia',184,26)
    return s
# H: tardor; tot es toca al lloc mateix
def Hh():
    def cop(cx,cy,k):
        B=[(-120,30,72),(120,30,72),(-70,-35,80),(70,-35,80),(0,-60,85),(0,30,90)];o=''
        for col,s,dx,dy in(('#c9641f',1,0,0),('#e88232',.86,-6,-10),('#f2b330',.55,-14,-24)):o+=''.join(f'<circle cx="{cx+(x+dx)*k}" cy="{cy+(y+dy)*k}" r="{r*s*k}" fill="{col}"/>' for x,y,r in B[:5 if s<.6 else 6])
        return o
    s=f'<rect width="{W}" height="{H}" fill="#fbe9c4"/><path d="M0 340Q110 290 220 322T390 305V564H0z" fill="#c9c27a"/><path d="M0 420Q190 385 390 420V564H0z" fill="#a3ad5a"/><path d="M0 475Q190 448 390 475V564H0z" fill="#86984a"/>'+herba(485,555,16,'#66783a')
    s+='<path d="M150 90C158 260 158 390 104 492Q142 476 168 496Q196 476 226 496Q250 476 288 492C234 390 232 260 240 90z" fill="url(#tr)" stroke="#4d2c12" stroke-width="3"/>'+escorca(168,224,200,380,9)
    for a in('M176 190Q110 156 0 150','M214 190Q290 156 392 150'):s+=f'<path d="{a}" stroke="#4d2c12" stroke-width="19" fill="none" stroke-linecap="round"/><path d="{a}" transform="translate(0 -2)" stroke="#7f5128" stroke-width="13" fill="none" stroke-linecap="round"/>'
    s+=cop(195,48,1.22)
    s+=fulla(38,156,.42,'#6fae45','#3f7426',188)+fulla(92,162,.46,'#f7c64a','#a8740f',179)+fulla(146,176,.42,'#c4482a','#7d2a14',170)+dau(92,262,38)
    s+=corda(302,162,206)+f'<g transform="rotate(45 302 240)">{lupa(302,240,1.12)}</g>'
    s+=sign(96,316,'Seguim jugant',184,24)+sign(302,336,'Curiositats',160,25)
    s+=forat(206,438,1.12)+ombra(78,492,44)+bustia(78,408,1.14,62)+sign(98,532,'Repte del dia',180,26)
    s+=fulla(300,520,.16,'#e88232','#a34c12',70)+fulla(350,506,.14,'#c4482a','#7d2a14',-60)+fulla(262,545,.14,'#f2b330','#a8740f',110)
    return s
P={'E':E,'F':F,'G':G,'H':Hh};HC={'E':'#4f7d3a','F':'#6b3f1a','G':'#1b2752','H':'#8a4a1c'}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,service_workers='block').new_page()
    g.goto('http://localhost:8123/index.html')
    g.evaluate("()=>{['porta-lluna','guia-auto','video-vist','guia-voc','guia-com','guia-gram','guia-rep','guia-vista'].forEach(k=>localStorage['quebiroc-'+k]='1');localStorage['quebiroc-tria']='A'}")
    im=[]
    for k,f in P.items():
        g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(700)
        g.evaluate("([s,c])=>{document.querySelector('header').style.background=c;const m=document.querySelector('main');m.style.cssText='padding:0;max-width:none;display:block';m.innerHTML=s;document.body.style.overflow='hidden'}",[f'<svg viewBox="0 0 {W} {H}" style="display:block;width:390px;height:{H}px">{DEF}{f()}</svg>',HC[k]])
        g.wait_for_timeout(500);g.screenshot(path=k+'.png');im.append(Image.open(k+'.png').convert('RGB'))
    from PIL import ImageDraw,ImageFont
    o=Image.new('RGB',(1610,3180),'#fff');d=ImageDraw.Draw(o)
    ft=ImageFont.truetype('../../lletres/Quicksand.ttf',44);ft.set_variation_by_axes([700])
    for i,m in enumerate(im):
        x,y=20+(i%2)*800,20+(i//2)*1580;o.paste(m,(x,y));d.ellipse((x+560,y+22,x+624,y+86),fill='#fff');d.text((x+592,y+54),'EFGH'[i],font=ft,fill='#2f5d3a',anchor='mm')
    o.save('Reptes amb la bustia a terra.png');o.resize((805,1590)).save('/tmp/t2.png')
