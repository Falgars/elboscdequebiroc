import sys,base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+__import__('os').path.abspath('v.html')+'');g.evaluate("load()")
    for v in map(int,sys.argv[1].split(',')):
        for i,t in enumerate([2.4,5,8,9.6,11.5,14,16.5,19,20.5,22.5,24.5,26,26.7,27.8,29,32]):
            d=g.evaluate("([v,t])=>fes(v,t)",[v,t]);open(f'p{v}_{i:02d}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
