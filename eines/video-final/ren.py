import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
D={v:33 for v in range(51,56)}
for v in map(int,sys.argv[1].split(',')):
    n=int(D[v]*30);tmp=f'tmp{v}.mp4'
    f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-i',f's{v}.wav','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',tmp],stdin=subprocess.PIPE)
    with sync_playwright() as p:
        g=p.chromium.launch().new_page();g.goto('file:///home/claude/fin/fi.html');g.evaluate("ini().then(()=>1)")
        for a in range(0,n,10):
            for d in g.evaluate("([v,a,b])=>{const o=[];for(let i=a;i<b;i++)o.push(fes(v,i/30));return o}",[v,a,min(n,a+10)]):f.stdin.write(base64.b64decode(d))
    f.stdin.close();assert f.wait()==0;os.rename(tmp,f'fin-{v}.mp4');print(v,flush=True)
