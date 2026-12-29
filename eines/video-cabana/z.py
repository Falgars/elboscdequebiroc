import io,base64
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.goto('file:///home/claude/pv/r.html');g.evaluate("ini()");o=Image.new('RGB',(5*450,500))
    for i,(v,t) in enumerate(((42,29.6),(42,31.0),(42,31.9),(45,31.9),(41,33.2))):
        m=Image.open(io.BytesIO(base64.b64decode(g.evaluate("([v,t])=>fes2(v,t)",[v,t]).split(',')[1])));o.paste(m.crop((40,860,540,1230)).resize((450,333)),(i*450,0))
    o.save('z.png')
