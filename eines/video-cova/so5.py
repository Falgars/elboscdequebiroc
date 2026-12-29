import numpy as np,sys
from scipy.signal import butter,sosfilt,lfilter
from scipy.io import wavfile
SR=44100
DUR={v:33 for v in range(21,26)}
import json
def fes(v):
    D=DUR[v];N=int(SR*D);T=np.arange(N)/SR;rg=np.random.default_rng(v+40);out=np.zeros((N,2));mus=np.zeros((N,2))
    bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,a:sosfilt(butter(2,a,fs=SR,output='sos'),x);no=lambda n=N:rg.standard_normal(n)
    def S(a,b):t=np.clip((T-a)/(b-a),0,1);return t*t*(3-2*t)
    def add(s,t0,vol=1,pan=0,o=out):
        i=int(t0*SR)
        if i>=N or i<0:return
        s=s[:N-i];o[i:i+len(s),0]+=s*vol*np.cos((pan+1)*np.pi/4);o[i:i+len(s),1]+=s*vol*np.sin((pan+1)*np.pi/4)
    env=lambda n,a,d:np.minimum(1,np.arange(n)/SR/a)*np.exp(-np.arange(n)/SR/d)
    f=lambda m:440*2**((m-69)/12)
    # --- instruments (tot sintetitzat)
    def pluck(m,d=1.4,b=.5):
        n=int(d*SR);P=SR/f(m);k=int(P);w=P-k;x=np.zeros(n);x[:k]=lp(rg.uniform(-1,1,k+200),2600+b*3000)[200:];a=np.zeros(k+2);a[0]=1;g=.994;a[k]=-g*(1-w);a[k+1]=-g*w;y=lfilter([1],a,x);y*=np.minimum(1,np.maximum(0,d-np.arange(n)/SR)/.15);return y/(np.abs(y).max()+1e-9)
    def mar(m,d=.9):
        n=int(d*SR);q=np.arange(n)/SR;F=f(m);return (np.sin(2*np.pi*F*q)*np.exp(-q/.28)+.28*np.sin(2*np.pi*3.93*F*q)*np.exp(-q/.07)+.09*np.sin(2*np.pi*9.5*F*q)*np.exp(-q/.02))*np.minimum(1,q/.002)
    def cap(m,d=2.4):
        n=int(d*SR);q=np.arange(n)/SR;F=f(m);return (np.sin(2*np.pi*F*q)*np.exp(-q/.8)+.35*np.sin(2*np.pi*2.0*F*q)*np.exp(-q/.45)+.16*np.sin(2*np.pi*5.4*F*q)*np.exp(-q/.09))*np.minimum(1,q/.002)
    def flu(m,d):
        n=int((d+.08)*SR);q=np.arange(n)/SR;F=f(m);ph=2*np.pi*F*q+.16*np.sin(2*np.pi*5.2*q)*np.minimum(1,q/.25)*F/300;e=np.minimum(1,q/.045)*np.minimum(1,np.maximum(0,d+.08-q)/.09);return (np.sin(ph)+.22*np.sin(2*ph)+.07*np.sin(3*ph)+.05*bp(no(n),F*.8,F*2.4))*e
    def shk(vol,t,p=.2):n=int(.07*SR);add(bp(no(n),5000,11000)*env(n,.006,.018),t,vol,p,mus)
    def pad(ns,t0,d,vol):
        n=int(d*SR);q=np.arange(n)/SR;e=np.minimum(1,q/1.2)*np.minimum(1,np.maximum(0,d-q)/1.5)
        for i,m in enumerate(ns):
            for k,dt in enumerate((-.6,.6)):add((np.sin(2*np.pi*(f(m)+dt)*q)+.25*np.sin(4*np.pi*(f(m)+dt)*q))*e,t0,vol,(-.5,.5)[k],mus)
    # --- ambient: nit fora, sota l'aigua, i la cova
    TS,TI,TC=5.2,25.2,26.6;sub=S(TS,TS+.35)*(1-S(TC+.1,TC+1.3))
    for a,b in {24:[(13.42,14.58)]}.get(v,[]):sub*=1-S(a-.1,a+.15)*(1-S(b-.1,b+.15))
    foc=(1-S(1.2,2.8))+S(TC+.3,TC+2);fora=S(2.4,3.2)*(1-S(TS,TS+.3))
    add(lp(no(),260)*foc*(.7+.3*np.sin(T*7)),0,.12)
    for _ in range(190):
        t=rg.uniform(0,D-.1);n=int(.02*SR);add(bp(no(n),1200,6500)*env(n,.0008,.004),t,rg.uniform(.05,.26)*foc[int(t*SR)],rg.uniform(-.5,.5))
    add(bp(no(),500,2600)*(fora+.45*S(TC+.3,TC+2)),0,.03,.3)
    add(lp(no(),190)*sub*(.75+.25*np.sin(2*np.pi*.23*T)),0,.30);add(bp(no(),240,620)*sub*(.5+.5*np.sin(2*np.pi*.31*T+1)),0,.05,-.3)
    def glu(t,F,vol,p):n=int(rg.uniform(.05,.11)*SR);q=np.arange(n)/SR;add(np.sin(2*np.pi*(F*q+F*4*q*q))*env(n,.006,.03),t,vol,p)
    for _ in range({22:150,24:120}.get(v,80)):
        t=rg.uniform(TS+.2,TC+.8);glu(t,rg.uniform(260,900),.045*sub[int(t*SR)],rg.uniform(-.7,.7))
    def xap(t,vol=1):
        n=int(.8*SR);add(bp(no(n),350,2600)*env(n,.012,.13),t-.02,.16*vol);add(lp(no(n),170)*env(n,.01,.14),t,.5*vol)
        for d,F in((.03,260),(.1,380),(.17,310),(.26,520),(.36,440),(.5,640)):glu(t+d,F,.10*vol,rg.uniform(-.4,.4))
    def gota(t,p):F=rg.uniform(900,1500);n=int(.25*SR);q=np.arange(n)/SR;s=np.sin(2*np.pi*(F*q+F*1.6*q*q))*env(n,.003,.035);add(s,t,.05,p);add(s,t+.19,.02,-p);add(s,t+.41,.009,p)
    for _ in range(9):gota(rg.uniform(TC+1.6,D-1.2),rg.uniform(-.6,.6))
    xap(TS,1.15);xap(TC+1.35,.75)
    if v==22:xap(6.3,.6);xap(6.9,.5)
    if v==24:xap(13.42,.7);xap(14.58,1)
    def fulla(t,vol=1,p=0):
        for k in range(3):n=int(.03*SR);add(bp(no(n),1800,6000)*env(n,.002,.008),t+k*.018,.05*vol,p)
        n=int(.16*SR);add(bp(no(n),2300,7000)*env(n,.02,.05),t,.03*vol,p)
    def fusta(t,vol=1,p=0,k=1):
        n=int(.16*SR);q=np.arange(n)/SR;b=rg.uniform(.94,1.07)*k;add((np.sin(2*np.pi*330*b*q)*np.exp(-q/.03)+.6*np.sin(2*np.pi*560*b*q)*np.exp(-q/.018))*np.minimum(1,q/.001)+.12*bp(no(n),700,3000)*np.exp(-q/.01),t,.13*vol,p)
    def ales(t0,t1,p0=0,p1=0,w=.36):
        t=t0
        while t<t1:n=int(.09*SR);u=(t-t0)/(t1-t0);add(bp(no(n),300,1500)*env(n,.02,.03),t,.026*min(1,u*6+.3,(1-u)*6+.3),p0+(p1-p0)*u);t+=w
    def cant(t,p,vol=1):
        for k in range(8):
            l=rg.uniform(.06,.15);n=int(l*SR);q=np.arange(n)/SR;a=rg.uniform(2700,4500);b=a*rg.uniform(.8,1.25);s=np.sin(2*np.pi*(a*q+(b-a)*q*q/2/l)+1.2*np.sin(2*np.pi*rg.uniform(25,55)*q))*np.sin(np.pi*q/l)**.8;add(s,t,.013*vol,p);add(s,t+.25,.005*vol,-p);t+=l+rg.uniform(.02,.08)
    def porta(t,d):
        n=int(.05*SR);add(bp(no(n),900,3000)*env(n,.001,.01),t-.12,.10);n=int(d*SR);q=np.arange(n)/SR;F=95+34*np.sin(np.pi*q/d)+7*np.sin(2*np.pi*1.7*q);ph=2*np.pi*np.cumsum(F)/SR;s=np.zeros(n)
        for h in range(1,14):s+=np.sin(h*ph)/h**.7
        add(bp(s,420,1500)*np.sin(np.pi*q/d)**.7*(.5+.5*np.sin(2*np.pi*7*q+2*np.sin(3*q))**2),t,.028);fusta(t+d,.8,-.2,.6)
    def acord(t,ns,vol=.09):
        for i,m in enumerate(ns):add(cap(m,3.2),t+i*.09,vol,(-.4,.4)[i%2],mus)
    if v in(22,24):
        for t in(3.0,3.22,3.44,3.66):fusta(t,.6,-.2,1.3)
    else:
        for i in range(8):fulla(2.7+i*.2,.6,-.2)
    ales(2.6,5.4,-.3,.3,.38);cant(3.1,.5,.7)
    # --- música: la cançó del bosc, cada versió a la seva manera (melodia original)
    CH=[[48,60,64,67],[53,60,65,69],[55,59,62,67],[48,60,64,67],[57,60,64,69],[53,60,65,69],[55,59,62,67],[48,60,64,67]]
    ME=[[(76,1),(79,.5),(76,.5),(81,1),(79,1)],[(77,1),(81,.5),(77,.5),(84,1),(81,1)],[(79,.5),(83,.5),(86,1),(83,.5),(81,.5),(79,1)],[(84,1.5),(79,.5),(76,1),(None,1)],[(81,.5),(84,.5),(88,1),(84,.5),(81,.5),(84,1)],[(81,1),(77,.5),(81,.5),(84,1),(81,1)],[(83,.5),(81,.5),(83,.5),(86,.5),(83,1),(79,1)],[(84,1),(88,.5),(86,.5),(84,2)]]
    q={21:.48,22:.42,23:.62,24:.36,25:.56}[v];t0=TS+.1 if v!=22 else TS+.02;fim=28.2;nb=int(round((fim-t0)/(4*q)))
    for b in range(nb):
        k8=b%8 if b<nb-1 else 7;c=CH[k8];B=t0+b*4*q
        if v in(21,23,25):pad(c[1:],B,4*q+1.4,.0085 if v!=23 else .012)
        for k in range(4):
            if v==21:
                for j,h in enumerate((1,3)):add(pluck(c[[0,2,1,3][k]]+(12 if k else 0),1.1,.25),B+k*q,.05,-.3,mus)
                add(cap(c[1+(k*2)%3]+24,.8),B+(k+.5)*q,.012,.45,mus)
            if v==22:
                if k%2==0:add(pluck(c[0],.6,.1),B+k*q,.15,0,mus)
                for j,m in enumerate(c[1:]):add(mar(m+12,.3),B+(k+.5)*q,.028,-.35,mus)
                glu(B+k*q+(.5*q if k%2 else 0),c[1+k%3]*9.,.07,.3)
            if v==23:
                for h in(0,.5):add(cap(c[1+(k*2+int(h*2))%3]+24+(12 if k==3 else 0),2.6),B+(k+h)*q,.022,(-.6,.6)[(k+int(h*2))%2],mus)
            if v==24:
                add(pluck(c[0]-(5 if k%2 else 0),.5,.15),B+k*q,.15,0,mus)
                for h in(.5,.75):
                    for m in c[1:]:add(pluck(m+12,.4,.7),B+(k+h)*q,.036,-.35,mus)
                shk(.06,B+k*q);shk(.03,B+(k+.25)*q);shk(.045,B+(k+.5)*q);shk(.03,B+(k+.75)*q)
                n=int(.12*SR);add(lp(no(n),150)*env(n,.003,.04),B+k*q,.5 if k%2==0 else .2,0,mus)
            if v==25 and k in(0,2):add(pluck(c[0]-(0 if k==0 else 5),1.5,.08),B+k*q,.17,0,mus);[add(pluck(m,1.0,.4),B+(k+1)*q+j*.05,.05,-.3,mus) for j,m in enumerate(c[1:])]
        u=0
        for m,d in ME[k8]:
            if m:
                t=B+u*q
                if v==21:add(cap(m,2),t,.085,.15,mus);add(flu(m-12,d*q*.92),t,.036 if b>=2 else 0,-.2,mus)
                if v==22:add(mar(m),t,.13,.15,mus);add(mar(m+12,.4),t,.03 if b>=4 else 0,-.2,mus)
                if v==23:add(cap(m,3),t,.075,.1,mus);add(flu(m-12,d*q*.95),t,.02 if b>=4 else 0,-.1,mus)
                if v==24:add(flu(m,d*q*.85),t,.055,.15,mus);add(mar(m),t,.075,-.2,mus)
                if v==25:add(flu(m-12,d*q*.94),t,.07,.05,mus);add(pluck(m-12,1.2,.3),t,.035,.3,mus)
            u+=d
    if v==23:
        for i in range(46):add(cap([72,76,79,84,88,91][int(rg.integers(6))]+12,1.4),rg.uniform(7,24.5),.012,rg.uniform(-.8,.8),mus)
    # la llum de la boca de la cova i l'arribada
    for i,m in enumerate([60,64,67,72,76,79,84,88]):add(cap(m,2.6),24.5+i*.1,.05,(-.4,.4)[i%2],mus)
    acord(28.75,[60,64,67,72,79],.075);pad([48,55,64,67],28.6,4.2,.016)
    # ressonància suau de sala
    wet=np.zeros_like(mus)
    for d,g in((.043,.30),(.071,.24),(.113,.19),(.167,.14),(.241,.10),(.337,.07)):k=int(d*SR);wet[k:]+=mus[:-k,::-1]*g
    y=out*1.15+(mus+wet*.8)*{1:.95,2:.95,3:1,4:1.25,5:1.2}.get(v,.95);y*=(np.minimum(1,T/.5)*np.minimum(1,(D-T)/1.6))[:,None];y=np.tanh(y*1.5/np.percentile(np.abs(y),99.9)*.55)*.8
    wavfile.write(f's{v}.wav',SR,(y*32767*.95).astype(np.int16));print(v,'rms',np.sqrt((y**2).mean()).round(3),'mus',np.abs(mus).max().round(2),'amb',np.abs(out).max().round(2))
for v in map(int,sys.argv[1].split(',')):fes(v)
