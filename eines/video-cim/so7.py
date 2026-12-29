import numpy as np,sys
from scipy.signal import butter,sosfilt,lfilter
from scipy.io import wavfile
SR=44100
DUR={v:35.4 for v in range(31,36)}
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
    TL=31.0;foc=(1-S(2.2,4.4))+.8*S(28.5,30.5);add(lp(no(),260)*foc*(.7+.3*np.sin(T*7)),0,.10)
    for _ in range(150):
        t=rg.uniform(0,D-.1);n=int(.02*SR);add(bp(no(n),1200,6500)*env(n,.0008,.004),t,rg.uniform(.05,.22)*foc[int(t*SR)],rg.uniform(-.5,.5))
    vent=S(4.2,6)*(1-S(29.5,31));add(bp(no(),180,700)*vent*(.55+.45*np.sin(2*np.pi*.13*T)*np.sin(2*np.pi*.31*T)),0,.05,.2)
    for F,p,h in((3900,-.6,0),(4300,.6,.5)):add(np.sin(2*np.pi*F*T)*(.5+.5*np.sin(2*np.pi*22*T))**2*np.maximum(0,np.sin(2*np.pi*(.42+h*.09)*T+h*5))**.6*(S(4,6)*(1-S(17,20)) if v!=33 else S(4,5)*(1-S(8,10))),0,.003,p)
    riu={31:S(4.5,8)*(1-S(17,20)),32:S(4.5,5.5)*(1-S(19,23)),33:S(4.5,5.5)*(1-S(8,10)),34:.4*S(6,9)*(1-S(23,25)),35:.5*S(14.5,16)*(1-S(17.5,19))}[v]+.5*S(29,30.5);add(bp(no(),500,2600)*riu,0,.03,.35)
    def xap(t,vol=1):
        n=int(.6*SR);add(bp(no(n),350,2600)*env(n,.012,.11),t-.02,.11*vol)
        for d,F in((.03,260),(.1,380),(.2,520),(.32,640)):m=int(.1*SR);q=np.arange(m)/SR;add(np.sin(2*np.pi*(F*q+F*4*q*q))*env(m,.006,.03),t+d,.08*vol,rg.uniform(-.4,.4))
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
    xap(1.5,.8);xap(TL-.1,.7);ales(1.05,5.2,.4,-.1,.24);ales(TL-3,TL,-.6,.5,.26)
    for k in range(7):fulla(1.4+k*.38,.5,-.3);fulla(TL-1.8+k*.42,.6,-.5)
    if v==31:
        for k in range(18):n=int(.12*SR);add(bp(no(n),900,3800)*env(n,.02,.03),12.4+k*.25,.03,-.1)
    cant(TL+1.0,.45,1.3);cant(3.0,-.2,.7)
    # ---- orquestra (tot sintetitzat)
    def saw(F,q,nh=26):
        s=np.zeros(len(q));h=1
        while h<=nh and h*F<9000:s+=np.sin(2*np.pi*h*F*q+h*1.7)/h;h+=1
        return s
    def cordes(m,d,at=.16,br=2600,pz=0):
        n=int((d+.35)*SR);q=np.arange(n)/SR;e=np.minimum(1,q/at)*np.minimum(1,np.maximum(0,d+.35-q)/.35);vib=.0032*np.sin(2*np.pi*5.4*q+m)*np.minimum(1,q/.5);L_=np.zeros((n,2))
        for k,(dt,p) in enumerate(((-.0035,-.7),(.0028,.7),(.0009,-.2),(-.0014,.3))):
            F=f(m)*(1+dt);qq=q+np.cumsum(vib)/SR;s=saw(F,qq);L_[:,0]+=s*np.cos((p+1)*np.pi/4);L_[:,1]+=s*np.sin((p+1)*np.pi/4)
        for c in(0,1):L_[:,c]=lp(L_[:,c],br)*e
        return L_*.3
    def trompa(m,d,br=1):
        n=int((d+.3)*SR);q=np.arange(n)/SR;e=np.minimum(1,q/.07)*(.82+.18*np.minimum(1,q/.6))*np.minimum(1,np.maximum(0,d+.3-q)/.3);s=np.zeros(n);ph=2*np.pi*f(m)*q+.05*np.sin(2*np.pi*4.8*q)*np.minimum(1,q/.6)
        for h,a in enumerate((1,.85,.6,.42,.28,.17,.1,.06),1):s+=a*np.sin(h*ph)*np.minimum(1,q/(.03+.018*h))**(1/br)
        return s*e*.42
    def cor(m,d):
        n=int((d+.6)*SR);q=np.arange(n)/SR;e=np.minimum(1,q/.45)*np.minimum(1,np.maximum(0,d+.6-q)/.6);s=np.zeros(n)
        for dt in(-.005,.0,.0045):s+=saw(f(m)*(1+dt),q+.00035*np.sin(2*np.pi*(5+dt*60)*q),18)
        return (bp(s,520,900)+.7*bp(s,950,1350)+.25*bp(s,2400,3100)+.35*lp(s,420))*e*.4
    def addS(L_,t0,vol):
        i=int(t0*SR)
        if i<0 or i>=N:return
        L_=L_[:N-i];mus[i:i+len(L_)]+=L_*vol
    def timb(t,m=36,vol=1):n=int(1.5*SR);q=np.arange(n)/SR;F=f(m)*(1+.35*np.exp(-q/.03));add(np.sin(2*np.pi*np.cumsum(F)/SR)*np.exp(-q/.42)+.5*np.sin(2*np.pi*1.5*np.cumsum(F)/SR)*np.exp(-q/.2)+.5*lp(no(n),700)*np.exp(-q/.02),t,.34*vol,0,mus)
    def taiko(t,vol=1,p=0):n=int(.7*SR);q=np.arange(n)/SR;F=62*(1+.9*np.exp(-q/.025));add(np.sin(2*np.pi*np.cumsum(F)/SR)*np.exp(-q/.16)+.45*bp(no(n),150,1400)*np.exp(-q/.022),t,.4*vol,p,mus)
    def plat(t,up=2.2,vol=1):
        n=int(up*SR);q=np.arange(n)/SR;add(bp(no(n),3500,13000)*(q/up)**2.6,t-up,.05*vol,-.2,mus);add(bp(no(n),2500,9000)*(q/up)**3,t-up,.04*vol,.4,mus);n=int(3.2*SR);q=np.arange(n)/SR;add(bp(no(n),3000,14000)*np.exp(-q/.9),t,.075*vol,.1,mus);add(bp(no(n),1800,6000)*np.exp(-q/.35),t,.05*vol,-.2,mus)
    CH=[[36,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69],[36,60,64,67],[43,59,62,67],[41,57,60,65],[43,59,62,67],[45,60,64,69],[40,59,64,67],[41,60,65,69],[36,60,64,67],[41,60,65,69],[43,62,67,71],[43,62,67,71],[36,60,64,67]]
    ME=[[(76,3),(74,.5),(76,.5)],[(79,2),(74,2)],[(72,1.5),(74,.5),(76,2)],[(69,1),(72,1),(77,1),(76,1)],[(76,3),(77,.5),(79,.5)],[(83,2),(79,2)],[(81,1.5),(79,.5),(77,1),(76,1)],[(74,4)],
        [(76,1),(81,2),(79,1)],[(79,2),(83,2)],[(84,2),(81,1),(77,1)],[(79,3),(76,1)],[(81,1.5),(79,.5),(77,1),(81,1)],[(79,1),(83,1),(86,2)],[(83,1),(86,1),(88,1),(86,1)],[(84,4)]]
    SQ={31:[0,1,2,3,4,5]+list(range(8,16)),32:list(range(16)),33:[0,1]+list(range(8,16)),34:[0,1,2,3]+list(range(8,16)),35:[0,1,2,3]+list(range(8,16))}[v]
    nb=len(SQ);t0=4.7;q=(TL-t0)/(4*(nb-1))
    # entrada: arpa i un baix que creix
    for i,m in enumerate((60,64,67,72,76,79,84,88)):add(pluck(m,1.8,.5),.5+i*.25,.05,(-.4,.4)[i%2],mus)
    addS(cordes(36,4.4,1.8,900),.4,.05);addS(cordes(48,4.0,2.2,1100),.8,.05);addS(cordes(67,2.6,1.9,1800),2.2,.035);plat(t0,2.0,.5)
    for b,k in enumerate(SQ):
        c=CH[k];B=t0+b*4*q;x=b/(nb-1);last=b==nb-1;ln=4*q if not last else 3.6;gran=k>=8;clim=k>=12
        inn=min(1,.45+.75*x)
        # baix i acords
        addS(cordes(c[0],ln,.12 if gran else .3,700+900*x),B,.10*inn);addS(cordes(c[0]+12,ln,.2,900+1200*x),B,.07*inn)
        for m in c[1:]:addS(cordes(m,ln,.25,1500+1500*x),B,.034*inn)
        if gran or v==33:
            for m in c[1:]:add(cor(m+(12 if clim and m<62 else 0),ln),B,(.05 if v!=33 else .075)*(1+.5*clim),rg.uniform(-.5,.5),mus)
        # moviment
        if v in(31,34) and not last:
            for j in range(8 if v==31 else 16):s=j*4*q/(8 if v==31 else 16);add(pluck(([c[1],c[2],c[3],c[1]+12,c[2]+12,c[3]+12,c[1]+24,c[3]+12,c[2]+12,c[1]+12,c[3],c[1]+12,c[2]+12,c[3]+12,c[1]+24,c[3]+12][j]),1.1,.55),B+s,(.035 if v==31 else .042),(-.5,.5)[j%2],mus)
        if v==32 and not last:
            for j in range(16):addS(cordes([c[1],c[1],c[3],c[1],c[2],c[1],c[3],c[2]][j%8]-(0 if j%4 else 12),q*.13,.012,3400),B+j*q/4,.055*inn*(1.35 if j%4==0 else .8))
            for j,vv in((0,1),(1.5,.6),(2,.8),(3,.7),(3.5,.6)):
                if b>=2:taiko(B+j*q,vv*(.4+.6*x),(-.3,.3)[int(j*2)%2])
        if v==35 and not gran and not last:
            for j in range(4):add(pluck(c[1+(j*2)%3]+(0 if j%2 else 12),1.2,.4),B+j*q,.05,-.3,mus)
        # timbales i plats
        if b>=2 and v!=33:timb(B,c[0]-0 if c[0]>=36 else c[0],(.4+.6*x));
        if gran and not last:timb(B+2*q,c[0]+(7 if c[0]<41 else -5),.5+.4*x);taiko(B+3*q,.4*x);taiko(B+3.5*q,.55*x)
        if v==33 and clim:timb(B,c[0],.9)
        if k in(8,12):plat(B,2.0,1)
        if last:
            plat(B,2.6,1.25);timb(B,36,1.2);taiko(B,1)
            for j in range(14):timb(B-1.4+j*.1,43,.12+.03*j)
            for j,m in enumerate((60,64,67,72,76,79,84,88,91,96)):add(pluck(m,2.2,.6),B+.05+j*.07,.05,(-.5,.5)[j%2],mus)
        # melodia
        u=0
        for m,d in ME[k]:
            t=B+u*q;dd=d*q*(1.0 if not last else .85);u+=d
            solo=(v==35 and b<2) or (v==33 and b<1)
            if solo or v==35 and b<4:add(flu(m,dd*.95),t,.075,.1,mus)
            if v==34 and b<4:add(cap(m,2.4),t,.10,.1,mus)
            if not solo:addS(cordes(m,dd,.09,2600+1800*x),t,.075*(.55+.6*x));
            if gran:addS(cordes(m-12,dd,.09,2400),t,.05);
            if gran or v in(31,32) and b>=2:add(trompa(m-12,dd,1+x),t,.075*(.5+.7*x),-.25,mus)
            if clim or last:add(trompa(m-5 if False else m-24,dd,1.5),t,.05,.3,mus);addS(cordes(m+12,dd,.08,5200),t,.022)
    from scipy.signal import fftconvolve
    nr=int(2.6*SR);qr=np.arange(nr)/SR;wet=np.zeros_like(mus)
    for c in(0,1):ir=np.random.default_rng(5+c).standard_normal(nr)*np.exp(-qr/.62)*np.minimum(1,qr/.012);ir=bp(ir,180,5200);ir/=np.sqrt((ir**2).sum());wet[:,c]=fftconvolve(mus[:,c],ir)[:N]
    y=out*1.1+(mus+wet*.42)*.95;y*=(np.minimum(1,T/.5)*np.minimum(1,(D-T)/1.6))[:,None];y=np.tanh(y*1.35/np.percentile(np.abs(y),99.8)*.62)*.86
    wavfile.write(f's{v}.wav',SR,(y*32767*.95).astype(np.int16));print(v,'rms',np.sqrt((y**2).mean()).round(3),'mus',np.abs(mus).max().round(2),'amb',np.abs(out).max().round(2))
for v in map(int,sys.argv[1].split(',')):fes(v)
