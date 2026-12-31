# ESBOSSOS DE REPTES (31-12-2026): 4 propostes, no publicades. python3 gen.py -> A.png B.png C.png D.png totes.png
import random,sys
from playwright.sync_api import sync_playwright
from PIL import Image
W,H=390,564
def T(x,y,s,z=25,f='#4a2a00',a='middle',st=''):return f'<text x="{x}" y="{y}" font-family="Quicksand" font-weight="800" font-size="{z}" fill="{f}" text-anchor="{a}" {st}>{s}</text>'
def sign(cx,cy,s,w,z=25,rot=0):  # retol de fusta clara
    h=z*1.75;x=cx-w/2;y=cy-h/2
    return f'<g transform="rotate({rot} {cx} {cy})"><rect x="{x}" y="{y+4}" width="{w}" height="{h}" rx="11" fill="#6b3f1a"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="11" fill="url(#wood)" stroke="#8a5a2b" stroke-width="2"/><path d="M{x+14} {y+7}h{w*.4}M{x+w*.55} {y+h-7}h{w*.36}" stroke="#d9a75f" stroke-width="2" stroke-linecap="round"/>{T(cx,cy+z*.35,s,z)}</g>'
def env(x,y,k=1,r=0):return f'<g transform="translate({x} {y}) rotate({r}) scale({k})"><rect x="-28" y="-19" width="56" height="38" rx="4" fill="#fff8e6" stroke="#8a5a2b" stroke-width="3"/><path d="M-27 -17L0 4L27 -17" fill="none" stroke="#8a5a2b" stroke-width="3"/></g>'
def bustia(x,y,k=1,post=70):return f'<g transform="translate({x} {y}) scale({k})"><rect x="-5" y="20" width="10" height="{post}" fill="#6b3f1a"/><rect x="36" y="-44" width="6" height="36" fill="#7a1e25"/><path d="M42 -44h22v14h-22z" fill="#ffd166" stroke="#7a1e25" stroke-width="2"/>{env(-12,-28,.75,-10)}<path d="M-46 26V-2a24 24 0 0 1 24 -24H24a24 24 0 0 1 24 24V26z" fill="#e2542f" stroke="#7a1e25" stroke-width="4"/><path d="M-46 26V-2a24 24 0 0 1 48 0V26z" fill="#c23e20" stroke="#7a1e25" stroke-width="4"/><path d="M-34 2h24" stroke="#5a1418" stroke-width="5" stroke-linecap="round"/></g>'
LP='M100 8 C118 8 124 26 120 38 C136 28 156 34 154 54 C152 66 140 70 136 74 C154 70 172 80 168 100 C165 116 150 118 142 120 C160 122 172 136 164 154 C158 168 142 166 134 164 C144 178 140 196 122 198 C112 199 106 192 104 188 L104 222 L96 222 L96 188 C94 192 88 199 78 198 C60 196 56 178 66 164 C58 166 42 168 36 154 C28 136 40 122 58 120 C50 118 35 116 32 100 C28 80 46 70 64 74 C60 70 48 66 46 54 C44 34 64 28 80 38 C76 26 82 8 100 8Z'
def fulla(x,y,k,c,d,r=180,g=''):  # (x,y)=peu de la fulla
    return f'<g transform="translate({x} {y}) rotate({r}) scale({k}) translate(-100 -222)"><path d="{LP}" fill="{c}" stroke="{d}" stroke-width="5" stroke-linejoin="round"/><path d="M100 30V200M100 70L130 52M100 70L70 52M100 110L140 92M100 110L60 92M100 150L132 138M100 150L68 138" stroke="{d}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".45"/></g>'
