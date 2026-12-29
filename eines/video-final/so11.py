import numpy as np,sys
from scipy.signal import butter,sosfilt,lfilter
from scipy.io import wavfile
SR=44100
DUR={71:60,72:59,73:52};ARR={71:42,72:41,73:43};TTX={71:[(49,1.5),(50.6,2),(52.7,2)],72:[(47.6,1.5),(49.2,2),(51.3,2)],73:[(39,1.5),(40.6,2),(42.7,2)]}
import json
EV=json.load(open('/home/claude/fin/ev3.json'))
def fes(v):
    vv=v;v=ARR[v];D=DUR[vv];N=int(SR*D);T=np.arange(N)/SR;rg=np.random.default_rng(v+40);out=np.zeros((N,2));mus=np.zeros((N,2))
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
    TL=TTX[vv][2][0]+2
    add(lp(no(),260)*(.7+.3*np.sin(T*7)),0,.07)
    for _ in range(150):
        t=rg.uniform(0,D-.1);n=int(.02*SR);add(bp(no(n),1200,6500)*env(n,.0008,.004),t,rg.uniform(.04,.15),.4)
    for F,p,h in((3900,-.6,0),(4300,.6,.5)):add(np.sin(2*np.pi*F*T)*(.5+.5*np.sin(2*np.pi*22*T))**2*np.maximum(0,np.sin(2*np.pi*(.42+h*.09)*T+h*5))**.6,0,.003,p)
    add(bp(no(),500,2600),0,.016,-.5);add(lp(no(),420)*(.6+.4*np.sin(2*np.pi*.7*T)),0,.028,-.4)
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
    # focs de llum: un buf d'aire suau i dringadissa; cap petard
    for t,X,Y,R,c,q in EV['fw'][str(vv)]:
        p=(X-195)/260;n=int(.95*SR);qq=np.arange(n)/SR;add(bp(no(n),500,2200)*np.sin(np.pi*qq/.95)**2*(qq/.95),t-.95,.022,p)
        n=int(1.2*SR);add(bp(no(n),900,5200)*env(n,.05,.28),t,.030,p)
        for k in range(16):
            a=rg.uniform(0,1);tt=t+.06+a*1.9;n=int(.5*SR);qq=np.arange(n)/SR;F=f(rg.choice([84,86,88,91,93,96,98,100]));add(np.sin(2*np.pi*F*qq)*np.exp(-qq/.12)*np.minimum(1,qq/.002),tt,.020*(1-a*.75),np.clip(p+rg.uniform(-.4,.4),-1,1))
    la={'E':[88,91,93,96],'G':[76,79,81,84],'S':[72,74,79,81],'F':[79,81,84,86],'M':[86,88,91,93]};ul=-1
    for t,k,X in sorted(EV['arr'][str(vv)]):
        if t-ul<.075:continue
        ul=t;m=la[k][rg.integers(4)];n=int(.45*SR);qq=np.arange(n)/SR;F=f(m);add((np.sin(2*np.pi*F*qq)+.3*np.sin(2*np.pi*(2.76 if k in'SM' else 2)*F*qq)*np.exp(-qq/.04))*np.exp(-qq/.11)*np.minimum(1,qq/.002),t,.030,(X-195)/260)
        if k=='S' and rg.uniform()<.4:n=int(.1*SR);qq=np.arange(n)/SR;add(np.sin(2*np.pi*(380*qq+1500*qq*qq))*env(n,.006,.03),t,.05,-.5)
    porta(39.4 if vv==71 else TTX[vv][2][0],2.0);cant(3,.3,.6);cant(21.6,-.1,1.2);cant(25.3,.1,.9);cant(37 if vv!=73 else 38,.2,.8)
    ales(1.6,4.3,.5,0,.35);ales(22.3,26.1,.1,0,.2)
    if vv!=73:ales(38,45 if vv==71 else 43,0,.1,.24)
    for a,b in[(1.6,4.3),(25,25.9),(27.7,29.4),(28.3,31.4)]+([(37.9,45)] if vv==71 else [(37.9,42)] if vv==72 else []):
        for t in np.arange(a,b,.37 if a>30 or a<2 else .2):fulla(t,.33,rg.uniform(-.3,.3))
    for t in np.arange(26,27.6,.13):fusta(t,.22,.5,2.2)
    xap(29.3,.6);n=int(.35*SR);add(bp(no(n),700,2600)*env(n,.09,.07),21.2,.09)
    for g,m0 in((25.5,79),(28.9,81),(30.95,83),(32.75,84),(34.2,88)):
        for k,m in enumerate((0,5,9,12) if m0!=88 else (0,3,7,12)):add(cap(m0+m,1.6),g+k*.07,.055,(-.3,.3)[k%2],mus)
    for k,m in enumerate((72,76,79,84,88,91,96)):add(cap(m,2.2),34.4+k*.06,.04,(-.4,.4)[k%2],mus)
    for t0,d in TTX[vv]:
        for k in range(int(d*11)):n=int(.35*SR);qq=np.arange(n)/SR;F=f(84+[0,3,5,7,10,12,15,17,19][(k//3)%9]);add(np.sin(2*np.pi*F*qq)*np.exp(-qq/.1)*np.minimum(1,qq/.002),t0+k/11,.03,-.7+1.4*k/(d*11))
    for t,X in EV['pop'][str(vv)]:n=int(.12*SR);qq=np.arange(n)/SR;add(np.sin(2*np.pi*(420*qq+3800*qq*qq))*env(n,.003,.035),t,.20,(X-195)/260)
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
    CH=[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69],[48,60,64,67],[43,59,62,67],[41,60,65,69],[43,59,62,65],[45,60,64,69],[40,59,64,67],[41,60,65,69],[48,60,64,67],[41,60,65,69],[43,59,62,67],[43,59,62,65],[48,60,64,67]]
    ME=[[(76,1.5),(74,.5),(72,1),(74,1)],[(74,1.5),(76,.5),(74,1),(71,1)],[(72,1.5),(74,.5),(76,2)],[(77,1),(76,1),(74,1),(72,1)],[(76,1.5),(77,.5),(79,2)],[(79,1),(77,1),(74,2)],[(72,1),(74,1),(77,1),(76,1)],[(74,3),(None,1)],
        [(76,1),(81,2),(79,1)],[(79,1.5),(76,.5),(76,2)],[(77,1),(81,1),(84,1),(81,1)],[(79,3),(76,1)],[(77,1.5),(76,.5),(74,1),(77,1)],[(79,2),(83,2)],[(81,1),(79,1),(77,1),(74,1)],[(72,4)]]
    SQ=list(range(8))+list(range(8))+list(range(8,16))
    nb=len(SQ);t0=1.0;q=(TL-t0)/(4*(nb-1))
    for b,k in enumerate(SQ):
        c=CH[k];B=t0+b*4*q;last=b==nb-1;gran=k>=8;x=[.15,.15,.2,.25,.3,.35,.4,.4,.2,.2,.25,.25,.3,.35,.4,.45,.5,.55,.6,.7,.8,.9,1,1][b];ln=4*q if not last else 4.4
        pad(c[1:],B,ln+1.2,.0075 if v!=44 else .013)
        if v in(42,) or gran and v!=44:
            for m in [c[0]]+c[1:]:addS(cordes(m,ln,.35,1100+700*x),B,(.030 if v!=42 else .036)*(.55+.55*x))
        if v in(43,44) and gran:
            for m in c[1:]:add(cor(m,ln),B,.030 if v==43 else .042,rg.uniform(-.5,.5),mus)
        if last:
            for j,m in enumerate((48,55,60,64,67,72,76,79,84)):add(pluck(m,2.8,.35),B+j*.10,.075,(-.5,.5)[j%2],mus)
            for j,m in enumerate((72,76,79,84,88)):add(cap(m,3),B+1.5+j*.16,.035,(-.5,.5)[j%2],mus)
            timb(B,48,.35)
        elif v==41:
            add(pluck(c[0],1.1,.15),B,.15,0,mus);add(pluck(c[0]+7 if c[0]<45 else c[0]-5,1.0,.15),B+2*q,.12,0,mus)
            for h in(1,1.5,3,3.5):
                for j,m in enumerate(c[1:]):add(pluck(m,.7,.45),B+h*q+j*.012,.042 if h%1==0 else .026,-.35,mus)
            if b>1:
                for h in range(8):shk(.028 if h%2==0 else .015,B+h*q/2)
        elif v==45:
            for h,m in enumerate((c[0],c[1],c[2],c[3],c[2],c[1])):add(pluck(m,1.1,.3),B+h*4*q/6,.12 if h==0 else .05,(-.3,.3)[h%2],mus)
            if b>3:
                for h in(1,2,4,5):add(mar(c[1+h%3]+12,.4),B+h*4*q/6,.026,.4,mus)
        else:
            n8={42:8,43:16,44:8}[v];ar=[c[0],c[1],c[2],c[3],c[1]+12,c[3],c[2],c[1]] if n8==8 else [c[0],c[1],c[2],c[3],c[1]+12,c[2]+12,c[3]+12,c[2]+12]*2
            for j in range(n8):add((cap if v==44 and j else pluck)(ar[j]+(12 if v==44 and j else 0),1.7,*(() if v==44 and j else (.3,))),B+j*4*q/n8,(.10 if j==0 else .045) if v!=44 else (.11 if j==0 else .02),(-.45,.45)[j%2],mus)
            if v==42 and gran:timb(B,c[0],.28+.2*x)
        u=0
        for m,dd in ME[k]:
            if m:
                t=B+u*q;L_=dd*q*(.94 if not last else .8)
                if v in(41,43,45):add(flu(m,L_),t,.072,.12,mus)
                if v==41 and gran:add(mar(m-12),t,.06,-.25,mus)
                if v==45:add(mar(m),t,.055,-.2,mus)
                if v==44:add(cap(m,2.8),t,.095,.1,mus);add(flu(m-12,L_),t,.03 if gran else 0,-.2,mus)
                if v==42:addS(cordes(m,L_,.10,2300+900*x),t,.062*(.7+.4*x));add(flu(m,L_),t,.03,.2,mus)
                if v==42 and gran:add(trompa(m-12,L_,1),t,.045*(.6+.5*x),-.25,mus)
                if v in(41,43) and gran:addS(cordes(m-12,L_,.12,1900),t,.034)
            u+=dd
    from scipy.signal import fftconvolve
    nr=int(2.6*SR);qr=np.arange(nr)/SR;wet=np.zeros_like(mus)
    for c in(0,1):ir=np.random.default_rng(5+c).standard_normal(nr)*np.exp(-qr/.62)*np.minimum(1,qr/.012);ir=bp(ir,180,5200);ir/=np.sqrt((ir**2).sum());wet[:,c]=fftconvolve(mus[:,c],ir)[:N]
    y=out*1.1+(mus+wet*.36)*.95;y*=(np.minimum(1,T/.5)*np.minimum(1,(D-T)/1.6))[:,None];y=np.tanh(y*1.35/np.percentile(np.abs(y),99.8)*.56)*.84
    wavfile.write(f's{vv}.wav',SR,(y*32767*.95).astype(np.int16));print(vv,'rms',np.sqrt((y**2).mean()).round(3),'mus',np.abs(mus).max().round(2),'amb',np.abs(out).max().round(2))
for v in map(int,sys.argv[1].split(',')):fes(v)
