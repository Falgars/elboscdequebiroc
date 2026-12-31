import json,base64,re
from playwright.sync_api import sync_playwright
A='../../../';J=json.loads(open(A+'reptes-dib.js').read().split('window.RDIB = ')[1].rstrip().rstrip(';'))
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.goto('http://localhost:8123/avis.html');g.add_script_tag(url='/simbols.js');g.add_script_tag(url='/espurnes.js');gl,mo=g.evaluate("[ESP.GLA,ESP.COIN]")
DIB='<svg viewBox="0 0 200 150" aria-hidden="true"><rect width="200" height="150" fill="#d9cdb8"/><path d="M0 0h200v24H0z" fill="#6d5a48"/><path d="M0 24C40 -6 160 -6 200 24" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M0 116h200v34H0z" fill="#5b5550"/><path d="M0 124h200" stroke="#ffd45e" stroke-width="5"/><path d="M30 118V46Q30 20 58 20H142Q170 20 170 46V118z" fill="#e9e6e0" stroke="#3a3530" stroke-width="3"/><path d="M30 96h140v22H30z" fill="#d63c2c" stroke="#3a3530" stroke-width="3"/><path d="M40 82V50Q40 34 56 34H78V82z M122 82V34h22q16 0 16 16V82z" fill="#bfe0ef" stroke="#3a3530" stroke-width="3"/><path d="M84 92V34h32v58z" fill="#d63c2c" stroke="#3a3530" stroke-width="3"/><rect x="90" y="42" width="20" height="24" rx="3" fill="#bfe0ef" stroke="#3a3530" stroke-width="2"/><circle cx="48" cy="107" r="6" fill="#ffe9a8" stroke="#3a3530" stroke-width="2"/><circle cx="152" cy="107" r="6" fill="#ffe9a8" stroke="#3a3530" stroke-width="2"/></svg>'
H=open('plantilla-pistes.html').read()
for k,v in {'@@FONT':base64.b64encode(open(A+'lletres/Quicksand.ttf','rb').read()).decode(),'@@DEFS':J['defs'],'@@QUERALT':J['queralt'],'@@ESTELS':J['estels'],'@@DIB':DIB,'@@GLA':json.dumps(gl),'@@MON':json.dumps(mo)}.items():H=H.replace(k,v)
assert '@@' not in H;open('pistes.html','w').write(H)
