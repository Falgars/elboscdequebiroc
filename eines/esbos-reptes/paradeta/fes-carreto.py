# reptes-carreto.js = el carretó triat (N) de portada5.js. Els altres (2 taronja, 3 sac, 4 fusta, 5 pedaços, 6 palla) es queden a portada5.js; per canviar-lo: python3 fes-carreto.py 2 (cal un servidor local al 8123)
import sys,os,json
from playwright.sync_api import sync_playwright
A=os.path.dirname(os.path.abspath(__file__));n=int(sys.argv[1]) if len(sys.argv)>1 else 1
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':780},service_workers='block');c.add_init_script("for(const k of ['porta-lluna','guia-rep','guia-vista'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='A';window.__vell=1")
    g=c.new_page();g.route('**/reptes-carreto.js',lambda r:r.fulfill(body='',content_type='text/javascript'));g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(600);g.add_script_tag(path=A+'/portada5.js')
    s=g.evaluate("n=>{PARA5(n);const q=[...document.querySelectorAll('#ent svg g')].find(e=>e.querySelector(':scope>defs #pq1'));return q.querySelector('defs').outerHTML+q.lastElementChild.innerHTML}",n)
open(sys.argv[2] if len(sys.argv)>2 else A+'/../../../reptes-carreto.js','w').write(f"/* EL CARRETÓ D'EN PAU, a la portada de Reptes del bosc (v628). FET per eines/esbos-reptes/paradeta/fes-carreto.py {n}: no tocar a mà */\nwindow.CARRETO = {json.dumps(s,ensure_ascii=False)};\n");print(len(s))
