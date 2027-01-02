# 3 versions de la porta i 3 de les petjades, només el botó → /tmp/porta-i-petjades.png (servidor local al 8123)
from playwright.sync_api import sync_playwright
import os,subprocess
A=os.path.dirname(os.path.abspath(__file__));N=['2A','2B','2C','6A','6B','6C']
with sync_playwright() as p:
  b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,service_workers='block');c.add_init_script("for(const k of ['porta-lluna','guia-rep','guia-vista'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='B'")
  g=c.new_page();g.on('pageerror',lambda e:print('ERR',e))
  for n in range(1,7):
    g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(700);g.add_script_tag(path=A+'/port3.js');g.evaluate('n=>PORT3(n)',n);g.wait_for_timeout(200)
    g.screenshot(path=f'/tmp/px{n}.png',clip=dict(x=0,y=84,width=390,height=207));subprocess.run(['convert',f'/tmp/px{n}.png','-background','#5c6570','-fill','white','-font','DejaVu-Sans-Bold','-pointsize','48','-gravity','center',f'label:{N[n-1]}','+swap','-append','-bordercolor','#5c6570','-border','10x12',f'/tmp/py{n}.png'])
  subprocess.run('convert '+' '.join(f'/tmp/py{n}.png' for n in range(1,7))+' -append /tmp/porta-i-petjades.png',shell=True)
