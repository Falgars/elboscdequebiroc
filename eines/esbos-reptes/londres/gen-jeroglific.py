import json,base64,re
from playwright.sync_api import sync_playwright
A='../../../';J=json.loads(open(A+'reptes-dib.js').read().split('window.RDIB = ')[1].rstrip().rstrip(';'))
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.goto('http://localhost:8123/avis.html');g.add_script_tag(url='/simbols.js');g.add_script_tag(url='/espurnes.js');gl,mo=g.evaluate("[ESP.GLA,ESP.COIN]")
H=open('plantilla-jeroglific.html').read()
for k,v in {'@@FONT':base64.b64encode(open(A+'lletres/Quicksand.ttf','rb').read()).decode(),'@@DEFS':J['defs'],'@@QUERALT':J['queralt'],'@@ESTELS':J['estels'],'@@GLA':json.dumps(gl),'@@MON':json.dumps(mo)}.items():H=H.replace(k,v)
assert '@@' not in H;open('jeroglific.html','w').write(H)
