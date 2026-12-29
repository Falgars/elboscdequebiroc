import numpy as np,sys
from scipy.signal import butter,sosfilt,lfilter
from scipy.io import wavfile
SR=44100
DUR={1:26,2:30.2,3:27,4:27.2,5:28.4,11:29.4,12:29.4,13:29.4}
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
    # --- ambient
    ent={1:19.9,2:24.2,3:20.6,4:21.2,5:22.4}.get(v,23.6)
    re=.5-.5*np.cos(2*np.pi*T/9);add(bp(no(),200,620)*(.3+.7*re)*(1-S(ent,ent+2)*.9),0,.05,-.1)
    fi={1:4.5,2:5,3:4,4:3.2,5:4.5}.get(v,6.2);er=1-S(fi-2.2,fi+1.2);add(bp(no(),500,2600)*er,0,.04,.35);add(bp(no(),700,1900)*(.6+.4*np.sin(T*1.7))*er,0,.022,-.2)
    for _ in range(90):
        t=rg.uniform(.1,fi);n=int(.07*SR);q=np.arange(n)/SR;g=rg.uniform(500,1300);add(np.sin(2*np.pi*(g*q+g*3*q*q))*env(n,.004,.02),t,.026,rg.uniform(.1,.8))
    for F,p,h in((3900,-.6,0),(4300,.6,.5)):add(np.sin(2*np.pi*F*T)*(.5+.5*np.sin(2*np.pi*22*T))**2*np.maximum(0,np.sin(2*np.pi*(.42+h*.09)*T+h*5))**.6*(1-S(ent-1,ent+1)),0,.0035,p)
    foc=(1-S(1,3.5))*.8+S(ent-.5,ent+2.5);add(lp(no(),260)*foc*(.7+.3*np.sin(T*7)),0,.12,0)
    for _ in range(170):
        t=rg.uniform(0,D-.1);n=int(.02*SR);add(bp(no(n),1200,6500)*env(n,.0008,.004),t,rg.uniform(.05,.26)*foc[int(t*SR)],rg.uniform(-.5,.5))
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
    def salts(v):
        dd=json.load(open('dades.json'));ES,PU,TR=dd['ES'],dd['PUJ'],dd['TROC'];sq=dd['SEQ'][str(v)];ch=[[60,64,67],[60,65,69],[59,62,67],[60,64,67],[60,64,69],[60,65,69],[59,62,67],[60,64,67]];k=0
        for i,(t,X,Y,h,g) in enumerate(sq):
            if t<1.6:continue
            c=ch[int(max(0,(t-1.68)/1.68)%8)];esc=t>=ES-.01;pe=X in(293,319,372,396) or(v==12 and 868<X<1000 and not esc)
            # nota de xilofon a cada salt, de l'acord: puja amb la Queralt
            if esc:m=c[k%3]+12*(1+min(1,k//(11 if v!=13 else 6)));k+=1;add(mar(m,.6),t,.075,.2,mus);fusta(t,.8,(-.25,.25)[i%2])
            elif pe:add(mar(c[i%3]+24,.6),t,.085,.2,mus);n=int(.16*SR);q=np.arange(n)/SR;add(np.sin(2*np.pi*(430*q+1500*q*q))*env(n,.004,.04),t,.075,.1);add(bp(no(n),900,3800)*env(n,.004,.03),t,.05,.1)
            else:
                add(mar(c[i%3]+12,.5),t,.045,.1,mus);fulla(t,.8)
                if v==12 and X>450 and t<ES-.9:fusta(t,.9,.1,.8)
            if g:n=int(.3*SR);q=np.arange(n)/SR;add(bp(no(n),900,5000)*np.sin(np.pi*q/.3)**2,t-.34,.035,.1)
        # en Roc surt de l'aigua
        n=int(.7*SR);add(bp(no(n),400,1900)*env(n,.02,.14),TR,.10,0)
        for dt,F in((-.12,300),(0,420),(.1,560),(.22,720)):n=int(.12*SR);q=np.arange(n)/SR;add(np.sin(2*np.pi*(F*q+F*3.5*q*q))*env(n,.005,.04),TR+dt,.12,0)
        t=TR+1.15
        while t<ES+1:n=int(.05*SR);add(bp(no(n),900,3200)*env(n,.002,.012),t,.04,-.4);t+=.14
        t=ES+1.05
        while t<PU+1.05:fusta(t,.35,-.35,1.4);t+=.21
        ales(1.5,PU+.8,-.3,.2,.38);cant(2.6,.4,.8);cant(9.4,-.2,.7);cant(20.4,-.5,.8);t=np.ceil(PU/.42)*.42+.42
        for d in(0,.21,.42):fusta(PU+.55+d,1.4,0,.75)
        porta(PU+1.38,1.15)
    # --- versions
    if v in(1,2,5):
        p={1:.42,2:.44,5:.5}[v];a,b={1:(1.6,10.4),2:(2.2,11.3),5:(2,10.9)}[v];t=np.ceil(a/p)*p+p*.99
        while t<b:fulla(t,.9);t+=p
        st,dt={1:(10.5,.21),2:(11.44,.22),5:(11,.25)}[v]
        for i in range(30):fusta(st+i*dt+dt*.9,.75,(-.3,.3)[i%2]*.6)
        if v==2:
            for i in range(29):fusta(12.76+i*.22+.2,.42,(.4,-.1)[i%2],1.35)
            ales(1.2,20.8,.2,-.2);cant(3.4,.4,.8);cant(9,-.3,.7);cant(21.3,-.5)
        if v==1:
            for t in(17.75,18.05):fusta(t,1.7,0,.75)
            ales(4,19,.4,-.4,.38);cant(6.4,.5,.6)
    if v==1:porta(18.65,1.4)
    if v==2:
        for t in(20.6,20.85):fusta(t,1.5,0,.75)
        porta(21.45,1.2)
    if v==3:
        t=3.4
        while t<9.8:n=int(.2*SR);add(bp(no(n),350,2200)*env(n,.012,.045),t,.075,(-.15,.15)[int(t*2)%2]);add(lp(no(n),140)*env(n,.005,.05),t,.28);t+=.5
        t=10.9;i=0
        while t<18.5:fusta(t,1.15,(-.2,.2)[i%2],.72);t+=.31;i+=1
        cant(5.2,-.6);cant(12.6,.5,.8);cant(17,-.4,.6);porta(19.05,1.8);acord(19.5,[60,64,67,72,76],.05);pad([48,55,64],20,7,.018)
    if v==4:
        cant(.4,.2,1.2);ales(1.3,17.1,0,.3,.42)
        for t in(18.15,18.4,18.65):fusta(t,1.1,.2,1.3)
        porta(18.95,1.2);cant(20.2,.3,1)
    if v==5:porta(20.45,1.4)
    # --- música (melodies originals)
    if v>10:salts(v)
    if v==1 or v>10:
        q=.42;t0=1.68;ch=[[48,60,64,67],[53,60,65,69],[55,59,62,67],[48,60,64,67],[57,60,64,69],[53,60,65,69],[55,59,62,67],[48,60,64,67]]
        me=[[(76,1),(79,.5),(76,.5),(81,1),(79,1)],[(77,1),(81,.5),(77,.5),(84,1),(81,1)],[(79,.5),(83,.5),(86,1),(83,.5),(81,.5),(79,1)],[(84,1.5),(79,.5),(76,1),(None,1)],[(81,.5),(84,.5),(88,1),(84,.5),(81,.5),(84,1)],[(81,1),(77,.5),(81,.5),(84,1),(81,1)],[(83,.5),(81,.5),(83,.5),(86,.5),(83,1),(79,1)],[(84,1),(88,.5),(86,.5),(84,2)]]
        nb=11 if v==1 else 12
        for b in range(nb):
            c=ch[b%8] if b<nb-1 else ch[7];B=t0+b*4*q
            for k in range(4):
                add(pluck(c[0]-(0 if k%2==0 else 5)+(0 if k%2==0 else 0),.7,.1) if k%2==0 else np.zeros(1),B+k*q,.16,0,mus)
                for j,m in enumerate(c[1:]):add(pluck(m+12-12*(j==9),.6,.6),B+(k+.5)*q+j*.012,.055,-.35,mus)
                shk(.05,B+k*q);shk(.028,B+(k+.5)*q)
            u=0
            for m,d in(me[b%8] if b<nb-1 else me[7]):
                if m:add(mar(m),B+u*q,.13 if v==1 else .115,.15,mus);
                if m and (b>=4 or v==13):add(flu(m,d*q*.8),B+u*q,.026,-.2,mus)
                u+=d
        acord(20.3 if v==1 else 23.3,[72,76,79,84],.07);pad([48,55,64,67],20.5 if v==1 else 23.4,5.4,.014)
    if v==2:
        q=.44;t0=1.76;ch=[[43,59,62,67],[50,57,62,66],[52,59,64,67],[48,60,64,67],[43,59,62,67],[50,57,62,66],[48,60,64,67],[43,59,62,67]];w=1/3
        me=[[(79,2*w),(83,w),(86,2*w),(83,w),(81,2*w),(79,w),(83,1)],[(81,2*w),(78,w),(74,2*w),(78,w),(81,1),(86,1)],[(88,2*w),(86,w),(83,2*w),(79,w),(83,w),(81,w),(79,w),(76,1)],[(84,2*w),(83,w),(81,2*w),(79,w),(84,1),(88,1)],[(86,2*w),(83,w),(79,2*w),(83,w),(86,w),(88,w),(86,w),(83,1)],[(81,w),(83,w),(81,w),(78,2*w),(74,w),(78,1),(81,1)],[(84,2*w),(88,w),(84,2*w),(81,w),(86,2*w),(83,w),(81,1)],[(79,w),(83,w),(86,w),(91,1),(79,2)]]
        for b in range(13):
            k8=b%8 if b<12 else 7;c=ch[k8];B=t0+b*4*q
            for k in range(4):
                add(pluck(c[0]+(7 if k==2 else 0),.6,.1),B+k*q,.13 if k%2==0 else .05,0,mus)
                for j,m in enumerate(c[1:]):add(pluck(m+12,.45,.7),B+(k+2*w)*q+j*.01,.06,-.4,mus)
                shk(.05,B+k*q);shk(.03,B+(k+2*w)*q)
                if k%2==1:n=int(.09*SR);add(bp(no(n),900,2600)*env(n,.002,.018),B+k*q,.11,.35,mus)
            u=0
            for m,d in me[k8]:
                add(flu(m,d*q*.85),B+u*q,.062,.15,mus)
                if b>=6:add(mar(m-12),B+u*q,.08,-.25,mus)
                u+=d
        acord(24.9,[67,71,74,79,83],.06);pad([43,55,62,71],25,5.2,.014)
    if v==4:
        q=.46;t0=2.76;ch=[[53,57,60],[48,55,64],[50,57,65],[46,58,62],[53,60,69],[48,58,64],[46,58,65],[53,57,60]]
        me=[[(81,2),(84,1)],[(79,2),(76,1)],[(77,1),(81,1),(86,1)],[(84,3)],[(89,2),(88,1)],[(86,1),(84,1),(82,1)],[(81,1),(79,1),(77,1)],[(77,3)]]
        for b in range(13):
            k8=b%8 if b<12 else 7;c=ch[k8];B=t0+b*3*q;add(pluck(c[0],1.3,.1),B,.10,-.1,mus)
            for k in(1,2):
                for j,m in enumerate(c[1:]):add(cap(m+12,1.2),B+k*q+j*.02,.022,-.4,mus)
            u=0
            for m,d in me[k8]:add(cap(m),B+u*q,.075,.2,mus);(add(flu(m-12,d*q*.92),B+u*q,.034,-.15,mus) if b>=4 else None);u+=d
            pad([c[0],c[1]+0],B,3*q+1.6,.007)
        acord(21.6,[65,69,72,77,81],.055);pad([41,53,60,69],21.8,5.3,.014)
    if v==5:
        for i,c in enumerate([[50,57,66],[55,59,66],[47,59,62],[45,57,64]]):pad(c,2+i*4.6,6.2,.015)
        for i,m in enumerate([62,66,69,71,74,78,81,83,86]):t=11.5+i+.3;add(cap(m+12-12*(i>5),3),t,.12,(-.4,.4)[i%2],mus);add(cap(m+24-12*(i>5),2),t+.5*.5,.025,.3,mus)
        for i in range(20):add(cap([74,78,81,86,90][i%5]+0,1.6),18.7+i*.1,.035,-.7+1.4*i/19,mus)
        for i in range(24):
            c=[[62,69,74,78],[67,71,74,79],[62,69,74,78]][min(2,i//8)];add(pluck(c[i%4],1.4,.4),20.9+i*.25,.075*(1-i/40),(-.3,.3)[i%2],mus)
        pad([50,57,62,66],22.6,5.6,.016)
    # ressonància suau de sala
    wet=np.zeros_like(mus)
    for d,g in((.043,.30),(.071,.24),(.113,.19),(.167,.14),(.241,.10),(.337,.07)):k=int(d*SR);wet[k:]+=mus[:-k,::-1]*g
    y=out*1.15+(mus+wet*.8)*{1:.95,2:.95,3:1,4:1.25,5:1.2}.get(v,.95);y*=(np.minimum(1,T/.5)*np.minimum(1,(D-T)/1.6))[:,None];y=np.tanh(y*1.5/np.percentile(np.abs(y),99.9)*.55)*.8
    wavfile.write(f's{v}.wav',SR,(y*32767*.95).astype(np.int16));print(v,'rms',np.sqrt((y**2).mean()).round(3),'mus',np.abs(mus).max().round(2),'amb',np.abs(out).max().round(2))
for v in map(int,sys.argv[1].split(',')):fes(v)
