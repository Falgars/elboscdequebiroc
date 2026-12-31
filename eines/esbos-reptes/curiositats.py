# CURIOSITATS, BOSC: 3 propostes de la pantalla de dins (11 carpetes)
exec(open('gen6.py').read().split("P={'1':lambda")[0])
from PIL import ImageDraw,ImageFont
H=780
C=[('Catalunya','⛰️','#2a9d8f','#1d7368',8),('El món','🌍','#2f7fd0','#1f5a99',11),('Animals','🦊','#e07a2e','#b45a18',12),('Dinosaures','🦕','#6a8f2a','#4c6a1c',4),('Plantes','🌿','#3e9b57','#2b7a42',6),('El cos humà','🦴','#c4573a','#9a3f27',4),('L’espai','🪐','#3d6fd0','#2a52a0',4),('El temps|i el clima','⛅','#2f8fb5','#1f6c8a',4),('L’aigua i|la matèria','💧','#1f9bd1','#16769f',4),('La Terra','🌋','#9a6638','#6e4522',4),('Matemàtiques','🔢','#d99a1b','#a8740f',8)]
e=lambda x,y,z,c:f'<text x="{x}" y="{y}" font-size="{z}" text-anchor="middle" dominant-baseline="central">{c}</text>'
def qd(x,y,z=26):return f'<rect x="{x-z/2}" y="{y-z/2}" width="{z}" height="{z}" rx="{z*.27}" fill="#e4e7e3" stroke="#fff" stroke-width="2.5"/><rect x="{x-z/2-1.5}" y="{y-z/2-1.5}" width="{z+3}" height="{z+3}" rx="{z*.27+1.5}" fill="none" stroke="#8f988f" stroke-width="1"/>'
casa='<circle cx="362" cy="36" r="0"/><rect x="334" y="14" width="44" height="44" rx="12" fill="#fff"/><path d="M345 37L356 27L367 37M348 35v12h16V35" fill="none" stroke="#5c3510" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
fl='<circle cx="36" cy="36" r="23" fill="#ef8a25"/><path d="M40 27l-9 9l9 9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'
def cap(bg=None):return (f'<rect width="390" height="98" fill="{bg}"/>' if bg else '')+fl+casa+T(72,45,'Curiositats',28,'#fff','start')+T(72,76,'Un món sorprenent',19,'#ffe08a','start')
def fons(y0=690):
    s=cel(8).replace('height="380"','height="780"')
    s=s[:s.index('<path d="M0 372')]
    import re;s=re.sub(r'<circle [^>]*fill="#fff3cf" opacity=".85"/>','',s)+''.join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="#fff3cf"/>' for x,y in((300,22),(318,84),(12,104),(378,112),(133,122),(8,290),(383,300),(132,460),(260,620),(20,640),(372,650),(30,560)))
    return s+f'<path d="M0 {y0}Q100 {y0-30} 210 {y0-6}T390 {y0-20}V780H0z" fill="#3a6b56"/><path d="M0 {y0+44}Q190 {y0+16} 390 {y0+44}V780H0z" fill="#4f9562"/>'
def nom(x,y,t,z,f,a='start',lh=1.08):
    L=t.split('|');return ''.join(T(x,y+z*.35+(i-(len(L)-1)/2)*z*lh,l,z,f,a) for i,l in enumerate(L))
