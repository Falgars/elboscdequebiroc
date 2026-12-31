from playwright.sync_api import sync_playwright
import json,subprocess,sys,wave
L=json.load(open('lletra.json')); w=wave.open('/tmp/rap.wav'); T=w.getnframes()/44100; FPS=30; prova=len(sys.argv)>1
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':390,'height':780},device_scale_factor=1.5); g.goto('http://localhost:8123/eines/rap/rap.html'); g.evaluate("document.fonts.load('700 40px Q')"); g.wait_for_timeout(300); g.evaluate('l=>init(l)',L)
    if prova:
        for i,t in enumerate([.5,4.3,6.95,9.3,14.4,19,24.4,27.35,29.7]): g.evaluate('t=>pinta(t)',t); g.screenshot(path=f'/tmp/r{i}.png')
    else:
        f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-i','/tmp/rap.wav','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-vf','scale=584:1168','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart','/tmp/rap-nombres.mp4'],stdin=subprocess.PIPE)
        for i in range(int(T*FPS)): g.evaluate('t=>pinta(t)',i/FPS); f.stdin.write(g.screenshot(type='jpeg',quality=92))
        f.stdin.close(); f.wait()
