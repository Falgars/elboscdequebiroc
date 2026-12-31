# colors, arbres un per un, llum de tarda i vista en perspectiva
from terreny import *
from PIL import Image
D=np.load('/tmp/map/t1.npz'); h=D['h'].astype('f4'); aig=D['aig']; prof=D['prof']; n1=D['n1']; n2=D['n2']
def C3(c): return np.array(c,'f4')/255
gy,gx=np.gradient(G(h,2)); pend=np.hypot(gx,gy)*R
col=np.zeros((H,W,3),'f4')
def mix(m,c):
    global col; m=np.clip(m,0,1)[...,None]; col=col*(1-m)+m*C3(c)
gran=rng.normal(size=(H,W)).astype('f4'); g2=G(gran,1.2)*3
col[:]=C3((104,134,62)); mix(.5+.35*n2,(134,150,74)); mix(np.clip(n1*.5,0,.5),(156,152,88))
mix((h-.30)/.10+.15*n2,(148,148,104)); mix((h-.44)/.10+.25*n2,(150,143,128))
roca=np.clip((pend-.95)/.35,0,1); mix(roca,(141,130,114)); mix(roca*np.clip(.5+n2*.5,0,1)*.6,(100,90,80)); mix(np.clip((h-.62)/.08,0,1)*(1-roca*.6),(232,236,240))
def planta(x,y,rx,ry,p=2): return np.exp(-(((X-x)/rx)**2+((Y-y)/ry)**2)**p)
clar=np.maximum.reduce([planta(.335,.165,.088,.066),planta(.715,.215,.082,.066),planta(.70,.51,.105,.05),planta(.60,.888,.06,.04),planta(.505,.385,.052,.042),planta(.295,.598,.05,.028),planta(.36,-.10,.10,.07)])
mix(clar*.8,(126,160,72))
# hepàtiques i flors als prats
fl=(rng.random((H,W))<.010*clar)&(aig<.5)
# camins
dc=np.full((H,W),9,'f4')
for P in(CAMI,CAMI2,CAMI3,CAMI4): dc=np.minimum(dc,dist(crv(P))[0])
cam=np.clip((.0062-dc)/.0018,0,1); mix(cam,(214,184,132))
# camp de gira-sols: solcs
gs=np.abs((X-.70)*np.cos(.18)+(Y-.51)*np.sin(.18))<.082; gs&=np.abs(-(X-.70)*np.sin(.18)+(Y-.51)*np.cos(.18))<.034; gs&=dc>.010; gs&=aig<.5
# aigua
wd=C3((22,78,104)); wl=C3((86,150,160)); t=np.clip(prof*1.6,0,1)[...,None]; wc=wl*(1-t)+wd*t; col=np.where(aig[...,None]>.5,wc,col)
vora=np.clip(1-distance_transform_edt(aig<.5)/R/.006,0,1)*(aig<.5); mix(vora*.75,(196,182,146))
alt=np.zeros((H,W),'f4'); obj=np.zeros((H,W),'u1')   # alçada de coses damunt del terreny
def bola(x,y,r,a,c,con=False,k=1.):
    j=(x-X0)*R; i=(y-Y0)*R; q=r*R; i0,i1,j0,j1=int(i-q),int(i+q)+2,int(j-q),int(j+q)+2
    if i0<0 or j0<0 or i1>=H or j1>=W: return
    yy,xx=np.mgrid[i0:i1,j0:j1]; d=np.hypot(yy-i,xx-j)/q; m=d<1
    z=a*((1-d) if con else np.sqrt(np.clip(1-d*d,0,1))*.55+.45*m); base=alt[i0:i1,j0:j1]; u=m&(z>base); base[u]=z[u]
    s=col[i0:i1,j0:j1]; v=.86+.25*rng.random(d.shape)[...,None]; s[u]=(np.array(c)*v*(1.06-.28*d[...,None]))[u]; obj[i0:i1,j0:j1][u]=1
TARD=[(180,98,44),(196,132,54),(188,154,66),(156,78,42),(140,140,62),(100,124,56),(80,112,52),(74,104,52)]; PI=[(44,86,58),(52,98,62),(38,76,56),(62,104,64)]
pas=.0098; pts=[]
for y in np.arange(Y0+.01,1.75,pas):
    for x in np.arange(X0+.01,X1-.01,pas): pts.append((x+rng.uniform(-.45,.45)*pas,y+rng.uniform(-.45,.45)*pas))
