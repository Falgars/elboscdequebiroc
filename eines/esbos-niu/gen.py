# El foc de camp del cim amb un cirerer d'arboç i el niu del Biel al peu (esbós, 31-12-2026)
import random,math
from playwright.sync_api import sync_playwright
from PIL import Image
R=random.Random(7)
def fulla(x,y,a,s,c):
    return f'<path transform="translate({x:.1f} {y:.1f}) rotate({a:.0f}) scale({s:.2f})" d="M0 0Q4-6 0-16Q-1-18-2-16Q-7-6 0 0z" fill="{c}"/>'
blobs=[(48,205,58,46),(12,240,44,40),(92,238,46,36),(50,160,46,36),(20,190,40,36),(88,192,38,32)]
t='<g>'
# troncs: diversos, prims, escorça vermellosa
t+='<g fill="none" stroke-linecap="round"><path d="M44 408Q34 350 46 300Q54 262 44 214" stroke="#8a4a2e" stroke-width="19"/><path d="M42 372Q20 330 14 250" stroke="#7a3f27" stroke-width="11"/><path d="M46 340Q66 300 90 242" stroke="#7a3f27" stroke-width="10"/><path d="M38 392Q32 350 42 305M50 330Q56 300 52 268M20 312Q14 290 15 268M66 306Q76 288 84 266" stroke="#b56a45" stroke-width="2.500"/></g>'
# copa
for x,y,a,b in blobs:t+=f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="#1f4a2c"/>'
L=[]
for x,y,a,b in blobs:
    for _ in range(62):
        r=math.sqrt(R.random());g=R.random()*6.283;L.append((x+a*r*math.cos(g),y+b*r*math.sin(g)))
L.sort(key=lambda p:p[1])
for x,y in L:t+=fulla(x,y,R.uniform(-150,150),R.uniform(.85,1.2),R.choice(['#2f6b3a','#3b7d43','#27592f','#4a8f4c']))
def flors(x,y):
    return f'<path d="M{x} {y-7}V{y}" stroke="#6b8a4a" stroke-width="1.200"/>'+''.join(f'<path d="M{x+dx-2.6} {y+dy}q-1.500 6 1.300 7h2.600q2.800-1 1.300-7q-2.600-2.500-5.200 0z" fill="#fff7ea" stroke="#d8cdb0" stroke-width=".6"/>' for dx,dy in((-6,0),(0,3),(6,0)))
for x,y in((24,166),(76,176),(6,222),(52,206),(100,224)):t+=flors(x,y)
def fruit(x,y,c):
    return f'<path d="M{x} {y-11}v6" stroke="#6b8a4a" stroke-width="1.400"/><circle cx="{x}" cy="{y}" r="6.800" fill="{c}" stroke="#7d1f12" stroke-width="1"/><g fill="#fff" opacity=".4">'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r=".8"/>' for dx,dy in((-3,-2),(0,-4),(3,-1),(-1,1),(2,3),(-3,3)))+'</g>'
for x,y,c in((40,150,'#d9341f'),(62,150,'#e8702a'),(12,196,'#d9341f'),(36,236,'#e8702a'),(70,226,'#d9341f'),(110,246,'#d9341f'),(90,206,'#e8702a'),(20,258,'#d9341f'),(84,258,'#e8702a')):t+=fruit(x,y,c)
# peu: arrels, forat, niu
t+='<path d="M12 425Q25 404 29 376Q32 352 34.500 330L54 328Q53 352 59 376Q64 404 84 425Q62 418 46 422Q30 418 12 425z" fill="#8a4a2e"/><path d="M20 418Q30 402 32 384M75 418Q62 404 58 384" stroke="#b56a45" stroke-width="2.500" fill="none"/>'
t+='<path d="M26 419Q22 384 45 383Q68 385 65 419Q46 427 26 419z" fill="#2a160e"/>'
t+='<path d="M27 409Q28 424 45 424Q63 424 64 409Q46 402 27 409z" fill="#6f7f3a"/><ellipse cx="45.500" cy="409" rx="18.500" ry="5.500" fill="#8a7440"/><ellipse cx="45.500" cy="409.500" rx="13" ry="3.600" fill="#3d2a18"/>'
for i in range(26):
    x=R.uniform(27,60);y=R.uniform(411,421);t+=f'<path d="M{x:.1f} {y:.1f}q{R.uniform(2,5):.1f} {R.uniform(-3,3):.1f} {R.uniform(6,9):.1f} {R.uniform(-2,2):.1f}" stroke="{R.choice(["#9bb04e","#4f6a2c","#b9a164","#86a03f"])}" stroke-width="1.300" fill="none" stroke-linecap="round"/>'
for i in range(9):
    x=31+i*3.6;t+=f'<path d="M{x:.1f} {407+(i%3)}q3-3 7 0" stroke="#d3bd80" stroke-width="1" fill="none"/>'
# fulles seques i falgueres que l'amaguen
for x,y,a,c in((14,428,80,'#a8622c'),(30,431,-60,'#8a4f24'),(52,431,70,'#c07a35'),(70,430,-85,'#a8622c'),(82,427,60,'#7a4420'),(6,424,40,'#c07a35')):t+=fulla(x,y,a,1.05,c)
def falg(x,y,a,n=9):
    s=f'<g transform="translate({x} {y}) rotate({a})"><path d="M0 0Q3-20 0-42" stroke="#5f9a4a" stroke-width="1.600" fill="none"/>'
    for i in range(n):
        h=-6-i*4;w=11*(1-i/(n+1));s+=f'<path d="M1 {h}q{w*.5:.1f}-5 {w:.1f}-4q-{w*.3:.1f} 5-{w:.1f} 4M1 {h}q-{w*.5:.1f}-5-{w:.1f}-4q{w*.3:.1f} 5 {w:.1f} 4" fill="#4f8a3f"/>'
    return s+'</g>'
t+=falg(12,424,-24)+falg(4,428,-6)+falg(77,424,30,7)+falg(70,427,12,6)+'</g>'
open('arbre.svg','w').write(t)
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':693},device_scale_factor=3,service_workers='block')
    c.add_init_script("for(const k of ['porta-lluna','guia-auto','video-vist'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='A';localStorage['quebiroc-nivell']='4'")
    g=c.new_page();g.goto('http://localhost:8123/foguera.html');g.evaluate("t=>document.getElementById('fons').insertAdjacentHTML('beforeend',t)",t);g.wait_for_timeout(1200);g.screenshot(path='/tmp/niu.png')
a=Image.open('/tmp/niu.png');k=a.width/360;z=a.crop([int(v*k) for v in(0,345,130,445)]);z=z.resize((a.width,int(z.height*a.width/z.width)))
o=Image.new('RGB',(a.width*2+40,a.height),'#fffaf0');o.paste(a,(0,0));o.paste(z,(a.width+40,(a.height-z.height)//2));o.save('Foc del cim amb el niu.png')
