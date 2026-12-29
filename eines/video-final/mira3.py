import sys,io,base64,json,time
from playwright.sync_api import sync_playwright
from PIL import Image
T={71:[24.6,33.2,34.3,48,52,58,59,59.5],72:[36.6,38.6,43,46,49,51,55,58.5],73:[35.9,36.4,36.9,37.4,38,43.5,45,51]}
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.on('pageerror',lambda e:print(e));g.goto('file:///home/claude/fin/fi3.html');fw=g.evaluate("ini()");json.dump({"pop":g.evaluate("POP"),'fw':fw,'arr':g.evaluate("Object.fromEntries(Object.entries(PL).map(([k,v])=>[k,v.arr]))")},open('ev3.json','w'))
    vs=[int(a) for a in sys.argv[1].split(',')];o=Image.new('RGB',(8*230,len(vs)*494))
    for r,v in enumerate(vs):
        a=time.time()
        for i,t in enumerate(T[v]):o.paste(Image.open(io.BytesIO(base64.b64decode(g.evaluate("([v,t])=>fes(v,t)",[v,t])))).resize((226,490)),(i*230,r*494))
        print(v,(time.time()-a)/8)
    o.save('mira3.jpg',quality=90)
