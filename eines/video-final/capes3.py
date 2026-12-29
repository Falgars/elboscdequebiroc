# separa la imatge final en capes per animar-la
import re,json,base64,io,random
from playwright.sync_api import sync_playwright
s=open('final2.py').read().replace("else: raise SystemExit(f'no hi caben: {len(P)} de {n}')","else: P=[]")
def r(a,b):
    global s
    assert a in s,a; s=s.replace(a,b,1)
def sec(m,i):r(m,f"a('</g><g id=\"{i}\">')\n"+m)
r("a(f'''<svg","a('');a(f'''<svg")
r("for _ in range(110)","a('<g id=\"cel0\">')\nfor _ in range(110)")
r('<rect width="{W}" height="400" fill="url(#cel)"/>\'\'\')','\'\'\');a(f\'<g id="celf"><rect width="{W}" height="400" fill="url(#cel)"/></g>\')')
r('    if math.hypot(x-MX,y-MY)<50','    if 99<y<240:return\n    if math.hypot(x-MX,y-MY)<48');r('E=pois(50,ge,lambda p,q:30)','E=pois(50,ge,lambda p,q:21)');r('R.uniform(8.5,11.5)','R.uniform(7.8,9.8)');sec("# --- 50 estels","estels");sec("a('<path d=\"M0 352","terra");sec("# --- 50 hepàtiques","flors");sec("# --- foguera i amics","foc")
r("FY-62<y<FY+58","FY-62<y<FY+84")
# porta: fora el fons obert i la fulla (es dibuixen a part)
r('<rect x="{CX-13}" y="{BY-52}" width="26" height="52" rx="3" fill="url(#dins)"/><path d="M{CX+13} {BY-52} l14 5 v52 l-14 -5Z" fill="#6b4020" stroke="#4a2b12"/><circle cx="{CX+24}" cy="{BY-20}" r="1.8" fill="#ffd84a"/>','')
r("a(f'<image href","a('</g><g id=\"amics\">')\na(f'<image href")
r("# --- cistell","a('</g><g id=\"cis\">')\n# --- cistell")
r("a(f'<g transform=\"translate({BX} {BYY})\"><path d=\"M-40 -5","a('</g><g id=\"cisf\">')\na(f'<g transform=\"translate({BX} {BYY})\"><path d=\"M-40 -5")
r("mon(BX+47","a('</g><g id=\"solt\">')\nmon(BX+47");r("a('</svg>')","a('</g></svg>')")
r("roure i 50 glans\n","roure i 50 glans\n")
s=s[:s.index("s=''.join(o)")]+'''
s=''.join(o);json.dump({'E':[[round(x,1),round(y,1)] for x,y in E],'S':[[round(x,1),round(y,1),round(kr(y),2)] for x,y in S_],'F':[[round(x,1),round(y,1),round(kf(y)*.82,2)] for x,y in FP]},open('pos3.json','w'))
'''
exec(compile(s,'x','exec'))
pos=json.load(open('pos3.json'));pos['G']=[[float(a),float(b),float(c)] for a,b,c in re.findall(r'class="gla" transform="translate\(([\d.]+) ([\d.]+)\) rotate\((-?\d+)\)',s)]
pos['E']=[[float(a),float(b),float(c),float(d)/2] for a,b,c,d in re.findall(r'class="estel" transform="translate\(([\d.]+) ([\d.]+)\) rotate\((-?\d+)\)"><circle r="([\d.]+)"',s)]
ci=s[s.index('<g id="cis">'):s.index('<g id="cisf">')];pos['M']=[[float(x) for x in q] for q in re.findall(r'class="moneda" transform="translate\(([\d.]+) ([\d.]+)\) rotate\((-?\d+)\) scale\(([\d.]+) ([\d.]+)\)',ci)]
print({k:len(v) for k,v in pos.items()});json.dump(pos,open('pos3.json','w'))
defs=s[s.index('<defs>'):s.index('</defs>')+7]
def el(c,sub=''):   # primer element d'una classe, sense la posició
    m=re.search(rf'<g class="{c}" transform="[^"]*">(.*?)</g>',s);return m.group(1)
