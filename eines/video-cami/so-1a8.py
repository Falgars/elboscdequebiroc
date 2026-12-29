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
    # salts: urpes en agafar impuls, aire, fulles i urpes en caure
    for t0,t1,p in E.get('sal',[]):
        for tt,v0 in((t0,.8),(t1,1)):
            for k in range(6):
                n=int(.03*SR);add(bp(no(n),1800,6000)*env(n,.002,.008),tt+k*.022+rg.uniform(0,.01),.15*v0,p)
            n=int(.4*SR);add(bp(no(n),2300,7500)*env(n,.03,.10),tt+.02,.075*v0,p)
            n=int(.12*SR);add(lp(no(n),220)*env(n,.003,.03),tt,.35*v0,p)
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
def salts(q): 
    r=[];ant=0
    for i,(t,s) in enumerate(q): r.append((t-.68,t,s*.45))
    r.append((q[-1][0]+.42,q[-1][0]+1.1,q[-1][1]*.7)); return r
A4=[[45,52,57,60],[41,48,57,60],[38,50,57,62],[40,52,56,62]];FA=dict(fi=[45,52,57,61,64],fic=[69,73,76,81,85])
fes(4,dict(riu=(9.5,14,20),pas=pas(.87,22),mus=[(2.2,-.7,.6),(6.6,-.6,1),(9.0,.7,.7),(12.4,.6,1),(15.6,-.7,.7),(17.4,-.4,1)],kiu=[(5.0,.7,.8),(8.2,.6,1),(11.0,-.6,.8),(14.6,.7,1),(19.2,-.2,.8)],xot=[(t,.8,.6) for t in np.arange(3.6,20,2.7)],ales=[(5,7.6,-.8,.8)],cant=[(24.8,.3)],que=[],sal=salts([(9.6,-1),(10.6,1),(11.7,-1)]),roc=[15.95],foc=16,ac=A4,cam=[(1.4,76),(4.2,72),(7.6,77),(13.6,74),(16.4,69),(20.6,76)],**FA))
fes(5,dict(riu=(9.5,14,20),pas=pas(.87,22),mus=[(4.0,-.6,.7),(12.0,.6,1),(18.6,.6,.8)],kiu=[(13.4,.6,.7)],ales=[(2.4,5,-.8,.8),(18.6,20.9,.8,0)],cant=[(3.2,0),(24.6,.3)],que=[],sal=salts([(5.6,1),(6.9,-1),(8.1,1),(9.3,-1),(10.5,1),(11.7,-1),(12.9,1),(14.1,-1),(15.2,1),(16.3,-1),(17.4,1),(18.4,-1)]),roc=[16.0],foc=16,ac=[[50,57,62,65],[46,53,62,65],[43,55,58,62],[45,57,61,64]],fi=[50,57,62,66,69],cam=[(1.2,74),(3.4,77),(6.2,81),(8.8,76),(11.2,77),(13.6,74),(16.2,70),(19.4,76),(20.8,81)],fic=[74,78,81,86,90]))
fes(6,dict(riu=(9.5,14,20),pas=[],mus=[(6.6,-.6,1),(13.2,.7,.7),(16.8,-.5,1)],kiu=[(8.4,.7,.6)],xot=[(t,-.8,.5) for t in np.arange(2.4,20,3.3)],ales=[(5.4,8,-.8,.8),(18.6,20.9,.8,0)],cant=[(6.4,.1)],que=[],sal=salts([(9.8,1),(10.9,-1),(12,1)]),roc=[16.0],foc=16,ac=[[41,48,57,64],[43,50,59,62],[40,52,59,64],[45,52,57,64]],fi=[41,53,57,60,64,69],cam=[(3+.62*i,[76,81,84,88,83,79,86,91][(i*5)%8]) for i in range(30)]+[(22.4+.16*i,76+[0,1,5,8,12,13,17,20][i]) for i in range(8)],fic=[69,72,76,81,84,88]))
fes(7,dict(riu=(12,14.5,19.5),pas=pas(1,18),mus=[(1.6,-.3,1),(5.4,.7,.6),(8.4,.6,1),(13.6,.5,1),(17.2,-.6,.6)],kiu=[(6.6,-.7,.7),(12.7,.6,1)],xot=[(t,-.8,.6) for t in np.arange(4.4,19,2.9)],ales=[(4.6,8,-.8,.8),(17,19.6,-.8,.4)],cant=[(24.8,.3)],que=[],sal=[(9.2+1.05*(i+.38),9.2+1.05*(i+1),-.6+.4*i) for i in range(4)],roc=[15.8],foc=16,ac=[[40,47,55,59],[36,48,55,59],[45,52,60,64],[35,47,54,57]],fi=[40,52,56,59,64],cam=[(1.2,71),(4.6,67),(7.6,66),(14.4,71),(17.1,64),(19.6,66),(21.2,71)],fic=[64,68,71,76,80]))
fes(8,dict(riu=(9.5,14,20),pas=pas(.87,22),mus=[(3.2,.5,.8),(11.6,-.6,.7),(14.2,-.6,1),(17.2,-.5,.8)],kiu=[(15.6,.7,.7)],xot=[(t,.8,.5) for t in np.arange(5.6,20,3.1)],ales=[(4.6,8,-.8,.8),(18.6,20.9,.8,0)],cant=[(5.6,0),(24.6,.3)],que=[],sal=salts([(9.9,-1),(11,1),(12.1,-1),(13.2,1)]),roc=[16.05],foc=16,ac=A4,cam=[(1.5,76),(4.2,72),(7.0,77),(9.0,64),(13.8,74),(16,69),(18.3,71),(20.6,76)],**FA))
