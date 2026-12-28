from playwright.sync_api import sync_playwright
import re
L=open('/home/claude/elboscdequebiroc/index.html').read().split('\n')
l=[x for x in L if 'Un estel, una flor, una pedra' in x][0]
E,F,P,G,C=re.findall(r'<svg.*?</svg>',l)
def put(s,x,y,w,h=None,r=0):
    h=h or w
    return f'<g transform="rotate({r} {x} {y})">'+s.replace('<svg ',f'<svg x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" ',1)+'</g>'
def dau(x,y,s,r=0):
    pip=lambda cx,cy,m,c='#3a2a1c',q=5: f'<ellipse cx="{cx}" cy="{cy}" rx="{q}" ry="{q}" transform="{m}" fill="{c}"/>'
    T='matrix(.866 .5 -.866 .5 0 -40)';Lf='matrix(.866 .5 0 1 -34.6 -20)';R='matrix(.866 -.5 0 1 0 0)'
    g=f'<ellipse cx="0" cy="40" rx="40" ry="9" fill="#0b2a17" opacity=".35"/><g stroke-linejoin="round" stroke-width="7"><path d="M0-40L34.6-20 0 0-34.6-20Z" fill="#fffaf0" stroke="#fffaf0"/><path d="M-34.6-20L0 0V40L-34.6 20Z" fill="#f3dfb8" stroke="#f3dfb8"/><path d="M34.6-20L0 0V40L34.6 20Z" fill="#dcbf8b" stroke="#dcbf8b"/></g>'
    g+=pip(20,20,T,'#e2572b',7.5)
    g+=''.join(pip(a,b,Lf) for a,b in((10,10),(30,30),(20,20)))
    g+=''.join(pip(a,b,R) for a,b in((10,10),(30,10),(10,30),(30,30)))
    return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{g}</g>'
