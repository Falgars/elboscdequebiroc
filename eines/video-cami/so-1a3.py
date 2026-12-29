import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;D=27.5;N=int(SR*D);T=np.arange(N)/SR
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,a,o=2): return sosfilt(butter(o,a,fs=SR,output='sos'),x)
def S(a,b): 
    t=np.clip((T-a)/(b-a),0,1);return t*t*(3-2*t)
def fes(v,E):
    rg=np.random.default_rng(v);out=np.zeros((N,2));no=lambda n=N:rg.standard_normal(n)
    def add(sig,t0,vol=1,pan=0):
        i=int(t0*SR);
        if i>=N:return
        sig=sig[:N-i];l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4);out[i:i+len(sig),0]+=sig*vol*l;out[i:i+len(sig),1]+=sig*vol*r
    env=lambda n,a,d:np.minimum(1,np.arange(n)/SR/a)*np.exp(-np.arange(n)/SR/d)
    # vent
    w=bp(no(),180,700)*(.55+.45*np.sin(T*.55+v))*(.6+.4*np.sin(T*.21));add(w,0,.10,-.2);add(bp(no(),2500,6000)*(.5+.5*np.sin(T*.4+1))*S(5,10)*(1-.6*S(20,23)),0,.012,.3)
    # grills
    for f,p,ph in((4300,-.6,0),(4850,.55,.4),(4050,.1,.9)):
        g=(np.sin(2*np.pi*f*T)*(np.sin(2*np.pi*(27+ph*4)*T)>0)*(np.sin(2*np.pi*(.75+ph*.13)*T+ph*5)>.15));add(lp(g,7000),0,.012,p) if 0 else add(g*S(3,9)*(1-.35*S(20,23)),0,.011,p)
    # rierol
    a,b,c=E['riu'];ri=bp(no(),500,2600)*(.7+.3*lp(np.abs(no()),7)*1.2);en=S(a,b)*(1-(1-.45)*S(c,c+3));add(ri*en,0,.055,.5)
    for _ in range(150):
        t=rg.uniform(a+1,D-1);f=rg.uniform(500,1300);n=int(.07*SR);q=np.arange(n)/SR;add(np.sin(2*np.pi*(f*q+f*3*q*q))*env(n,.004,.02),t,.030*np.interp(t,[a,b,c,c+3],[.1,1,1,.4]),rg.uniform(.2,.8))
    # passes
    for i,t in enumerate(E['pas']):
        n=int(.22*SR);add(bp(no(n),350,2200)*env(n,.012,.045),t,.09,(-.15,.15)[i%2]);add(lp(no(n),140)*env(n,.005,.05),t,.35,0)
    # mussol
    for t,p,vol in E['mus']:
        for dt,l in((0,.38),(.62,.16),(.86,.16),(1.12,.7)):
            n=int((l+.12)*SR);q=np.arange(n)/SR;e=np.minimum(1,q/.05)*np.minimum(1,np.maximum(0,(l+.1-q))/.12);h=np.sin(2*np.pi*(372*q-10*q*q))+.18*np.sin(2*np.pi*744*q)
            for k,(d,g) in enumerate(((0,1),(.19,.35),(.41,.18))):add(h*e,t+dt+d,.085*vol*g,p*(1-k*.6))
    # ales del Biel i cant
    for t0,t1,p0,p1 in E['ales']:
        t=t0
        while t<t1:
            n=int(.09*SR);u=(t-t0)/(t1-t0);add(bp(no(n),300,1500)*env(n,.02,.03),t,.12*min(1,u*6+.3,(1-u)*6+.3),p0+(p1-p0)*u);t+=2*np.pi/22
    for t0,p in E['cant']:
        t=t0
        for k in range(9):
            l=rg.uniform(.06,.16);n=int(l*SR);q=np.arange(n)/SR;f0=rg.uniform(2700,4700);f1=f0*rg.uniform(.8,1.25);e=np.sin(np.pi*q/l)**.8;c=np.sin(2*np.pi*(f0*q+(f1-f0)*q*q/2/l)+1.2*np.sin(2*np.pi*rg.uniform(25,55)*q));add(c*e,t,.034,p);add(c*e,t+.17,.010,-p);t+=l+rg.uniform(.02,.09)
    # Queralt: urpes i fulles
    for t0,d in E['que']:
        for t in np.arange(t0,t0+d,d/12):
            for _ in range(3):
                n=int(.03*SR);add(bp(no(n),1800,6000)*env(n,.002,.008),t+rg.uniform(0,.05),.10,-.6+1.2*(t-t0)/d)
            n=int(.2*SR);add(bp(no(n),2500,7500)*env(n,.05,.06),t+.06,.035,-.6+1.2*(t-t0)/d)
    # Roc: xap
    for t0 in E['roc']:
        n=int(.7*SR);q=np.arange(n)/SR;add(bp(no(n),400,3000)*env(n,.008,.12),t0,.22,.35)
        for dt,f in((.05,320),(.16,440),(.3,560),(.47,700)):
            n=int(.12*SR);q=np.arange(n)/SR;add(np.sin(2*np.pi*(f*q+f*3.5*q*q))*env(n,.005,.04),t0+dt,.12,.35)
    # foc
    en=S(E['foc'],E['foc']+5);add(lp(no(),260)*en*(.7+.3*np.sin(T*7)),0,.16,-.45)
    for _ in range(150):
        t=E['foc']+(D-E['foc'])*rg.uniform(0,1)**.7;n=int(.02*SR);add(bp(no(n),1200,6500)*env(n,.0008,.004),t,rg.uniform(.05,.3)*np.interp(t,[E['foc'],E['foc']+5],[.1,1]),rg.uniform(-.7,-.2))
    # música misteriosa: coixí greu i campanetes (tot sintetitzat)
    ac=E['ac'];L=(23)/len(ac)
    for i,ch in enumerate(ac+[E['fi']]):
        t0=i*L;d=(L+2.2) if i<len(ac) else 4.4;n=int(d*SR);q=np.arange(n)/SR;e=np.minimum(1,q/1.8)*np.minimum(1,np.maximum(0,d-q)/2)
        for m in ch:
            f=440*2**((m-69)/12);s=sum(np.sin(2*np.pi*f*k*(1+dt)*q+rg.uniform(0,6))*g for k,g in((1,1),(2,.28),(3,.08)) for dt in(-.0017,.0021));add(s*e,t0,.021,rg.uniform(-.5,.5))
    def camp(t,m,vol=.05,p=0):
        f=440*2**((m-69)/12);n=int(2.6*SR);q=np.arange(n)/SR;s=sum(np.sin(2*np.pi*f*k*q)*g*np.exp(-q/dd) for k,g,dd in((1,1,.9),(2.76,.3,.4),(5.4,.1,.15)));s*=np.minimum(1,q/.004)
        for dt,g in((0,1),(.33,.35),(.66,.14)):add(s,t+dt,vol*g,p*(1 if dt!=.33 else -1))
    for t,m in E['cam']:camp(t,m,.042,rg.uniform(-.5,.5))
    for i,m in enumerate(E['fic']):camp(23.0+(-1 if E.get('T')==22 else 0)+.13*i,m,.05,-.4+.12*i)
    f=S(0,1.2)*(1-S(D-1.6,D-.1));out*=f[:,None];out/=max(1e-9,np.abs(out).max())/.82;wavfile.write(f's{v}.wav',SR,(out*32767).astype(np.int16))
