import sys,io,base64,json,time
from playwright.sync_api import sync_playwright
from PIL import Image
T={61:[42.6,10,16,19.6,21,43.4,50.5,52],62:[5,6.5,9.5,11.2,17,19.2,20,31.2]}
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.on('pageerror',lambda e:print(e));g.goto('file:///home/claude/fin/fi2.html');fw=g.evaluate("ini()");json.dump({"pop":g.evaluate("POP"),'fw':fw,'arr':g.evaluate("Object.fromEntries(Object.entries(PL).map(([k,v])=>[k,v.arr]))")},open('ev2.json','w'))
    vs=[int(a) for a in sys.argv[1].split(',')];o=Image.new('RGB',(8*230,len(vs)*494))
    for r,v in enumerate(vs):
        a=time.time()
        for i,t in enumerate(T[v]):o.paste(Image.open(io.BytesIO(base64.b64decode(g.evaluate("([v,t])=>fes(v,t)",[v,t])))).resize((226,490)),(i*230,r*494))
        print(v,(time.time()-a)/8)
    o.save('mira2.jpg',quality=90)