FC=[('#6fae45','#3f7426'),('#f2b330','#a8740f'),('#e88232','#a34c12')]
def fulles(xs,y,k,dy=(0,8,0),rs=(192,178,166)):return ''.join(fulla(x,y+d,k,c[0],c[1],r) for x,d,c,r in zip(xs,dy,FC,rs))
def dau(x,y,s=34,r=-10):
    p=''.join(f'<circle cx="{a*s}" cy="{b*s}" r="{s*.09}" fill="#7a3a10"/>' for a,b in((-.25,-.25),(.25,.25),(0,0),(.25,-.25),(-.25,.25)))
    return f'<g transform="translate({x} {y}) rotate({r})"><rect x="{-s/2}" y="{-s/2}" width="{s}" height="{s}" rx="{s*.2}" fill="#fffaf0" stroke="#a34c12" stroke-width="2.5"/>{p}</g>'
def llibre(x,y,w,h,c,r=0):return f'<g transform="rotate({r} {x+w/2} {y+h})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2.5" fill="{c}" stroke="#3a220e" stroke-width="1.6"/><path d="M{x+1} {y+h*.2}h{w-2}M{x+1} {y+h*.27}h{w-2}" stroke="#fff3cf" stroke-width="1.6" opacity=".8"/></g>'
BC=['#d99a1b','#3e7d46','#c4573a','#2f7fd0','#e88232','#6e4522','#6a8f2a']
def cistell(x,y,k=1):
    b=''.join(llibre(-50+i*14.5,-60-(i*7%17),13,60,BC[i],[-7,-3,0,0,2,4,8][i]) for i in range(7))
    w=''.join(f'<path d="M-56 {j}H56" stroke="#8a5a2b" stroke-width="2" stroke-dasharray="11 5" stroke-dashoffset="{8*(i%2)}"/>' for i,j in enumerate(range(0,44,8)))
    return f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="0" cy="48" rx="66" ry="7" fill="#000" opacity=".18"/>{b}<path d="M-62 -10H62L55 46H-55z" fill="#d9a75f" stroke="#7a4f1c" stroke-width="3" stroke-linejoin="round"/>{w}<rect x="-66" y="-14" width="132" height="11" rx="5.5" fill="#c08a42" stroke="#7a4f1c" stroke-width="2.5"/></g>'
def cistell(x,y,k=1):  # el MATEIX cistell que a foguera.html
    q=open('../../foguera.html').read().split('<!-- el CISTELL amb llibres -->')[1].split('<g transform="translate(176 596)">')[1].split('</svg>')[0].rsplit('</g>',1)[0]
    return f'<g transform="translate({x} {y+20*k}) scale({k*1.4})">{q}</g>'
def queralt(x,y,s,flip=0):
    q=open('../../espurnes.js').read().split('ESP.QUERALT = `')[1].split('`')[0].split('>',1)[1].rsplit('</svg>',1)[0]
    return f'<g transform="translate({x} {y}) scale({-s if flip else s} {s}) translate(-50 -92)">{q}</g>'
def copa(cx,cy,k,night=0):
    a,b,c=('#24543a','#2f6b47','#3b7d52') if night else ('#3f7d3c','#549a48','#6db25a')
    B=[(-120,30,72),(120,30,72),(-70,-35,80),(70,-35,80),(0,-60,85),(0,30,90)];o=''
    for col,s,dx,dy in((a,1,0,0),(b,.86,-6,-10),(c,.55,-14,-24)):
        o+=''.join(f'<circle cx="{cx+(x+dx)*k}" cy="{cy+(y+dy)*k}" r="{r*s*k}" fill="{col}"/>' for x,y,r in B[:5 if s<.6 else 6])
    return o
def escorca(x0,x1,y0,y1,n,seed=1,op=.45):
    R=random.Random(seed);o=''
    for i in range(n):
        x=R.uniform(x0,x1);y=R.uniform(y0,y1-60);l=R.uniform(30,85)
        o+=f'<path d="M{x:.0f} {y:.0f}q{R.uniform(-5,5):.0f} {l/2:.0f} 0 {l:.0f}" stroke="#4d2c12" stroke-width="{R.uniform(2,4):.1f}" fill="none" stroke-linecap="round" opacity="{op}"/>'
    return o
