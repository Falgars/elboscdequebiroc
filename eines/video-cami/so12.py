import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;D=32.5;N=int(SR*D);T=np.arange(N)/SR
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
    # vent suau, al ritme d'una respiracio tranquil.la (10 s)
    re=.5-.5*np.cos(2*np.pi*T/10);add(bp(no(),200,620)*(.25+.75*re),0,.075,-.1);add(bp(no(),1800,4200)*re**2,0,.010,.2)
    for f,p,ph in((3900,-.6,0),(4300,.6,.5)):add(np.sin(2*np.pi*f*T)*(.5+.5*np.sin(2*np.pi*22*T))**2*np.maximum(0,np.sin(2*np.pi*(.42+ph*.09)*T+ph*5))**.6*S(5,14),0,.0045,p)
    # rierol
    a,b,c=E['riu'];ri=bp(no(),500,2600)*(.7+.3*lp(np.abs(no()),7)*1.2);en=S(a,b)*(1-(1-.45)*S(c,c+3));add(ri*en,0,.055*E['rv'],.35);add(bp(no(),160,480)*(.75+.25*np.sin(T*.9))*en,0,.05*E['rv'],.1);add(bp(no(),700,1900)*(.6+.4*np.sin(T*1.7+1))*en,0,.03*E['rv'],-.35)
    for _ in range(int(230*E['rv'])):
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
            n=int(.09*SR);u=(t-t0)/(t1-t0);add(bp(no(n),300,1500)*env(n,.02,.03),t,.035*min(1,u*6+.3,(1-u)*6+.3),p0+(p1-p0)*u);t+=2*np.pi/11
    for t0,p in E['cant']:
        t=t0
        for k in range(9):
            l=rg.uniform(.06,.16);n=int(l*SR);q=np.arange(n)/SR;f0=rg.uniform(2700,4700);f1=f0*rg.uniform(.8,1.25);e=np.sin(np.pi*q/l)**.8;c=np.sin(2*np.pi*(f0*q+(f1-f0)*q*q/2/l)+1.2*np.sin(2*np.pi*rg.uniform(25,55)*q));add(c*e,t,.013,p);add(c*e,t+.25,.006,-p);t+=l+rg.uniform(.02,.09)
    # Queralt: urpes i fulles
    for t0,d in E['que']:
        for t in np.arange(t0,t0+d,d/12):
            for _ in range(3):
                n=int(.03*SR);add(bp(no(n),1800,6000)*env(n,.002,.008),t+rg.uniform(0,.05),.10,-.6+1.2*(t-t0)/d)
            n=int(.2*SR);add(bp(no(n),2500,7500)*env(n,.05,.06),t+.06,.035,-.6+1.2*(t-t0)/d)
    # salts: urpes en agafar impuls, aire, fulles i urpes en caure
    for t0,t1,p in E.get('sal',[]):
        for tt,v0 in((t0,.8),(t1,1)):
            for k in range(6):
                n=int(.03*SR);add(bp(no(n),1800,6000)*env(n,.002,.008),tt+k*.022+rg.uniform(0,.01),.07*v0,p)
            n=int(.4*SR);add(bp(no(n),2300,7500)*env(n,.03,.10),tt+.02,.05*v0,p)
            n=int(.12*SR);add(lp(no(n),220)*env(n,.003,.03),tt,.14*v0,p)
    # xot (un sol to, curt) i crit del gamarus
    for t,p,vol in E.get('xot',[]):
        n=int(.3*SR);z=np.arange(n)/SR;e=np.sin(np.pi*np.minimum(1,z/.26))**.7*(z<.26);h=np.sin(2*np.pi*(1320*z-90*z*z))
        for d,g in((0,1),(.23,.3),(.47,.13)):add(h*e,t+d,.04*vol*g,p*(1-d))
    for t,p,vol in E.get('kiu',[]):
        for dt,l,f0,f1 in((0,.09,900,1150),(.13,.24,1250,820)):
            n=int(l*SR);z=np.arange(n)/SR;h=np.sin(2*np.pi*(f0*z+(f1-f0)*z*z/2/l))+.3*np.sin(4*np.pi*(f0*z+(f1-f0)*z*z/2/l));e=np.sin(np.pi*z/l)**.6
            for d,g in((0,1),(.27,.25)):add(h*e,t+dt+d,.04*vol*g,p)
    # Roc: xap
    for t0 in E['roc']:
        n=int(.7*SR);q=np.arange(n)/SR;add(bp(no(n),400,1800)*env(n,.03,.14),t0,.07,.35)
        for dt,f in((.05,320),(.16,440),(.3,560),(.47,700)):
            n=int(.12*SR);q=np.arange(n)/SR;add(np.sin(2*np.pi*(f*q+f*3.5*q*q))*env(n,.005,.04),t0+dt,.12,.35)
    # foc
    en=S(E['foc'],E['foc']+5);add(lp(no(),260)*en*(.7+.3*np.sin(T*7)),0,.16,-.45)
    for _ in range(150):
        t=E['foc']+(D-E['foc'])*rg.uniform(0,1)**.7;n=int(.02*SR);add(bp(no(n),1200,6500)*env(n,.0008,.004),t,rg.uniform(.05,.3)*np.interp(t,[E['foc'],E['foc']+5],[.1,1]),rg.uniform(-.7,-.2))
    # música misteriosa: coixí greu i campanetes (tot sintetitzat)
    ac=E['ac'];L=27/len(ac)
    for i,ch in enumerate(ac+[E['fi']]):
        t0=i*L;d=(L+3) if i<len(ac) else 8;n=int(d*SR);q=np.arange(n)/SR;e=np.minimum(1,q/3)*np.minimum(1,np.maximum(0,d-q)/3)
        for m in ch:
            f=440*2**((m-69)/12);s=sum(np.sin(2*np.pi*f*k*(1+dt)*q+rg.uniform(0,6))*g for k,g in((1,1),(2,.28),(3,.08)) for dt in(-.0017,.0021));add(s*e,t0,.021,rg.uniform(-.5,.5))
    def camp(t,m,vol=.05,p=0):
        f=440*2**((m-69)/12);n=int(2.6*SR);q=np.arange(n)/SR;s=sum(np.sin(2*np.pi*f*k*q)*g*np.exp(-q/dd) for k,g,dd in((1,1,.9),(2.76,.3,.4),(5.4,.1,.15)));s*=np.minimum(1,q/.004)
        for dt,g in((0,1),(.33,.35),(.66,.14)):add(s,t+dt,vol*g,p*(1 if dt!=.33 else -1))
    for t,m in E['cam']:camp(t,m,.042*E.get('mu',1),rg.uniform(-.5,.5))
    for i,m in enumerate(E['fic']):camp(27.0+.28*i,m,.05,-.4+.12*i)
    f=S(0,3)*(1-S(D-3,D-.1));out*=f[:,None];out/=max(1e-9,np.abs(out).max())/.62;wavfile.write(f's{v}.wav',SR,(out*32767).astype(np.int16))



