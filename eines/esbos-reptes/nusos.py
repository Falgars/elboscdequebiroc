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
def nus(x,y):  # la corda entra pel forat del retol i fa un nus al davant (y = vora de dalt)
    c,d,l='#d9b277','#6b4420','#f0d3a0'
    return (f'<ellipse cx="{x}" cy="{y+13}" rx="8" ry="6.5" fill="#5a3416" opacity=".55"/><path d="M{x} {y-7}V{y+9}" stroke="{d}" stroke-width="7.5"/><path d="M{x} {y-7}V{y+9}" stroke="{c}" stroke-width="4.6"/><path d="M{x-1.6} {y-3}l3.4 2.6M{x-1.6} {y+2}l3.4 2.6" stroke="#a87b42" stroke-width="1.3"/>'
     f'<path d="M{x-2} {y+15}q-4 5 -5 10M{x+2} {y+15}q4 4 4 8" stroke="{d}" stroke-width="5.6" stroke-linecap="round" fill="none"/><path d="M{x-2} {y+15}q-4 5 -5 10M{x+2} {y+15}q4 4 4 8" stroke="{c}" stroke-width="3" stroke-linecap="round" fill="none"/>'
     f'<rect x="{x-8}" y="{y+5}" width="16" height="12.5" rx="6" fill="{c}" stroke="{d}" stroke-width="1.7"/><path d="M{x-5} {y+14.5}Q{x-1} {y+13} {x+1.5} {y+7}M{x} {y+16}Q{x+4.5} {y+14} {x+6} {y+9.5}" stroke="#a87b42" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M{x-5} {y+9}q2 -2 4 -1.6" stroke="{l}" stroke-width="1.8" fill="none" stroke-linecap="round"/>')
def corda2(x,a,b):  # corda trenada, sempre del mateix gruix
    return f'<path d="M{x} {a}V{b}" stroke="#6b4420" stroke-width="7.5"/><path d="M{x} {a}V{b}" stroke="#d9b277" stroke-width="4.6"/>'+''.join(f'<path d="M{x-2} {q}l4 3" stroke="#a87b42" stroke-width="1.3"/>' for q in range(int(a)+3,int(b)-3,5))
A['corda']=corda2
def volta(x,y,h):  # dues voltes de corda a la branca
    return ''.join(f'<path d="M{x-4+q} {y-h/2-1}q3 {h/2} 0 {h+2}" stroke="#6b4420" stroke-width="6.6" fill="none"/><path d="M{x-4+q} {y-h/2-1}q3 {h/2} 0 {h+2}" stroke="#d9b277" stroke-width="4" fill="none"/>' for q in(0,7))
def S():
    T,fons,cap2,corda,J,marques,nom=(A[k] for k in('T','fons','cap2','corda','J','marques','nom'))
    s=fons(712)+cap2()+corda(31,84,712)+corda(322,84,712)
    for i,(n,f,c,d,k) in enumerate(J):
        y=104+i*131;s+=tau(16,y,358,104,W1,i*3+11)+nus(31,y)+nus(322,y)+f'<g transform="translate(78 {y+54}) scale(1.04)">{f()}</g>'+nom(140,y+53,n,28 if n!='ABC' else 34,'#3d1f06')+marques(361,y+(54 if k==3 else 59),k,18 if k==3 else 16)
    return s
B={};exec(open('final.py').read().split("\nP={'1':lambda")[0],B)
def taula(cx,cy,w,h,t,n,z=27,rot=0,fletxa=0,claus=1,ix=54):
    x=cx-w/2;L=t.split('|')
    return tau(x,cy-h/2,w,h,W1,int(cy)+2)+nus(132,cy-h/2)+nus(367,cy-h/2)+(volta(367,50,23) if cy<200 else '')+B['ic'](n,x+ix,cy)+''.join(B['T'](x+ix+44,cy+z*.35+(i-(len(L)-1)/2)*z*1.1,l,z,'#3d1f06','start') for i,l in enumerate(L))
def sign(cx,cy,s,w,z=25,rot=0):return tau(cx-w/2,cy-23,w,45,W1,29,0,0)+B['T'](cx,cy+z*.35,s,z,'#3d1f06')
B['corda']=lambda x,a,b:corda2({150:132,350:367}.get(x,x),a,b);B['taula']=taula;B['sign']=sign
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
o.save('Fusta amb nusos de corda.png');o.resize((805,840)).save('/tmp/t2.png')
