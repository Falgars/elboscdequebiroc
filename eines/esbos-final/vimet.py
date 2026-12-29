import random
from playwright.sync_api import sync_playwright
R=random.Random(4);o=[];a=o.append
s2=open('final2.py').read()
FU='M50 76V64M50 66C42 68 37 63 40 57C33 56 32 48 38 45C34 39 39 32 45 34C46 27 54 27 55 34C61 32 66 39 62 45C68 48 67 56 60 57C63 63 58 68 50 66Z'
def mon(x,y,d,rot=0,q=.9):a(f'<g transform="translate({x:.1f} {y:.1f}) rotate({rot:.0f}) scale({d/100:.3f} {d*q/100:.3f}) translate(-50 -50)"><circle cx="50" cy="50" r="46" fill="url(#or)" stroke="#9a6204" stroke-width="6"/><circle cx="50" cy="50" r="35" fill="none" stroke="#8a5200" stroke-width="3" opacity=".5"/><path d="{FU}" fill="#c98a12" stroke="#8a5200" stroke-width="3" stroke-linejoin="round"/></g>')
a('<svg xmlns="http://www.w3.org/2000/svg" width="390" height="190" viewBox="0 0 390 190"><defs><radialGradient id="h"><stop offset="0" stop-color="#ffd884" stop-opacity=".7"/><stop offset="1" stop-color="#ffd884" stop-opacity="0"/></radialGradient><linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd84a"/><stop offset="1" stop-color="#e0a114"/></linearGradient></defs><rect width="390" height="190" fill="#2f7042"/>')
def caixa(cx,k):
    y0,y1,w=92,152,66
    a(f'<circle cx="{cx}" cy="95" r="98" fill="url(#h)"/><ellipse cx="{cx}" cy="{y1+2}" rx="80" ry="8" fill="#173f26" opacity=".6"/><path d="M{cx-w} {y0} L{cx-w+9} {y0-17} H{cx+w-9} L{cx+w} {y0}Z" fill="#4a2d12" stroke="#6b4320" stroke-width="5" stroke-linejoin="round"/>')
    if k=='m':
        for yy,hw,n in((64,20,3),(70,34,6),(77,45,8),(84,53,9),(92,56,9)):
            for q in range(n):mon(cx+(q-(n-1)/2)*(2*hw/(n-1))+R.uniform(-1.5,1.5),yy+R.uniform(-1.5,1.5),19,R.uniform(-30,30),R.uniform(.75,.95))
    else:
        x=cx-54
        for ww,hh,c,rot in((15,50,'#b5532f',0),(12,42,'#e0a030',0),(18,55,'#3f8a57',0),(13,46,'#7a4f2b',0),(16,51,'#4a7fb5',0),(12,40,'#d9772c',0),(17,48,'#5f7a35',9)):
            a(f'<g transform="translate({x} 104) rotate({rot})"><rect y="{-hh}" width="{ww}" height="{hh}" rx="2" fill="{c}" stroke="#2e1c0c" stroke-width="1.3"/><rect x="1" y="{-hh+7}" width="{ww-2}" height="3" fill="#ffe7ad" opacity=".85"/><rect x="1" y="{-hh+13}" width="{ww-2}" height="1.6" fill="#ffe7ad" opacity=".7"/></g>');x+=ww+1.2
    a(f'<path d="M{cx-w} {y0} H{cx+w} L{cx+w-5} {y1} H{cx-w+5}Z" fill="#8a5a2b" stroke="#5e3a18" stroke-width="2.5" stroke-linejoin="round"/>')
    for r in range(6):
        ww=w-2-r*.8;n=11
        for q in range(-1,n+1):
            x0=max(-ww,-ww+(q+(r%2)/2)*2*ww/n);x1=min(ww,-ww+(q+1+(r%2)/2)*2*ww/n)
            if x1-x0<3:continue
            a(f'<rect x="{cx+x0+.5:.1f}" y="{y0+6+r*8.8:.1f}" width="{x1-x0-1:.1f}" height="7.8" rx="3.4" fill="{"#d3a062" if (q+r)%2 else "#b98447"}" stroke="#7a4f24" stroke-width=".8"/>')
    a(f'<rect x="{cx-w-4}" y="{y0-4}" width="{2*w+8}" height="10" rx="5" fill="#6b4320"/><path d="M{cx-w} {y0+1} H{cx+w}" stroke="#deb173" stroke-width="6.5" stroke-dasharray="8 3" stroke-linecap="butt"/>')
    for s in(-1,1):a(f'<path d="M{cx+s*(w+1)} {y0+10} q{s*15} 3 {s*13} 15 q{-s*2} 9 {-s*14} 7" fill="none" stroke="#6b4320" stroke-width="7" stroke-linecap="round"/><path d="M{cx+s*(w+1)} {y0+10} q{s*15} 3 {s*13} 15 q{-s*2} 9 {-s*14} 7" fill="none" stroke="#cf9a58" stroke-width="3.6" stroke-linecap="round"/>')
caixa(98,'m');caixa(292,'l');a('</svg>')
open('vimet.svg','w').write(''.join(o))
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':390,'height':190},device_scale_factor=3);g.set_content('<body style="margin:0">'+''.join(o));g.screenshot(path='vimet-rectangular.png')