IM={}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844},device_scale_factor=3);g.set_content('<style>html,body{margin:0;background:transparent}</style>'+s)
    def sh(ids,k,extra=''):
        g.evaluate("([ids])=>{document.querySelectorAll('svg>g[id]').forEach(e=>e.style.display=ids.includes(e.id)?'':'none');document.querySelectorAll('.gla,.pedra,.moneda,.flor,.estel').forEach(e=>e.style.display='none')}",[ids]);IM[k]=g.screenshot(omit_background=True)
    sh(['celf','cel0'],'cel');sh(['terra','foc','cis'],'terra');sh(['cisf'],'cisf');ga=b.new_page(viewport={'width':390,'height':844},device_scale_factor=12);ga.set_content('<style>html,body{margin:0;background:transparent}</style>'+s);g0=g;g=ga;sh(['terra','foc','cis'],'terra');IM['cab']=ga.screenshot(omit_background=True,clip={'x':90,'y':380,'width':150,'height':150});g=g0;g5=b.new_page(viewport={'width':390,'height':844},device_scale_factor=4.5);g5.set_content('<style>html,body{margin:0;background:transparent}</style>'+s);g=g5;sh(['terra','foc','cis'],'terra');g=g0
    q=b.new_page(device_scale_factor=8)
    def spr(k,inner,vb,w,h,sc=1):
        q.set_viewport_size({'width':w,'height':h});q.set_content(f'<style>html,body{{margin:0;background:transparent}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb}">{defs}{inner}</svg>');IM[k]=q.screenshot(omit_background=True)
    st=re.search(r'<g class="estel"[^>]*>(<circle[^>]*>)(<polygon[^>]*>)',s);rr=float(re.search(r' r="([\d.]+)"',st.group(1)).group(1))/2
    spr('estel',f'<g transform="scale({10/rr})">{st.group(2)}</g>','-14 -14 28 28',28,28);spr('gla',el('gla'),'-18 -20 36 40',36,40);spr('pedra',el('pedra'),'-11 -9 22 18',22,18)
    fl=el('flor');spr('flor',fl,'-20 -20 40 44',40,44);spr('moneda',el('moneda'),'0 0 100 100',50,50)
    A=json.load(open('/home/claude/pv/anim.json'))
    for k,(w,h) in {'QUERALT':(100,100),'BIEL':(100,100),'ROC':(130,70)}.items():spr(k,A[k][A[k].index('>')+1:A[k].rindex('</svg>')],f'0 0 {w} {h}',w,h)
    # els cinc llocs, plens
    C={'x':0,'y':69.03,'width':360,'height':624};U='http://localhost:8123/'
    c=b.new_context(viewport={'width':360,'height':785},device_scale_factor=1.5,service_workers='block').new_page()
    for n in range(1,6):
        c.goto(U);c.evaluate("n=>{const L=localStorage;L.clear();L['quebiroc-porta-lluna']='1';L['quebiroc-guia-auto']='1';L['quebiroc-nivell']=n;L['quebiroc-video-vist']='1'}",str(n));c.goto(U+'paisatge.html?demo=10,10,10,10');c.wait_for_timeout(300)
        c.add_style_tag(content='.tabbar,header,.qbtn,.monb,.portb,.htoast,.niv-cer{visibility:hidden!important}.niv-cer *{visibility:hidden!important}body>*:not(.app){visibility:hidden!important}');c.wait_for_timeout(4500);IM[f'L{n}']=c.screenshot(clip=C)
IM['PAU']=open('/dev/null','rb').read()
from PIL import Image
im=Image.open('/home/claude/pv/pauc.png').crop((120,920,250,1090));bb=io.BytesIO();im.save(bb,'PNG');IM['PAU']=bb.getvalue()
open('capes3.js','w').write('const POS='+json.dumps(pos)+',SRC='+json.dumps({k:'data:image/png;base64,'+base64.b64encode(v).decode() for k,v in IM.items()})+';')
o=Image.new('RGB',(5*200+3*220,480),'#555');x=0
for k in('L1','L2','L3','L4','L5','cel','terra','cisf'):i=Image.open(io.BytesIO(IM[k])).convert('RGBA').resize((200,346 if k[0]=='L' else 433));o.paste(i,(x,0),i);x+=205
o.save('capes3.png')