def herba(y0,y1,n,col,seed=3):
    R=random.Random(seed);return ''.join(f'<path d="M{x:.0f} {y:.0f}l-3 -9M{x:.0f} {y:.0f}l1 -11M{x:.0f} {y:.0f}l5 -8" stroke="{col}" stroke-width="2" stroke-linecap="round"/>' for x,y in((R.uniform(5,385),R.uniform(y0,y1)) for _ in range(n)))
DEF='<defs><linearGradient id="wood" x2="0" y2="1"><stop stop-color="#ffe3ad"/><stop offset="1" stop-color="#efbf78"/></linearGradient><linearGradient id="tr"><stop stop-color="#5a3416"/><stop offset=".35" stop-color="#8f5c2e"/><stop offset=".7" stop-color="#7a4b23"/><stop offset="1" stop-color="#4d2c12"/></linearGradient><linearGradient id="dia" x2="0" y2="1"><stop stop-color="#cfeadf"/><stop offset="1" stop-color="#f6f0cf"/></linearGradient><linearGradient id="nit" x2="0" y2="1"><stop stop-color="#1b2752"/><stop offset="1" stop-color="#3f4a86"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffe08a" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc24d" stop-opacity=".4"/><stop offset="1" stop-color="#ffc24d" stop-opacity="0"/></radialGradient></defs>'
porta=lambda x,y,k=1:f'<g transform="translate({x} {y}) scale({k})"><path d="M-20 26V-6a20 20 0 0 1 40 0V26z" fill="#4a2a10" stroke="#2f1a08" stroke-width="4"/><path d="M-14 24V-5a14 14 0 0 1 28 0V24z" fill="#a8672f"/><path d="M-5 -17V24M5 -17V24" stroke="#6b3f1a" stroke-width="2"/><circle cx="9" cy="8" r="2.4" fill="#ffd166"/></g>'
# A: el roure sencer
def A():
    s=f'<rect width="{W}" height="{H}" fill="url(#dia)"/><path d="M0 330Q100 285 210 318T390 300V564H0z" fill="#a9cf8c"/><path d="M0 385Q190 345 390 385V564H0z" fill="#7db560"/><path d="M0 455Q190 420 390 455V564H0z" fill="#68a34f"/>'+herba(440,555,26,'#4f8a3c')
    s+=copa(195,95,1.18)
    s+='<path d="M158 150C166 260 162 370 128 440Q160 424 172 440Q196 420 220 440Q234 424 264 440C228 370 226 260 232 150z" fill="url(#tr)" stroke="#4d2c12" stroke-width="3"/>'+escorca(170,220,190,420,12)
    s+='<path d="M222 236Q290 214 384 196" stroke="#4d2c12" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M222 234Q290 212 384 194" stroke="#7f5128" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M170 240Q100 214 6 200" stroke="#4d2c12" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M170 238Q100 212 6 198" stroke="#7f5128" stroke-width="13" fill="none" stroke-linecap="round"/>'
    s+=''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="#549a48"/>' for x,y,q in((160,146,24),(195,138,28),(232,146,24)))
    s+=porta(195,205,1)
    s+=fulles((262,308,352),(216),.36,(4,-8,-16))
    s+=sign(285,320,'Seguim jugant',198,25)
    s+=bustia(62,322,1,95)+sign(88,434,'Repte del dia',168,23)
    s+=cistell(282,468,1.02)+sign(268,532,'Curiositats',176,26)
    s+=queralt(104,214,.82)
    return s
