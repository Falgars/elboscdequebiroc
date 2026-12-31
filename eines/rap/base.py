# base de rap feta amb codi: bombo, caixa, plats, baix i piano elèctric. Cap mostra de fora. La marimba marca on va cada paraula.
import numpy as np, json, wave
L=json.load(open('lletra.json')); SR=44100; B=60/L['bpm']; N=L['intro']+len(L['versos']); T=(N*4+3.2)*B; n=int(T*SR); rng=np.random.default_rng(4); mus=np.zeros((n,2)); veu=np.zeros((n,2))
def posa(o,s,t,v=1,p=0.):
    i=int(t*SR)
    if i>=n or i<0: return
    s=s[:n-i]; o[i:i+len(s),0]+=s*v*(1-max(0,p)); o[i:i+len(s),1]+=s*v*(1+min(0,p))
def tt(d): return np.arange(int(d*SR))/SR
def lp(x,k): 
    from scipy.signal import butter,sosfilt; return sosfilt(butter(2,k/(SR/2),output='sos'),x)
def hp(x,k):
    from scipy.signal import butter,sosfilt; return sosfilt(butter(2,k/(SR/2),'high',output='sos'),x)
t=tt(.34); KICK=np.sin(2*np.pi*(48*t+(135/28)*(1-np.exp(-28*t))))*np.exp(-9*t)+.25*hp(rng.normal(size=len(t)),2000)*np.exp(-300*t)
t=tt(.24); SN=.75*hp(rng.normal(size=len(t)),1300)*np.exp(-19*t)+.6*np.sin(2*np.pi*188*t)*np.exp(-26*t); SN=np.tanh(SN*1.2)
def hat(d): t=tt(d+.03); return hp(rng.normal(size=len(t)),7500)*np.exp(-t/d*2.4)
def f(m): return 440*2**((m-69)/12)
def rho(m,d):
    t=tt(d); w=2*np.pi*f(m); e=np.exp(-1.5*t)*np.minimum(1,t/.006); r=np.minimum(1,(d-t)/.05).clip(0); return np.sin(w*t+1.1*np.exp(-5*t)*np.sin(w*t)+.35*np.exp(-16*t)*np.sin(7*w*t))*e*r*(1+.12*np.sin(2*np.pi*4.6*t))
def bas(m,d): t=tt(d); w=2*np.pi*f(m); return np.tanh(1.6*(np.sin(w*t)+.28*np.sin(2*w*t)))*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.03).clip(0)*np.exp(-.9*t)
def mar(m): t=tt(.42); w=2*np.pi*f(m); return (np.sin(w*t)*np.exp(-8*t)+.32*np.sin(3.93*w*t)*np.exp(-24*t))*np.minimum(1,t/.002)
AC=[([57,60,64,67],33),([53,57,60,64],29),([55,59,62,65],31),([52,55,59,62],28)]   # la m7 · fa maj7 · sol 7 · mi m7
sw=.075*B
for b in range(N):
    o=b*4*B; ch,bx=AC[b%4]; ple=b>=1
    for q in ([0,1.5,2.5] if b%2==0 else [0,.75,2.5]) if ple else [0]: posa(mus,KICK,o+q*B,.95)
    if ple:
        for q in(1,3): posa(mus,SN,o+q*B,.42)
        if b%4==3: posa(mus,SN,o+3.75*B,.2)
    for q in range(8): posa(mus,hat(.035 if q%2==0 else .055),o+q*B/2+(sw if q%2 else 0),.13 if q%2==0 else .085,.3)
    for m in ch: posa(mus,rho(m,1.9*B),o,.085,-.25); posa(mus,rho(m,1.2*B),o+2.5*B,.07,.25)
    for q,d in((0,1.3),(1.5,.6),(2.5,.9)): posa(mus,bas(bx+(12 if q==1.5 else 0),d*B),o+q*B,.27 if ple else .16)
fi=N*4*B
for m in(57,60,64,69,72): posa(mus,rho(m,3*B),fi,.12)
posa(mus,KICK,fi,.95); posa(mus,bas(33,2.4*B),fi,.3)
ESC=[69,72,76,72,69,76,74,72]
for i,v in enumerate(L['versos']):
    for k,w in enumerate(v): m=(ESC[(i+k)%8] if k<len(v)-1 else (76 if i%2==0 else 69)); posa(veu,mar(m),((L['intro']+i)*4+w[1])*B,.24 if k<len(v)-1 else .32)
e=np.zeros(n); r=int(.19*SR); mix=mus+veu; eco=np.zeros_like(mix); eco[r:]=veu[:-r]*.18; mix=np.tanh((mix+eco)*1.05); mix/=np.abs(mix).max()/.92; k=int(.5*SR); mix[-k:]*=np.linspace(1,0,k)[:,None]
with wave.open('/tmp/rap.wav','wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes())
print(T,np.sqrt((mix**2).mean()))