pas=lambda a,b:list(np.arange(a,b,np.pi/3.6))
fes(1,dict(riu=(9.5,14,20),pas=pas(.87,22),mus=[(8.0,-.6,1),(17.6,.6,.7)],ales=[(5.4,8.1,-.8,.8),(18.6,20.9,.8,0)],cant=[(2.6,-.5),(6.4,.1),(24.6,.3)],que=[(9.2,2.5)],roc=[15.95],foc=16,ac=[[45,52,57,60],[41,48,57,60],[38,50,57,62],[40,52,56,62]],fi=[45,52,57,61,64],cam=[(1.6,76),(4.2,72),(7.2,77),(10.2,76),(13.1,74),(15.2,69),(18.3,71),(20.6,76)],fic=[69,73,76,81,85]))
fes(2,dict(T=22,riu=(9,13,19),pas=[],mus=[(5.0,.6,.8),(13.0,-.6,1)],ales=[(1.2,6.2,-.3,.4),(7,13.5,.4,-.4),(14.5,20.5,-.3,.5)],cant=[(1.5,-.2),(6.3,.4),(9.5,-.3),(13.6,.2),(18.8,.4),(23.6,.5)],que=[(6.8,1.9),(10.6,1.9)],roc=[15.95],foc=15,ac=[[50,57,62,65],[46,53,62,65],[43,55,58,62],[45,57,61,64]],fi=[50,57,62,66,69],cam=[(.8,74),(2.4,77),(4,81),(5.6,76),(8,74),(9.6,70),(11.2,77),(12.8,74),(14.4,70),(16,67),(17.6,73),(19.2,76),(20.6,81)],fic=[74,78,81,86,90]))
fes(3,dict(riu=(12,14.5,19.5),pas=pas(1.0,18),mus=[(3.2,.5,.7),(8.2,-.5,1),(12.6,.6,.6)],ales=[(4.6,8,-.8,.8),(17,19.6,-.8,.4)],cant=[(5.6,0),(24.8,.3)],que=[(9.2,4.6)],roc=[15.8],foc=16,ac=[[40,47,55,59],[36,48,55,59],[45,52,60,64],[35,47,54,57]],fi=[40,52,56,59,64],cam=[(1.5,71),(4.6,67),(8.9,66),(11.8,71),(14.3,69),(17.1,64),(19.6,66),(21.2,71)],fic=[64,68,71,76,80]))
