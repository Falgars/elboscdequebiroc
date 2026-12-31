import json,base64
from playwright.sync_api import sync_playwright
A='../../';J=json.loads(open(A+'reptes-dib.js').read().split('window.RDIB = ')[1].rstrip().rstrip(';'))
S='stroke="#3a2412" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"'
ic=lambda x:f'<svg class="ic" viewBox="0 0 56 56">{x}</svg>'
I=dict(
 par=ic(f'<path d="M14 15L42 41M14 41L42 15" {S} fill="none"/><circle cx="13" cy="14" r="8" fill="#e88232" {S}/><circle cx="13" cy="42" r="8" fill="#5f9fd6" {S}/><rect x="35" y="6" width="16" height="16" rx="3" fill="#5f9fd6" {S}/><rect x="35" y="34" width="16" height="16" rx="3" fill="#e88232" {S}/>'),
 car=ic(f'<rect x="5" y="13" width="46" height="32" rx="4" fill="#fff8e6" {S}/><path d="M6 15L28 33L50 15" fill="none" {S}/><circle cx="28" cy="33" r="6" fill="#d63c2c" {S}/>'),
 ord=ic(f'<rect x="5" y="36" width="13" height="14" rx="2" fill="#ffd45e" {S}/><rect x="21.500" y="23" width="13" height="27" rx="2" fill="#e88232" {S}/><rect x="38" y="8" width="13" height="42" rx="2" fill="#4f9562" {S}/>'),
 que=ic(f'<rect x="8" y="5" width="40" height="46" rx="5" fill="#fff8e6" {S}/><path d="M20 21q0-9 8-9t8 8q0 5-5 7.500q-3 1.500-3 6.500" fill="none" stroke="#d96a1c" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="43" r="3.200" fill="#d96a1c"/>'),
 rel=ic(f'<path d="M23 4h10M28 4v7M44 13l4 4" {S} fill="none"/><circle cx="28" cy="31" r="20" fill="#fff8e6" {S}/><path d="M28 31V11A20 20 0 0 1 47.500 35z" fill="#e88232"/><circle cx="28" cy="31" r="20" fill="none" {S}/><path d="M28 31V17M28 31l8 5" {S} fill="none"/>'),
 tap=ic(f'<rect x="5" y="8" width="46" height="40" rx="4" fill="#bfe0ef" {S}/><circle cx="17" cy="19" r="5" fill="#ffd45e"/><path d="M6 46L22 28L34 46z" fill="#4f9562"/><path d="M28 9.500h21.500v37H28z" fill="#8a6a4a"/><path d="M28 28h22M39 9v37M28 9v38" stroke="#5c4128" stroke-width="2"/>'),
 jer=ic(f'<circle cx="13" cy="28" r="9" fill="#ffd45e" {S}/><path d="M28 23v10M23 28h10" {S}/><path d="M37 26q0-9 8-9t8 9q-1 3-3 3v10H40V29q-3 0-3-3z" fill="#d9a05c" {S}/>'))
F=[('Dilluns','Fes parelles','par','#f2b84b',1),('Dimarts','Una carta de…','car','#ec9a5a',2),('Dimecres','Posa-ho en ordre','ord','#9cc47c',0),('Dijous','Què soc?','que','#8fbfe0',3),('Divendres','Contrarellotge','rel','#f2b84b',0),('Dissabte','El dibuix tapat','tap','#ec9a5a',4),('Diumenge','El jeroglífic','jer','#9cc47c',1)]
def glan(ple):
    c=('#a9682f','#5c3a1e') if ple else ('#cfc8bb','#a39b8c')
    return f'<svg class="gl" viewBox="0 0 20 24"><path d="M3 9h14q0 9-7 13q-7-4-7-13z" fill="{c[0]}"/><path d="M1.500 9q0-6 8.500-6t8.500 6z" fill="{c[1]}"/><path d="M10 3V.8" stroke="{c[1]}" stroke-width="2"/></svg>'
