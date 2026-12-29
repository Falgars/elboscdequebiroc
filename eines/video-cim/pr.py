import sys,base64,io,time
from playwright.sync_api import sync_playwright
from PIL import Image
v=int(sys.argv[1]);ts=[float(a) for a in sys.argv[2].split(',')]
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file:///home/claude/bv/r.html');g.evaluate("ini()")
    ims=[];t0=time.time()
    for t in ts:ims.append(Image.open(io.BytesIO(base64.b64decode(g.evaluate("([v,t])=>fes2(v,t)",[v,t]).split(',')[1]))))
    print(v,(time.time()-t0)/len(ts))
n=(len(ims)+1)//2 if len(ims)>6 else len(ims);rows=(len(ims)+n-1)//n;s=(300,520);o=Image.new('RGB',(n*306,rows*526))
for i,m in enumerate(ims):o.paste(m.resize(s),((i%n)*306,(i//n)*526))
o.save(f'p{v}.jpg',quality=88)