pts=np.array(pts); ii=((pts[:,1]-Y0)*R).astype(int); jj=((pts[:,0]-X0)*R).astype(int)
cr=((clar*1.05+cam*2+np.clip(1-(dc/.012),0,1)*1.2+np.clip(vora*1.2,0,1)+aig*3+gs*3+roca*1.1+np.clip((h-.50)/.07,0,1)*1.4))[ii,jj]; den=.80+.16*n1[ii,jj]
keep=rng.random(len(pts))<np.clip(den-cr,0,1); n=0
for (x,y),k,i,j in zip(pts,keep,ii,jj):
    if not k: continue
    p=np.clip((h[i,j]-.17)/.13+.10*n1[i,j]+(.35 if x>.62 and y>.12 and y<.45 else 0),.06,.97); e=rng.uniform(.8,1.25); n+=1
    if rng.random()<p: bola(x,y,.0050*e,.0150*e,C3(PI[rng.integers(4)]),True)
    else:
        r=.0068*e; c=C3(TARD[min(7,int(rng.random()**(.62+.3*n2[i,j].clip(-1,1))*8))]); bola(x,y,r,.0078*e,c)
        for _ in range(3): a=rng.uniform(0,6.28); bola(x+np.cos(a)*r*.6,y+np.sin(a)*r*.6,r*.55,.0074*e*rng.uniform(.85,1.1),c*rng.uniform(.88,1.15))
print('arbres',n)
# gira-sols en fileres
for u in np.arange(-.080,.081,.0052):
    for v in np.arange(-.032,.033,.0046):
        x=.70+u*np.cos(.18)-v*np.sin(.18); y=.51+u*np.sin(.18)+v*np.cos(.18); i=int((y-Y0)*R); j=int((x-X0)*R)
        if gs[i,j]: bola(x+rng.uniform(-.0006,.0006),y,.0027,.0075,C3((104,142,52))); bola(x,y-.0004,.0021,.0092,C3((248,190,34))); bola(x,y-.0004,.0008,.0098,C3((96,58,26)))
FL=C3([(158,120,216),(176,142,232),(236,204,92),(150,112,210)]); k=rng.integers(0,8,(H,W)).clip(0,3); 
for di in(0,1):
    for dj in(0,1): m=np.roll(fl,(di,dj),(0,1))&(obj==0)&(cam<.2); col[m]=FL[k[m] if False else np.roll(k,(di,dj),(0,1))[m]]
# pedres blaves al riu (les de Gramàtica) i roques
for q in range(8):   # el pas de pedres
    u=(q+.5)/8; bola(.396+.052*u+rng.uniform(-.001,.001),.2455+.022*u+rng.uniform(-.0025,.0025),.0036,.0045,C3((92,152,212)))
for P,a,b,n_ in((RIU2,.36,.72,46),(RIU1,.05,.95,16),(RIE,.80,.97,24)):
    C=crv(P)
    for s_ in np.linspace(a,b,n_):
        x,y=C[int(s_*599)]; bola(x+rng.uniform(-.010,.010)*(1 if P is not RIU1 else .3),y+rng.uniform(-.004,.004),rng.uniform(.0016,.0027),.0028,C3((86,146,206)))
for _ in range(900):
    x,y=rng.uniform(.0,1.),rng.uniform(.55,1.2); i,j=int((y-Y0)*R),int((x-X0)*R)
    if aig[i,j]<.5 and alt[i,j]==0 and (h[i,j]>.42 or roca[i,j]>.4) and cam[i,j]<.1: bola(x,y,rng.uniform(.0015,.005),rng.uniform(.002,.006),C3((150,142,130)))
# llum: sol baix des de l'esquerra i una mica de davant
T=h+alt; Ts=G(T,.7); gy,gx=np.gradient(Ts); gx*=R; gy*=R; L=np.array([-.62,-.38,.62]); L/=np.linalg.norm(L)
nz=1/np.sqrt(1+gx**2+gy**2); lam=np.clip((-gx*L[0]-gy*L[1]+L[2])*nz,0,1)
T0=T.copy(); T0[:12]=-1; T0[:,:12]=-1; T0[-12:]=-1; T0[:,-12:]=-1; sh=np.zeros((H,W),'f4'); dx,dy=L[0]/np.hypot(*L[:2]),L[1]/np.hypot(*L[:2]); tg=L[2]/np.hypot(*L[:2])
for q in list(range(2,60,2))+list(range(60,520,9)):
    s=np.roll(T0,(-int(round(dy*q)),-int(round(dx*q))),(0,1)); sh=np.maximum(sh,np.clip((s-(T+q/R*tg))*R/ (2+q*.05),0,1))
sh=G(sh,1); ao=np.clip(1-(G(T,14)-T)*26,.55,1.12)
amb=C3((132,152,190))*.62; sol=C3((255,226,178))*1.28
I=col*(amb*ao[...,None]+sol*(lam*(1-sh*.86))[...,None])
w=aig>.5; w&=(alt<=0); I[w]=(col*(.62+.30*(1-sh))[...,None]+ .05*np.clip(G(n2+g2*.15,1.5),0,1)[...,None])[w]
np.savez('/tmp/map/t2.npz',T=T,I=I.astype('f4'),h=h)
Image.fromarray((np.clip(I,0,1)[::-1][::2,::2]*255).astype('u1')).save('/tmp/map/pla.jpg')
