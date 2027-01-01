# JOC 10: treu els 20 dibuixos d'un tema de Vocabulari (ara, flo20) → flors.json. Cal el servidor local al 8123
from playwright.sync_api import sync_playwright as P
import json
with P() as p:
    b=p.chromium.launch();c=b.new_context(service_workers='block');c.add_init_script("for(const k of ['porta-lluna','guia-auto','video-vist','guia-vista'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='A'")
    g=c.new_page();g.goto('http://localhost:8123/colors-llista.html?t=flo20');g.wait_for_timeout(1500)
    D=g.evaluate("[...document.querySelectorAll('button.col')].map(b=>[b.querySelector('strong').textContent,b.querySelector('svg.pic').outerHTML.replace(' role=\"img\" aria-label=\"Dibuix\"',' aria-hidden=\"true\"')])")
assert len(D)==20,len(D);json.dump(D,open('flors.json','w'),ensure_ascii=False);print([d[0] for d in D])
