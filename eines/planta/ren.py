# vídeos de creixement: python3 ren.py <índex> → /tmp/creix/<nom>.mp4 (540x760, 30 fps)
import sys,subprocess,os
from playwright.sync_api import sync_playwright
K=['gira-sol','rosa-canina','primavera','cirerer-arbos','ginesta','boix-grevol'];i=int(sys.argv[1]);os.makedirs('/tmp/creix',exist_ok=True)
F=30;P0=.4;PAS=1.15;CR=.8;T=P0+7*PAS+1.8
def prog(t):
    t-=P0
    if t<=0:return 0
    k=int(t//PAS);return 7 if k>=7 else k+min(1,(t-k*PAS)/CR)
tmp=f'/tmp/creix/_{K[i]}.mp4'
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',str(F),'-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',tmp],stdin=subprocess.PIPE)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':540,'height':760});g.goto('http://localhost:8123/eines/planta/creix.html');g.wait_for_timeout(400);n=g.evaluate("i=>NOMS[i]",i);last=None;im=None
    for f in range(int(T*F)):
        q=round(prog(f/F),4)
        if q!=last:g.evaluate("([n,q])=>draw(n,q)",[n,q]);im=g.screenshot(type='jpeg',quality=92);last=q
        ff.stdin.write(im)
ff.stdin.close();assert ff.wait()==0;os.rename(tmp,f'/tmp/creix/{K[i]}.mp4')
