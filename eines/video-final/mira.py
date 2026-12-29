import sys,io,base64,json,time
from playwright.sync_api import sync_playwright
from PIL import Image
T={51:[17,22.8,24,25.5,27,28.4,30,32],52:[3,5,9,15,22.8,24.5,26,28],53:[2.5,4.5,7.5,11,19.5,21,25,28],54:[2.3,3.9,5.6,20.6,23,25,27,29],55:[2.6,3.6,6.4,10,14,17.4,23,27]}
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.on('pageerror',lambda e:print(e));g.goto('file:///home/claude/fin/fi.html');fw=g.evaluate("ini()");json.dump({'fw':fw,'arr':g.evaluate("Object.fromEntries(Object.entries(PL).map(([k,v])=>[k,v.arr]))")},open('ev.json','w'))
    vs=[int(a) for a in sys.argv[1].split(',')];o=Image.new('RGB',(8*230,len(vs)*494))
    for r,v in enumerate(vs):
        a=time.time()
        for i,t in enumerate(T[v]):o.paste(Image.open(io.BytesIO(base64.b64decode(g.evaluate("([v,t])=>fes(v,t)",[v,t])))).resize((226,490)),(i*230,r*494))
        print(v,(time.time()-a)/8)
    o.save('mira.jpg',quality=90)