def carp(d,n,i,c,k):
    av=''
    return f'<div class="c{av}" style="--c:{c}"><b class="d">{d}{" · avui" if av else ""}</b><div class="cos">{I[i]}<span>{n}</span><i>{glan(k>0)}{k}/{5 if av else 4}</i></div></div>'
cap=lambda t,s=0:f'<h1>{"<u>‹</u>" if s else ""}{t}</h1>'
fons=f'<svg class="f" viewBox="0 0 390 780" preserveAspectRatio="xMidYMax slice">{J["defs"]}<rect width="390" height="780" fill="url(#cap)"/>{J["estels"]}<path d="M0 734Q190 706 390 734V780H0z" fill="#4f9562"/></svg>'
ll='<div class="l">'+''.join(carp(*f) for f in F)+'</div>'
_g=glan
def glan(ple):return '<svg class="gl" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10" fill="'+('#2f9e44' if ple else '#cfc8bb')+'"/>'+('<path d="M6 11.500l3.500 3.500L16 7.500" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' if ple else '')+'</svg>'
lr='<div class="l">'+''.join(carp(*f) for f in F)+'</div>'
glan=_g
def sobre(t,ple,nou=0):return f'<div class="s{" nou" if nou else ""}"><svg viewBox="0 0 64 44"><rect x="2" y="2" width="60" height="40" rx="5" fill="#fff8e6" {S}/><path d="M3 5L32 26L61 5" fill="none" {S}/><circle cx="32" cy="26" r="6.500" fill="#d63c2c" {S}/></svg><span>{t}</span>{glan(ple)}</div>'
dins='<div class="l d2">'+''.join(sobre(f'{n} de desembre',p) for n,p in((24,1),(17,1),(10,1),(3,0)))+'</div>'
css='''*{box-sizing:border-box}body{margin:0;background:#fff;font:700 18px/1.1 Quicksand;color:#2a1a0e}.tot{display:flex;gap:22px;padding:14px;width:max-content}.t{text-align:center;font-size:21px;margin:0 0 9px}
.m{position:relative;width:360px;height:640px;border-radius:26px;overflow:hidden;background:#fbf1dc}.f{position:absolute;inset:0;width:100%;height:100%}h1{position:relative;margin:0;height:56px;display:flex;align-items:center;justify-content:center;font-size:24px}u{position:absolute;left:14px;width:40px;height:40px;border-radius:50%;background:#fff;color:#5c3510;text-decoration:none;font-size:30px;line-height:36px;text-align:center}.b h1{color:#fff}
.l{position:relative;height:576px;padding:0 12px;display:flex;flex-direction:column;gap:6px}.c{flex:1;display:flex;flex-direction:column}.d{align-self:flex-start;margin-left:4px;background:var(--c);padding:3px 14px 2px;border-radius:10px 10px 0 0;font-size:16px;filter:brightness(.93)}.cos{flex:1;background:var(--c);border-radius:0 13px 13px 13px;display:flex;align-items:center;gap:11px;padding:0 12px;font-size:20px;box-shadow:0 3px 0 rgba(50,25,5,.3)}.cos span{flex:1}.ic{width:44px;height:44px}.cos i,.s i{font-style:normal;display:flex;align-items:center;gap:5px;background:#fff8e6;border-radius:11px;padding:4px 8px;font-size:17px}.gl{width:19px;height:23px}.avui .cos{outline:4px solid #ffe27a;box-shadow:0 0 16px 5px rgba(255,220,100,.75)}
.d2{justify-content:flex-start;gap:16px;padding-top:14px}.s{display:flex;align-items:center;gap:14px;height:96px;border-radius:16px;background:#8fbfe0;padding:0 16px;font-size:21px;box-shadow:0 4px 0 rgba(50,25,5,.3)}.s>svg:first-child{width:70px}.s span{flex:1}.s .gl{width:28px;height:34px}.nou{outline:4px solid #ffe27a;box-shadow:0 0 16px 5px rgba(255,220,100,.75)}'''