# 1: carpetes de color, de dues en dues
def K1():
    s=fons(700)+cap('#222c60')
    for i,(n,m,c,d,k) in enumerate(C):
        w=173 if i<10 else 358;x=16+(i%2)*185;y=120+(i//2)*110
        s+=f'<rect x="{x}" y="{y-9}" width="{w*.42 if i<10 else 74}" height="22" rx="8" fill="{d}"/><rect x="{x}" y="{y+5}" width="{w}" height="88" rx="16" fill="{d}"/><rect x="{x}" y="{y}" width="{w}" height="88" rx="16" fill="{c}"/>{e(x+32,y+30,36,m)}{T(x+58,y+37,f"0/{k}",19,"#fff","start") if i<10 else ""}{qd(x+w-20,y+18)}'+(nom(x+12,y+(66 if "|" not in n else 64),n.replace("|"," "),21 if len(n)<14 else 15.6,'#fff') if i<10 else nom(x+62,y+45,n,25,'#fff')+T(x+262,y+53,f"0/{k}",19,"#fff","start"))
    return s
# 2: lupes: cada tema dins d'una lent
def K2():
    s=fons(720)+cap()
    for i,(n,m,c,d,k) in enumerate(C):
        r=i//3;x=(70,195,320)[i%3] if i<9 else (132,258)[i-9];y=160+r*160
        s+=f'<circle cx="{x}" cy="{y}" r="62" fill="url(#glow)" opacity=".35"/><path d="M{x+30} {y+30}L{x+50} {y+50}" stroke="#4a2a10" stroke-width="15" stroke-linecap="round"/><path d="M{x+32} {y+32}L{x+49} {y+49}" stroke="#a8672f" stroke-width="8" stroke-linecap="round"/><circle cx="{x}" cy="{y}" r="42" fill="#eaf6fb" stroke="#4a2a10" stroke-width="9"/><circle cx="{x}" cy="{y}" r="42" fill="none" stroke="#e88232" stroke-width="5"/>{e(x,y+2,50,m)}<path d="M{x-30} {y-8}A31 31 0 0 1 {x-10} {y-29}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>{qd(x+36,y-34,24)}'+nom(x,y+(71 if '|' not in n else 78),n,18.5 if len(n)<12 or '|' in n else 17.5,'#fff','middle')
    return s
# 3: retols de fusta, com els de fora
def K3():
    s=fons(700)+cap('#222c60')
    s+=''.join(corda(x,98,720) for x in(40,165,225,350))
    for i,(n,m,c,d,k) in enumerate(C):
        w=175 if i<10 else 360;x=15+(i%2)*185;y=114+(i//2)*110
        s+=f'<rect x="{x}" y="{y+6}" width="{w}" height="86" rx="15" fill="#5a3416"/><rect x="{x}" y="{y}" width="{w}" height="86" rx="15" fill="url(#wood)" stroke="#8a5a2b" stroke-width="3"/>{e(x+32,y+30,38,m)}{qd(x+w-19,y+18)}'+(T(x+58,y+37,f"0/{k}",19,"#8a5a2b","start")+nom(x+12,y+65,n.replace("|"," "),21 if len(n)<14 else 15.6,'#4a2a00') if i<10 else nom(x+62,y+43,n,25,'#4a2a00')+T(x+262,y+51,f"0/{k}",19,"#8a5a2b","start"))
    return s
with sync_playwright() as p:
    g=p.chromium.launch().new_context(viewport={'width':390,'height':780},device_scale_factor=2).new_page();g.goto('http://localhost:8123/avis.html');im=[]
    for i,f in enumerate((K1,K2,K3)):
        g.evaluate("s=>{document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}",f'<svg viewBox="0 0 390 780" style="position:fixed;inset:0;width:390px;height:780px;max-width:none">{DEF}{f()}</svg>');g.evaluate("document.fonts.load('800 30px Quicksand')");g.wait_for_timeout(500);g.screenshot(path=f'/tmp/k{i}.png');im.append(Image.open(f'/tmp/k{i}.png').convert('RGB'))
o=Image.new('RGB',(2410,1680),'#fff');d=ImageDraw.Draw(o);ft=ImageFont.truetype('../../lletres/Quicksand.ttf',56);ft.set_variation_by_axes([700])
for i,m in enumerate(im):o.paste(m,(20+i*800,100));d.text((410+i*800,52),str(i+1),font=ft,fill='#2f5d3a',anchor='mm')
o.save('Curiositats bosc.png');o.resize((1205,840)).save('/tmp/t2.png')