def arp(ac,pat,pas_,ini=.2):
    L=27/len(ac);o=[]
    for i,ch in enumerate(ac):
        u=[c+12 for c in ch[1:]]
        for k,n in enumerate(pat):
            if n is not None:o.append((ini+i*L+k*pas_,u[n]))
    return o
sal=lambda P:[(t-1.05,t,s*.4) for t,s in P]
bots=lambda a,z:[(i*1.25+.56,i*1.25+1.25,-.25) for i in range(int(a/1.25),int(z/1.25))]
ac=[[41,53,57,60,64],[46,53,58,62,65],[48,52,55,60,67],[50,53,57,60,65],[46,53,58,62,69],[48,55,58,64,67]]
fes(10,dict(rv=1.9,mu=.75,riu=(0,2.5,24),pas=[],mus=[],ales=[(4,24,-.2,.3)],cant=[(6.5,.3),(16,-.3),(23,.2)],que=[],sal=sal([(10.6,1),(13.2,-1)]),roc=[20.6],foc=15,ac=ac,fi=[41,53,57,60,65,69],cam=arp(ac,[0,1,2,3],1.0),fic=[65,69,72,77,81,84]))
ac=[[43,55,59,62,66],[48,55,60,64,67],[43,55,59,62,67],[45,54,57,62,69],[48,55,60,64,71],[50,54,57,62,66]]
fes(11,dict(rv=1.35,riu=(0,2.5,24),pas=[],mus=[],ales=[(4,24,-.2,.3)],cant=[(7.5,.3),(18.5,-.3)],que=[],sal=bots(2.5,21.5),roc=[20.8],foc=15,ac=ac,fi=[43,55,59,62,67,71],cam=arp(ac,[0,2,1,3,2],.85)+[(26+.3*i,[79,83,86,91,88,95,91,98][i]) for i in range(8)],fic=[67,71,74,79,83,86]))
ac=[[38,50,57,62,66],[43,55,59,62,67],[38,50,57,62,69],[45,52,57,61,64],[43,55,59,62,71],[45,52,57,61,64]]
fes(12,dict(rv=1.7,riu=(0,2.5,23),pas=[],mus=[],ales=[(3,22,-.2,.3)],cant=[(5.5,.3),(14,-.2),(22,.3)],que=[],sal=bots(5,23),roc=[17.0],foc=14,ac=ac,fi=[38,50,57,62,66,69],cam=arp(ac,[0,2,3,2,1],.85),fic=[62,66,69,74,78,81]))