glan=_g
def seg(x,rot,c):return f'<div class="sg" style="transform:rotate({rot}deg)">{x}</div>'
def sob(d,n,i,c,k,t):
    j=[f[0] for f in F].index(d);r=[-1.4,1.2,1,-1.1,-.9,1.3,0][j]
    cos,sol=(c,'#fff3d6') if t=='a' else ('#fff3d6',c)
    v='stroke="#7a5524" stroke-width="2.200" stroke-linejoin="round"'
    return f'<div class="e" style="transform:rotate({r}deg)"><svg class="v" viewBox="0 0 162 130" preserveAspectRatio="none"><rect x="1.500" y="1.500" width="159" height="127" rx="7" fill="{cos}" {v}/><path d="M3 3H159L88 60Q81 65 74 60z" fill="{sol}" {v}/></svg><div class="sg">{I[i]}</div><b>{d}</b><span>{n}</span><i>{k}/4</i></div>'
A1='<div class="l lb">'+''.join(sob(*f,'a') for f in F)+'</div>'
B1='<div class="l lb">'+''.join(sob(*f,'b') for f in F)+'</div>'
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.goto('http://localhost:8123/avis.html');g.add_script_tag(url='/simbols.js');g.add_script_tag(url='/espurnes.js');GL,MO=g.evaluate("[ESP.GLA,ESP.COIN]")
def full(t,p):return f'<div class="fu"><span>{t}</span><em>{["<u class=qd></u>",GL,MO][p]}</em></div>'
C1='<div class="ob"><svg viewBox="0 0 336 222" class="od"><path d="M4 70L168 4L332 70V220H4z" fill="#d9bf8c" stroke="#8a6a3a" stroke-width="3" stroke-linejoin="round"/></svg><div class="fs">'+''.join(full(f'{n} de desembre',p) for n,p in((24,0),(17,2),(10,1),(3,1)))+f'</div><svg viewBox="0 0 336 150" class="of"><path d="M4 4L150 80Q168 90 186 80L332 4V146H4z" fill="#fff3d6" stroke="#8a6a3a" stroke-width="3" stroke-linejoin="round"/><path d="M4 146L128 72M332 146L208 72" stroke="#e3cfa4" stroke-width="3"/></svg><div class="sg gr">{I["que"]}</div></div>'
css+='''.lb{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:10px 12px;padding-bottom:10px}.e{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:5px;filter:drop-shadow(0 4px 4px rgba(5,10,35,.45))}.e:last-child{grid-column:1/3;width:162px;justify-self:center}.v{position:absolute;inset:0;width:100%;height:100%}.sg{position:absolute;left:50%;top:7px;transform:translateX(-50%);background:#fff;border-radius:50%;width:54px;height:54px;display:grid;place-items:center;box-shadow:0 0 0 2px #7a5524}.sg .ic{width:36px;height:36px}.e b,.e span,.e i{position:relative}.e b{font-size:16px;color:#7a3208}.e span{font-size:18px;margin:2px 0 1px}.e i{font-style:normal;display:flex;align-items:center;gap:4px;font-size:15px}.e .gl{width:16px;height:19px}
.ob{position:absolute;left:12px;right:12px;top:66px;bottom:34px}.od,.of{position:absolute;left:0;bottom:0;width:100%}.od{bottom:4px}.fs{position:absolute;left:18px;right:18px;top:0;bottom:78px;display:flex;flex-direction:column;gap:9px}.fu{height:82px;background:#fff;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,.35);display:flex;align-items:center;padding:0 18px;font-size:22px}.fu span{flex:1}.fu .gl{width:28px;height:34px}.fu em{width:42px;height:42px;display:grid;place-items:center}.fu em svg{width:40px;height:40px}.fu .qd{position:static;width:32px;height:32px;border-radius:9px;background:#dcd7cd;border:2.500px solid #b9b2a4}.e i{font-size:17px}.gr{top:auto;bottom:10px}'''

