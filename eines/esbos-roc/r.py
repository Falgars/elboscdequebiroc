from playwright.sync_api import sync_playwright
import base64,subprocess,os,time
import numpy as np
from scipy.signal import butter,sosfilt
# --- so propi, fet amb números (cap gravació)
SR=44100;D=15;n=SR*D;t=np.arange(n)/SR;R=np.random.default_rng(3)
def ramp(a,b): return np.clip((t-a)/(b-a),0,1)
mov=1-ramp(5.2,6.6)+ramp(8.6,9.4)-ramp(12.3,13.6)
w=R.standard_normal(n);riu=sosfilt(butter(2,[180,900],'band',fs=SR,output='sos'),w)*.5+sosfilt(butter(2,170,'low',fs=SR,output='sos'),w)*1.3
riu*=(.8+.2*np.sin(t*1.7)*np.sin(t*.6+1));y=riu/np.abs(riu).max()*.30*np.clip(mov,0,1)
def add(t0,s,g): 
    i=int(t0*SR);k=min(len(s),n-i);y[i:i+k]+=s[:k]*g
def bomb(f):
    q=np.arange(int(.13*SR))/SR;return np.sin(2*np.pi*(f*q+f*3.2*q*q))*np.exp(-q*30)*np.clip(q*400,0,1)
for a,b in((.4,5.2),(9,12.2)):
    x=a
    while x<b: add(x,bomb(R.uniform(420,980)),R.uniform(.05,.13)); x+=R.exponential(.24)+.05
def nota(f,d=2.6):
    q=np.arange(int(d*SR))/SR;return sum(np.sin(2*np.pi*f*m*q)*a*np.exp(-q*(1.5+m*1.1)) for m,a in((1,1),(2,.34),(3,.1),(4.02,.05)))*np.clip(q*90,0,1)
for x,f in((.9,293.66),(1.7,369.99),(2.4,440),(3.3,587.33),(4.2,440),(4.9,369.99),(9.4,440),(10,587.33),(10.7,739.99),(11.5,587.33),(12.1,440)): add(x,nota(f),.12)
for x,f in((8.1,587.33),(8.22,739.99),(8.34,880),(8.5,1174.66)): add(x,nota(f,2.2),.14)
def pedra():
    q=np.arange(int(1.7*SR))/SR;c=sosfilt(butter(2,[260,2200],'band',fs=SR,output='sos'),R.standard_normal(len(q)))*(R.random(len(q))<.05)
    g=sosfilt(butter(2,95,'low',fs=SR,output='sos'),R.standard_normal(len(q)))*3
    return (c*5+g)*np.sin(np.pi*q/1.7)**1.5*.5
def cop(f=62): q=np.arange(int(.9*SR))/SR;return np.sin(2*np.pi*f*q*(1+.5*np.exp(-q*20)))*np.exp(-q*6)
for a in(5.25,12.35): add(a,pedra(),.5); add(a+1.55,cop(),.5); add(a+1.55,nota(146.83,3),.12)
y*=np.clip(t/.5,0,1)*np.clip((D-t)/.4,0,1);y=np.tanh(y*1.25)*.85
y.astype('<f4').tofile('a.raw')
ff=subprocess.Popen('ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -f f32le -ar 44100 -ac 1 -i a.raw -vf scale=in_range=full:out_range=tv,format=yuv420p -c:v libx264 -preset medium -crf 20 -c:a aac -b:a 128k -shortest -movflags +faststart tmp.mp4'.split(),stdin=subprocess.PIPE)
t0=time.time()
with sync_playwright() as p:
    g=p.chromium.launch().new_page(); g.goto('file:///tmp/v/roc.html')
    for i in range(0,450,10):
        for d in g.evaluate("i=>[...Array(10)].map((_,k)=>{frame((i+k)/30);return c.toDataURL('image/jpeg',.92).slice(23)})",i): ff.stdin.write(base64.b64decode(d))
ff.stdin.close(); print(ff.wait(),time.time()-t0); os.rename('tmp.mp4','el-roc-sota-aigua.mp4')
