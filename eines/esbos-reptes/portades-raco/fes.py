# Captures de les 6 portades (1 = la publicada). Cal un servidor local al port 8123 → /tmp/portades-raco.png
from playwright.sync_api import sync_playwright
import os,subprocess
A=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
  b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,service_workers='block');c.add_init_script("for(const k of ['porta-lluna','guia-rep','guia-vista'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='B'")
  g=c.new_page();g.on('pageerror',lambda e:print('ERR',e))
  for n in range(1,7):
    g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(700)
    if n==1:print(g.evaluate("document.getElementById('ent').getBoundingClientRect().height"))
    else:g.add_script_tag(path=A+'/port.js');g.evaluate('n=>PORT(n)',n);g.wait_for_timeout(200)
    g.screenshot(path=f'/tmp/pr{n}.png')
  for n in range(1,7):subprocess.run(['convert',f'/tmp/pr{n}.png','-background','#5c6570','-fill','white','-font','DejaVu-Sans-Bold','-pointsize','64','-gravity','center',f'label:{n}','+swap','+set','label','-append',f'/tmp/pl{n}.png'])
  subprocess.run('montage -label "" '+' '.join(f'/tmp/pl{n}.png' for n in range(1,7))+" -tile 2x -geometry 585x+22+18 -background '#5c6570' /tmp/portades-raco.png",shell=True)