# B: de prop, tres retols clavats al tronc
def B():
    s=f'<rect width="{W}" height="{H}" fill="#bfe0b4"/><circle cx="20" cy="150" r="90" fill="#a5d097"/><circle cx="380" cy="260" r="110" fill="#a5d097"/><path d="M0 480Q190 450 390 480V564H0z" fill="#68a34f"/>'+herba(495,560,20,'#4f8a3c')
    s+='<path d="M62 -5C78 180 74 380 6 540Q60 508 96 536Q150 506 195 534Q240 506 296 536Q330 508 384 540C316 380 312 180 328 -5z" fill="url(#tr)" stroke="#4d2c12" stroke-width="4"/>'+escorca(86,304,10,510,46,5,.38)
    s+=copa(40,-14,.62)+copa(350,-14,.62)
    def r(y,t,ic,rot):
        c=(195,y);o=f'<g transform="rotate({rot} 195 {y})"><rect x="22" y="{y-51}" width="346" height="110" rx="20" fill="#5a3416"/><rect x="22" y="{y-57}" width="346" height="110" rx="20" fill="url(#wood)" stroke="#8a5a2b" stroke-width="3"/><path d="M40 {y-42}h120M210 {y+40}h130" stroke="#d9a75f" stroke-width="2.5" stroke-linecap="round"/><circle cx="37" cy="{y-2}" r="4.5" fill="#6b4a2a"/><circle cx="353" cy="{y-2}" r="4.5" fill="#6b4a2a"/>'
        ls=t.split('|');o+=''.join(T(163,y+8+(i-(len(ls)-1)/2)*34,l,31,a='start') for i,l in enumerate(ls));return o+ic+'</g>'
    s+=r(108,'Repte|del dia',env(103,108,1.35,-5),-1.2)
    s+=r(248,'Seguim|jugant',fulla(88,286,.3,*FC[0],-22)+fulla(120,286,.3,*FC[2],20)+dau(104,270,32),1.1)
    s+=r(388,'Curiositats',cistell(105,388,.76),-.8)
    s+=queralt(322,552,1.15,1)
    return s
# C: de nit, tres fanals
def C():
    R=random.Random(4)
    s=f'<rect width="{W}" height="{H}" fill="url(#nit)"/>'+''.join(f'<circle cx="{R.uniform(5,385):.0f}" cy="{R.uniform(5,330):.0f}" r="{R.uniform(.8,1.8):.1f}" fill="#fff3cf" opacity=".8"/>' for _ in range(40))
    s+='<circle cx="196" cy="168" r="33" fill="#fff" opacity=".12"/><circle cx="196" cy="168" r="22" fill="#fff3d0"/><path d="M0 400Q110 350 230 390T390 372V564H0z" fill="#2c5a45"/><path d="M0 465Q190 432 390 465V564H0z" fill="#38704f"/>'+herba(470,555,22,'#4f9068')
    s+='<path d="M292 60C296 240 290 380 250 474Q288 456 312 474Q340 454 400 474V60z" fill="url(#tr)" stroke="#2f1a08" stroke-width="3"/>'+escorca(306,384,130,460,14)
    s+='<path d="M330 118Q180 74 -8 92" stroke="#2f1a08" stroke-width="25" fill="none" stroke-linecap="round"/><path d="M330 115Q180 71 -8 89" stroke="#7a4b23" stroke-width="18" fill="none" stroke-linecap="round"/>'
    s+=copa(250,8,.95,1)+copa(60,2,.6,1)
    def f(x,y,top,ic,t,w):
        return f'<path d="M{x} {top}V{y-60}" stroke="#c9a66b" stroke-width="3"/><circle cx="{x}" cy="{y}" r="112" fill="url(#glow)"/><path d="M{x-16} {y-52}a16 16 0 0 1 32 0" fill="none" stroke="#3a220e" stroke-width="5"/><path d="M{x-46} {y-38}L{x-26} {y-54}H{x+26}L{x+46} {y-38}z" fill="#5a3416" stroke="#2f1a08" stroke-width="3" stroke-linejoin="round"/><rect x="{x-40}" y="{y-38}" width="80" height="78" rx="6" fill="#ffe9a8" stroke="#5a3416" stroke-width="6"/><rect x="{x-46}" y="{y+36}" width="92" height="11" rx="5" fill="#5a3416" stroke="#2f1a08" stroke-width="2"/>{ic}'+sign(x,y+72,t,w,24)
    s+=f(98,190,92,env(98,192,.95,-4),'Repte del dia',178)
    s+=f(276,268,108,fulla(264,300,.23,*FC[0],-22)+fulla(288,300,.23,*FC[2],20)+dau(276,284,24),'Seguim jugant',190)
    s+='<path d="M24 520V334Q24 306 62 306Q104 306 104 340" fill="none" stroke="#2f1a08" stroke-width="11" stroke-linecap="round"/><path d="M24 520V334Q24 306 62 306Q104 306 104 340" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>'
    s+=f(104,404,300,cistell(104,404,.56),'Curiositats',164).replace('M104 300V344','M0 0')
    s+='<path d="M0 0"/>'+queralt(276,530,1.25,1)
    return s