arb=lambda x,y,s,c1='#1f5f38',c2='#2f7d49':f'<g transform="translate({x} {y}) scale({s})"><rect x="-4" y="-6" width="8" height="18" rx="2" fill="#6b4526"/><circle cx="-12" cy="-18" r="14" fill="{c1}"/><circle cx="12" cy="-18" r="14" fill="{c1}"/><circle cy="-30" r="17" fill="{c2}"/></g>'
S1=f'''<svg viewBox="0 0 316 138" width="316" height="138" style="display:block"><defs><linearGradient id="q1" x2="0" y2="1"><stop offset="0" stop-color="#1d2c5a"/><stop offset="1" stop-color="#6d8fc0"/></linearGradient><linearGradient id="q2" x2="0" y2="1"><stop offset="0" stop-color="#f7dfa4"/><stop offset="1" stop-color="#e2b766"/></linearGradient></defs>
<rect width="316" height="138" fill="url(#q1)"/><circle cx="42" cy="28" r="24" fill="#fff3c9" opacity=".18"/><circle cx="42" cy="28" r="14" fill="#fff3c9"/>
<g fill="#fff3c9"><circle cx="96" cy="16" r="1.6"/><circle cx="216" cy="18" r="1.5"/><circle cx="296" cy="30" r="1.5"/><circle cx="12" cy="56" r="1.3"/></g>
<path d="M0 74Q50 38 110 66T220 54T316 62V138H0Z" fill="#2c6247"/><path d="M0 92Q70 66 150 82T316 78V138H0Z" fill="#3f8a4f"/>
{arb(22,92,.75)}{arb(54,84,.6)}{arb(205,80,.55)}{arb(184,84,.7)}
<g transform="translate(262 58)"><path d="M-24 4L0-20 24 4Z" fill="#7a3f1d"/><rect x="-18" y="3" width="36" height="24" fill="#a8682f"/><rect x="-4" y="11" width="10" height="16" rx="1.5" fill="#5a3014"/><rect x="-14" y="9" width="8" height="8" fill="#ffd84a"/><rect x="11" y="-17" width="6" height="12" fill="#6b3a1c"/></g>
<path d="M262 86C262 96 196 92 176 99S236 114 186 124 70 126 40 138H146C190 130 262 130 262 116S208 106 220 101 284 98 272 86Z" fill="url(#q2)"/>
{arb(300,100,1)}
{put(E,172,34,42)}{put(F,34,116,30)}{put(P,282,124,38,38)}{put(G,300,70,24)}
{dau(116,92,.98,-7)}</svg>'''
fold=lambda x,y,r,c,d,ic:f'<g transform="translate({x} {y}) rotate({r})"><path d="M-40-26a6 6 0 0 1 6-6h20l8 9h40a6 6 0 0 1 6 6v43a6 6 0 0 1-6 6h-68a6 6 0 0 1-6-6z" fill="{d}"/><path d="M-40-10h80v36a6 6 0 0 1-6 6h-68a6 6 0 0 1-6-6z" fill="{c}"/>{ic}</g>'
W='fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"'
fork=f'<path d="M-20 6h40q-2 18-13 18h-14Q-18 24-20 6Z" fill="#fff"/><path d="M-9-1q-4-4 0-8M1-1q-4-4 0-8M11-1q-4-4 0-8" {W}/>'
cor=f'<path d="M0 23C-22 8-14-6-6-4q5 1 6 6 1-5 6-6C14-6 22 8 0 23Z" fill="#fff"/>'
mal=f'<path d="M-18 4h36v20h-36zM-7 4v-6h14v6M-18 13h36" {W}/>'
S2=f'''<svg viewBox="0 0 316 138" width="316" height="138" style="display:block"><rect width="316" height="138" fill="#f3d9a0"/><path d="M0 106Q80 88 160 102T316 96V138H0Z" fill="#dcb571"/>

{fold(72,76,-9,'#3f9a57','#2b7240',cor)}{fold(244,76,9,'#5a88b8','#3d6690',mal)}<g transform="translate(158 68) scale(1.18)">{fold(0,0,0,'#f08a2c','#c4651a',fork)}</g></svg>'''
tat=lambda x,y,s:f'<g opacity=".92">{dau(x,y,s,-7)}</g><g transform="translate({x} {y}) scale({s})"><path d="M-46 42L46-42" stroke="#fff6e2" stroke-width="17" stroke-linecap="round"/><path d="M-46 42L46-42" stroke="#c8321f" stroke-width="10" stroke-linecap="round"/></g>'
base='<svg viewBox="0 0 316 138" width="316" height="138" style="display:block"><rect width="316" height="138" fill="#f3d9a0"/><path d="M0 106Q80 88 160 102T316 96V138H0Z" fill="#dcb571"/>'
S2A=base+f'{fold(72,74,-9,"#3f9a57","#2b7240",cor)}{fold(244,74,9,"#5a88b8","#3d6690",mal)}<g transform="translate(158 70) scale(1.22)">{fold(0,0,0,"#f08a2c","#c4651a",fork)}</g></svg>'
S2B=base+f'{fold(150,72,-7,"#3f9a57","#2b7240",cor)}{fold(262,72,8,"#5a88b8","#3d6690",mal)}<g transform="translate(206 70) scale(1.12)">{fold(0,0,0,"#f08a2c","#c4651a",fork)}</g>'+tat(56,72,.9)+'</svg>'
card=lambda s,bg,sh,col,a,L,lb:f'<div style="width:316px;border-radius:26px;overflow:hidden;background:{bg};box-shadow:0 6px 0 {sh};color:{col};flex:none">{s}<div style="height:62px;display:flex;align-items:center;justify-content:center;gap:14px;font:800 28px/1.1 Quicksand,sans-serif"><span style="width:46px;height:46px;border-radius:50%;flex:none;background:{lb};color:{bg};display:grid;place-items:center;font-size:30px">{L}</span>{a}</div></div>'
H=lambda s:'<p style="font-size:29px;margin-bottom:-4px">Com vols aprendre?</p>'+card(S1,'#23703f','#154a29','#fff','Seguir el camí','A','#ffd84a')+'<div style="height:0;margin:-8px 0"></div>'+card(s,'#fff6e2','#b98a3c','#4a2c0a','Triar el tema','B','#b5541a')
open('/tmp/t/cami.svg','w').write(S1.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ',1))
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,s2 in (("AB",S2A),):
     h=H(s2); g=b.new_context(viewport={'width':360,'height':640},device_scale_factor=2,service_workers='block').new_page()
     g.add_init_script("localStorage['quebiroc-porta-lluna']='1'")
     g.goto('http://localhost:8123/paisatge.html'); g.wait_for_timeout(1800)
     g.evaluate("h=>{const s=[...document.querySelectorAll('.qg .sl')].pop(),n=s.cloneNode();n.style.gap='18px';n.innerHTML=h;s.after(n);const d=document.querySelector('.qdots');d.insertAdjacentHTML('beforeend','<i></i>');document.querySelector('.qsom').style.display='none';document.querySelector('.qg .qsl').scrollTo(99999,0)}",h)
     g.wait_for_timeout(500); g.evaluate("document.querySelectorAll('.qdots i').forEach((x,i,a)=>x.classList.toggle('on',i===a.length-1))"); g.screenshot(path='/tmp/t/dc_'+n+'.png')
