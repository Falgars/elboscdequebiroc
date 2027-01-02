# L'original (la publicada) i 6 dibuixos de misteri → /tmp/misteri-sis-dibuixos.png (servidor local al 8123)
from playwright.sync_api import sync_playwright
import os,subprocess
A=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
  b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,service_workers='block');c.add_init_script("for(const k of ['porta-lluna','guia-rep','guia-vista'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='B'")
  g=c.new_page();g.on('pageerror',lambda e:print('ERR',e))
  for n in range(7):
    g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(700)
    if n:g.add_script_tag(path=A+'/port2.js');g.evaluate('n=>PORT2(n)',n);g.wait_for_timeout(200)
    g.screenshot(path=f'/tmp/pu{n}.png');subprocess.run(['convert',f'/tmp/pu{n}.png','-resize','585x','-background','#5c6570','-fill','white','-font','DejaVu-Sans-Bold','-pointsize','46','-gravity','center',f"label:{n or 'Original'}",'+swap','-append','-bordercolor','#5c6570','-border','20x16',f'/tmp/pw{n}.png'])
  for i in (1,3,5):subprocess.run(['convert',f'/tmp/pw{i}.png',f'/tmp/pw{i+1}.png','+append',f'/tmp/pf{i}.png'])
  subprocess.run("convert -background '#5c6570' -gravity center /tmp/pw0.png /tmp/pf1.png /tmp/pf3.png /tmp/pf5.png -append /tmp/misteri-sis-dibuixos.png",shell=True)