# D: tres finestres grans, cadascuna amb la seva escena
def D():
    s=f'<rect width="{W}" height="{H}" fill="#fff1d8"/>'
    def c(i,bg,sh,t,ic):
        y=14+i*181;return f'<clipPath id="k{i}"><rect x="16" y="{y}" width="358" height="162" rx="26"/></clipPath><rect x="16" y="{y+7}" width="358" height="162" rx="26" fill="{sh}"/><g clip-path="url(#k{i})"><rect x="16" y="{y}" width="358" height="162" fill="{bg}"/>{ic(y)}</g>'+t(y)
    tt=lambda l,f:lambda y:''.join(T(38,y+(74 if len(l)>1 else 92)+j*38,x,34,f,'start') for j,x in enumerate(l))
    s+=c(0,'#ffd257','#c98a0b',tt(['Repte','del dia'],'#4a2a00'),lambda y:f'<circle cx="300" cy="{y+70}" r="95" fill="#ffe28f"/><path d="M0 {y+142}Q200 {y+118} 390 {y+138}V{y+170}H0z" fill="#7db560"/>'+bustia(286,y+72,1.12,60))
    s+=c(1,'#f28c3a','#b85a18',tt(['Seguim','jugant'],'#3d1a00'),lambda y:f'<circle cx="300" cy="{y+70}" r="95" fill="#ffab63"/><path d="M190 {y+16}Q290 {y+4} 400 {y+24}" stroke="#6b3f1a" stroke-width="15" fill="none" stroke-linecap="round"/>'+fulla(222,y+20,.42,'#6fae45','#3f7426',188)+fulla(286,y+18,.46,'#f7c64a','#a8740f',179)+fulla(346,y+24,.42,'#c4482a','#7d2a14',170)+dau(262,y+128,44))
    s+=c(2,'#69a850','#3f7426',tt(['Curiositats'],'#fff'),lambda y:f'<circle cx="316" cy="{y+70}" r="95" fill="#86c06b"/><path d="M0 {y+142}Q200 {y+126} 390 {y+138}V{y+170}H0z" fill="#4f8a3c"/>'+cistell(300,y+100,.98)+'')
    return s
P={'A':A,'B':B,'C':C,'D':D}
HC={'A':'#4f7d3a','B':'#6b3f1a','C':'#1b2752','D':'#8a5a2b'}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,service_workers='block').new_page()
    g.goto('http://localhost:8123/index.html')
    g.evaluate("()=>{['porta-lluna','guia-auto','video-vist','guia-voc','guia-com','guia-gram','guia-rep','guia-vista'].forEach(k=>localStorage['quebiroc-'+k]='1');localStorage['quebiroc-tria']='A'}")
    im=[]
    for k,f in P.items():
        g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(700)
        g.evaluate("([s,c])=>{document.documentElement.style.setProperty('--c',c);document.querySelector('header').style.background=c;const m=document.querySelector('main');m.style.cssText='padding:0;max-width:none;display:block';m.innerHTML=s;document.body.style.overflow='hidden'}",[f'<svg viewBox="0 0 {W} {H}" style="display:block;width:390px;height:{H}px">{DEF}{f()}</svg>',HC[k]])
        g.wait_for_timeout(500);g.screenshot(path=k+'.png');im.append(Image.open(k+'.png').convert('RGB'))
    o=Image.new('RGB',(1640,1600),'#fff')
    for i,m in enumerate(im):o.paste(m.resize((390,780)),(10+(i%2)*400,10+(i//2)*790))
    o.crop((0,0,810,1590)).save('/tmp/totes.png')
