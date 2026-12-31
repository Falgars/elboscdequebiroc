# El paisatge del cim: només canvia l'arbre del Biel, que passa a ser un cirerer d'arboç (esbós, 31-12-2026)
import random,math
from playwright.sync_api import sync_playwright
from PIL import Image
src=open('gen.py').read();ns={'random':random,'math':math,'R':random.Random(11)}
def tros(n):
    i=src.index('def '+n);L=src[i:].split('\n');o=[L[0]]
    for l in L[1:]:
        if l and not l.startswith(' '):break
        o.append(l)
    return '\n'.join(o)
for f in('fulla','flors','fruit'):exec(tros(f),ns)
fulla,flors,fruit=ns['fulla'],ns['flors'],ns['fruit'];R=random.Random(11)
up='M372 540C352 500 362 470 346 440C330 410 350 380 336 350C326 330 336 312 330 296';lf='M372 540C340 530 312 518 290 522C270 526 258 514 244 512'
t='<g>'
for d,w in((up,26),(lf,23)):t+=f'<path d="{d}" stroke="#7a3f27" stroke-width="{w}" fill="none" stroke-linecap="round"/><path d="{d}" stroke="#9a5636" stroke-width="{w-11}" fill="none" stroke-linecap="round"/>'
t+='<g stroke="#7a3f27" stroke-width="7" fill="none" stroke-linecap="round"><path d="M346 440q-18-10-24-28"/><path d="M336 352q16-14 30-14"/><path d="M334 330q-14-14-26-18"/><path d="M290 522q-6-18-20-22"/></g>'
t+='<g stroke="#c47a52" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".85"><path d="M352 462q6 18 5 34M341 392q-3 16 3 30M350 440q5 12 6 22M338 362q5 10 3 20M330 526q-14-7-28-6M282 520q-10 1-18-3M352 530q-8-1-14-5"/></g>'
def mata(bl,n,s):
    o=''.join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="#1f4a2c"/>' for x,y,a,b in bl);L=[]
    for x,y,a,b in bl:
        for _ in range(n):
            r=math.sqrt(R.random());g=R.random()*6.283;L.append((x+a*r*math.cos(g),y+b*r*math.sin(g)))
    L.sort(key=lambda p:p[1])
    return o+''.join(fulla(x,y,R.uniform(-150,150),R.uniform(.85,1.2)*s,R.choice(['#2f6b3a','#3b7d43','#27592f','#4a8f4c'])) for x,y in L)
t+=mata([(332,282,38,32),(306,304,26,22),(354,312,28,34),(330,322,26,18)],52,1.25)
for x,y,a in((322,410,-20),(320,408,-70),(325,414,30),(318,404,-45),(268,500,-60),(270,499,-15),(266,503,-100),(242,512,-80),(244,508,-35),(243,516,-125)):t+=fulla(x,y,a,1.25,R.choice(['#2f6b3a','#3b7d43','#4a8f4c']))
for x,y in((318,276),(352,292),(326,316)):t+=f'<g transform="translate({x} {y}) scale(1.200) translate({-x} {-y})">'+flors(x,y)+'</g>'
for x,y,c in((336,264,'#d9341f'),(300,300,'#e8702a'),(338,298,'#d9341f'),(356,324,'#e8702a'),(312,322,'#d9341f'),(348,344,'#d9341f')):t+=fruit(x,y,c)
t+=fruit(258,513,'#d9341f')+'</g>'
open('branca-cim.svg','w').write(t)
o=[]
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,service_workers='block')
    c.add_init_script("for(const k of ['porta-lluna','guia-auto','video-vist','guia-vista','guia-voc','guia-com','guia-gram','guia-rep'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='A';localStorage['quebiroc-nivell']='4'")
    m=open('../../mon4.js').read();i=m.index('<path d="M372 540 C352');j=m.index('<g transform="translate(318 494)')
    for k,x in enumerate((m,m[:i]+t+m[j:])):
        g=c.new_page();g.route('**/mon4.js*',lambda r,q,x=x:r.fulfill(body=x,content_type='text/javascript'));g.goto('http://localhost:8123/paisatge.html');g.wait_for_timeout(2500);g.screenshot(path=f'/tmp/c{k}.png');o.append(Image.open(f'/tmp/c{k}.png'))
w,h=o[0].size;O=Image.new('RGB',(w*2+40,h),'#fffaf0');O.paste(o[0],(0,0));O.paste(o[1],(w+40,0));O.save('Cim del Biel abans i ara.png')
