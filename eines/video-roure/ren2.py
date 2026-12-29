import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
D={1:26,2:30.2,3:27,4:27.2,5:28.4,11:29.4,12:29.4,13:29.4}
for v in map(int,sys.argv[1].split(',')):
    n=int(D[v]*30);tmp=f'tmp{v}.mp4'
    f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-i',f's{v}.wav','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',tmp],stdin=subprocess.PIPE)
    with sync_playwright() as p:
        g=p.chromium.launch().new_page();g.goto('file:///home/claude/rv/r.html');g.evaluate("ini()")
        for a in range(0,n,10):
            for d in g.evaluate("([v,a,b])=>{const o=[];for(let i=a;i<b;i++)o.push(fes2(v,i/30).slice(23));return o}",[v,a,min(n,a+10)]):f.stdin.write(base64.b64decode(d))
    f.stdin.close();assert f.wait()==0;os.rename(tmp,f'cami-roure-{v}.mp4');print(v,flush=True)