Q='<svg class="qq" viewBox="-54 -88 92 90">'+J['queralt']+'</svg>'
q=lambda p:'<em class="qd2">'+["<u class=qd></u>",GL][p]+'</em>'
def nv(e,t,p,c):return f'<div class="nv {c}"><b>{e}</b><span>{t}</span>{q(p)}</div>'
P1=f'<div class="pa p1">{Q}<div class="gg">{I["car"]}</div><h2>Una carta de…</h2><h3>Londres</h3>{nv("🌱","Fàcil",0,"ve")}{nv("🌳","Difícil",0,"t")}</div>'
op=lambda *t:''.join(f'<div class="o">{x}</div>' for x in t)
P2=f'<div class="pa p2">{Q}<div class="tg"><b class="on">🌱 Fàcil</b><b>🌳 Difícil</b></div><h3>Soc una torre. A dalt tinc un rellotge molt gran.</h3>{op("la torre Eiffel","el Big Ben","la torre de Pisa","la torre de Collserola")}</div>'
P3='<div class="ob">'+''.join(f'<div class="fu f3"><span>{t}</span><b>🌱{q(a)}</b><b>🌳{q(d)}</b></div>' for t,a,d in (('29 des.',0,0),('22 des.',1,0),('15 des.',1,1),('8 des.',0,1)))+'</div>'
css+='''.pa{position:absolute;left:16px;right:16px;background:#fffaf0;border-radius:20px;box-shadow:0 6px 0 rgba(13,20,48,.4);padding:20px 16px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}.p1{top:128px}.p2{top:128px;gap:11px}.pa h2,.pa h3{margin:0}.pa h2{font-size:23px;color:#a34c12}.pa h3{font-size:31px}.p2 h3{font-size:22px;line-height:1.2}.qq{position:absolute;right:14px;top:-74px;width:80px;height:78px}.gg .ic{width:62px;height:62px}
.nv{width:100%;height:78px;border-radius:18px;display:flex;align-items:center;gap:14px;padding:0 16px;font-size:27px;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.28)}.nv.ve{background:#4f9a4a}.nv.t{background:#d9701f}.nv span{flex:1;text-align:left}.nv b{font-size:30px}.qd2{font-style:normal;width:36px;height:36px;display:grid;place-items:center}.qd2 svg{width:34px;height:34px}.qd2 .qd{position:static;width:28px;height:28px;border-radius:8px;background:#dcd7cd;border:2.500px solid #b9b2a4}
.tg{display:flex;gap:8px;background:#efe3c8;border-radius:16px;padding:5px;width:100%}.tg b{flex:1;padding:10px 0;border-radius:12px;font-size:18px;color:#76684f}.tg .on{background:#4f9a4a;color:#fff}.o{width:100%;background:#e88232;color:#fff;border-radius:15px;padding:13px;font-size:20px;box-shadow:0 4px 0 #a34c12}
.f3{height:88px;margin-bottom:13px;border-radius:14px;gap:10px;padding:0 12px!important}.f3 b{display:flex;align-items:center;gap:4px;background:#f3e8d0;border-radius:13px;padding:13px 7px 13px 9px;font-size:23px}'''
def cp(t):return cap(t,1)
H=f'<!DOCTYPE html><meta charset=utf-8><style>@font-face{{font-family:Quicksand;font-weight:300 700;src:url(data:font/ttf;base64,{base64.b64encode(open(A+"lletres/Quicksand.ttf","rb").read()).decode()})}}{css}</style><div class="tot">'+''.join(f'<div><p class="t">{t}</p><div class="m b">{fons}{h}{x}</div></div>' for t,h,x in(('1 · Quan s’obre la carta',cp('Dimarts'),P1),('2 · Dins del joc, a dalt',cp('Londres'),P2),('3 · Al costat de cada data',cp('Una carta de…'),P3)))+'</div>'
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':1160,'height':720},device_scale_factor=2);g.set_content(H);g.wait_for_timeout(500);g.locator('.tot').screenshot(path='Repte nivells.png')
