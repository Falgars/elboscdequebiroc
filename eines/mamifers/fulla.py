# Fa «Mamífers.png»: els 60 dibuixos de mamhab-data.js, per temes (31-12-2026). Des de l'arrel: python3 eines/mamifers/fulla.py
from playwright.sync_api import sync_playwright
import os
R=os.getcwd()
with sync_playwright() as p:
  g=p.chromium.launch().new_context(viewport={'width':540,'height':800},device_scale_factor=2).new_page()
  g.set_content('<body></body>');g.evaluate("window.MAMHAB_TOT=1");g.add_script_tag(path=R+'/mamhab-data.js')
  g.evaluate("""()=>{const T={granja:'De casa i de granja',bosc:'Del bosc i la muntanya',selva:'De la selva',sabana:'De la sabana',gel:'Del mar i del gel',desert:'Del desert'};
  document.body.style.cssText='margin:0;background:#fffaf0;color:#2a1a0e;font:700 14px Quicksand,sans-serif;padding:8px 10px 14px';
  document.body.innerHTML=Object.entries(MAMHAB).map(([n,L])=>`<h2 style="margin:14px 4px 6px;font-size:21px;color:#a34c12">${T[n]}</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px 6px">${L.map(k=>`<div style="text-align:center;background:#fff;border-radius:14px;padding:5px 2px 7px;box-shadow:0 2px 0 #e6dcc8"><svg viewBox="0 0 100 100" width="84" height="84" style="overflow:visible;display:block;margin:0 auto 3px">${k.d?`<g transform="translate(4 3) scale(.92)" style="filter:saturate(1.3) contrast(1.12)" stroke="#1d130b" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${k.d}</g>`:`<text x="50" y="53" text-anchor="middle" dominant-baseline="central" font-size="80">${k.t}</text>`}</svg>${k.w}</div>`).join('')}</div>`).join('')}""")
  g.wait_for_timeout(300);g.screenshot(path='eines/mamifers/Mamifers.png',full_page=True)
