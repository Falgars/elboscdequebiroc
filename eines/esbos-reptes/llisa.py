# LA BARREJA (31-12-2026): fusta clara, vetes suaus, sense cercle, dibuixos grans. Tambe als retols de fora
import re
A={};src=open('fusta.py').read().split("def pan(")[0]
src=src.replace('opacity="{R.uniform(.32,.68):.2f}"','opacity="{R.uniform(.2,.42):.2f}"').replace('a=2.6 if','a=1.5 if').replace('R.uniform(-5,1)','R.uniform(-2.6,.6)').replace('R.uniform(-1,5)','R.uniform(-.6,2.6)').replace('n=int(h/6.2)','n=max(5,int(h/9.5))').replace('opacity=".13"','opacity=".1"').replace('R.uniform(20,40)','R.uniform(9,17)').replace('R.uniform(16,34)','R.uniform(8,15)')
src=src.replace("    o=f'<clipPath id","    if w<300:ks=[]\n    o=f'<clipPath id")
i=src.index("    for _ in range(5):");j=src.index("    if escorca_:o+=")
src=src[:i]+'''    if h>60 and w>300:o+=f'<path d="M{x+18} {y+11}h{w*.38:.0f}M{x+w*.56:.0f} {y+h-10}h{w*.36:.0f}" stroke="#d9a75f" stroke-width="2.4" stroke-linecap="round"/>'\n'''+src[j:]
src=src.replace("    if claus:","    if 0:")
exec(src,A);W1=('#ffe3ad','#efbf78','#b27a3e','#8a5a2b','#5a3416')
tau=A['tauler']
def S():
    T,fons,cap2,corda,J,marques,nom=(A[k] for k in('T','fons','cap2','corda','J','marques','nom'))
    s=fons(712)+cap2()+corda(47,84,712)+corda(343,84,712)
    for i,(n,f,c,d,k) in enumerate(J):
        y=104+i*131;s+=tau(16,y,358,104,W1,i*3+11)+f'<g transform="translate(78 {y+54}) scale(1.04)">{f()}</g>'+nom(140,y+53,n,28 if n!='ABC' else 34,'#3d1f06')+marques(360,y+54,k,18 if k==3 else 16)
    return s
B={};exec(open('final.py').read().split("\nP={'1':lambda")[0],B)
def taula(cx,cy,w,h,t,n,z=27,rot=0,fletxa=0,claus=1,ix=54):
    x=cx-w/2;L=t.split('|')
    return tau(x,cy-h/2,w,h,W1,int(cy)+2)+B['ic'](n,x+ix,cy)+''.join(B['T'](x+ix+44,cy+z*.35+(i-(len(L)-1)/2)*z*1.1,l,z,'#3d1f06','start') for i,l in enumerate(L))
def sign(cx,cy,s,w,z=25,rot=0):return tau(cx-w/2,cy-23,w,45,W1,29,0,0)+B['T'](cx,cy+z*.35,s,z,'#3d1f06')
B['taula']=taula;B['sign']=sign
fora=B['mom'](1)
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
im=[]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,service_workers='block').new_page();g.goto('http://localhost:8123/index.html')
    g.evaluate("()=>{['porta-lluna','guia-auto','video-vist','guia-voc','guia-com','guia-gram','guia-rep','guia-vista'].forEach(k=>localStorage['quebiroc-'+k]='1');localStorage['quebiroc-tria']='A'}")
    g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(900)
    g.evaluate("s=>{document.querySelector('header').style.background='#222c60';const m=document.querySelector('main');m.style.cssText='padding:0;max-width:none;display:block';m.innerHTML=s;document.body.style.overflow='hidden'}",f'<svg viewBox="0 0 390 564" style="display:block;width:390px;height:564px">{B["DEF"]}{fora}</svg>');g.wait_for_timeout(500);g.screenshot(path='/tmp/m0.png')
    g.goto('http://localhost:8123/avis.html');g.evaluate("s=>{document.body.innerHTML=s;document.body.style.cssText='margin:0;padding:0;max-width:none'}",f'<svg viewBox="0 0 390 780" style="position:fixed;inset:0;width:390px;height:780px;max-width:none">{A["DEF"]}{S()}</svg>');g.evaluate("document.fonts.load('800 30px Quicksand')");g.wait_for_timeout(500);g.screenshot(path='/tmp/m1.png')
o=Image.new('RGB',(1610,1680),'#fff');d=ImageDraw.Draw(o);f=ImageFont.truetype('../../lletres/Quicksand.ttf',44);f.set_variation_by_axes([700])
for x,m,t in((20,'/tmp/m0.png','A fora'),(810,'/tmp/m1.png','A dins')):o.paste(Image.open(m).convert('RGB'),(x,100));d.text((x+390,52),t,font=f,fill='#2f5d3a',anchor='mm')
o.save('Fusta llisa amb vores.png');o.resize((805,840)).save('/tmp/t2.png')
