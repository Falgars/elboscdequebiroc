# MAPA DEL BOSC (31-12-2026): relleu calculat amb numpy, vist des de l'aire. Cap imatge de fora.
# x: 0 esquerra - 1 dreta · y: 0 davant - 1 darrere (el cim)
import numpy as np
from scipy.ndimage import gaussian_filter as G, minimum_filter, distance_transform_edt, map_coordinates, zoom
from scipy.interpolate import splprep, splev
R=1700; X0,X1,Y0,Y1=-.62,1.58,-.34,2.25
W=int((X1-X0)*R); H=int((Y1-Y0)*R); rng=np.random.default_rng(7)
xs=np.linspace(X0,X1,W,dtype='f4'); ys=np.linspace(Y0,Y1,H,dtype='f4'); X,Y=np.meshgrid(xs,ys)
def fbm(s,oct,seed,p=.5):
    r=np.random.default_rng(seed); o=np.zeros((H,W),'f4'); a=1
    for k in range(oct):
        n=(max(4,int((Y1-Y0)*s*2**k)+3),max(4,int((X1-X0)*s*2**k)+3)); g=r.normal(size=n).astype('f4')
        o+=a*zoom(g,(H/n[0],W/n[1]),order=3 if n[0]<400 else 1)[:H,:W]; a*=p
    return o
def bony(x,y,rx,ry,h,p=1.): return h*np.exp(-(((X-x)/rx)**2+((Y-y)/ry)**2)**p)
def crv(P,n=600):
    P=np.array(P); t,_=splprep(P.T,s=0,k=min(3,len(P)-1)); return np.array(splev(np.linspace(0,1,n),t)).T
def dist(C):
    m=np.ones((H,W),bool); i=np.clip(((C[:,1]-Y0)*R).astype(int),0,H-1); j=np.clip(((C[:,0]-X0)*R).astype(int),0,W-1); m[i,j]=False
    d,(a,b)=distance_transform_edt(m,return_indices=True); lab=np.zeros((H,W),'f4'); lab[i,j]=np.linspace(0,1,len(C)); return (d/R).astype('f4'),lab[a,b]
RIU1=[(.565,.865),(.53,.80),(.44,.765),(.385,.705),(.325,.665)]                         # del cim a la boca de la cova
RIU2=[(.285,.575),(.30,.52),(.355,.455),(.36,.385),(.42,.31),(.425,.21),(.50,.12),(.53,.02),(.62,-.14),(.60,-.34)]  # de la cova a la clariana i avall
RIE=[(.70,.835),(.725,.76),(.765,.69),(.86,.62),(.885,.52),(.80,.435),(.70,.375),(.615,.30),(.60,.20),(.53,.085)]   # el rierol de la cabana
CAMI=[(.40,-.34),(.37,-.12),(.30,-.02),(.31,.08),(.32,.17),(.39,.243)]
CAMI4=[(.452,.268),(.485,.30),(.505,.345),(.505,.40)]
CAMI2=[(.335,.655),(.36,.735),(.43,.80),(.50,.865),(.585,.885),(.655,.835),(.71,.755),(.775,.70),(.80,.62),(.755,.54),(.765,.46),(.745,.395)]
CAMI3=[(.64,.315),(.665,.27),(.70,.235)]
if __name__=='__main__':
    n1=fbm(3,6,1); n2=fbm(14,5,2)
    h=.030*n1*np.clip(.35+Y,.3,1.6)+.0045*n2
    h+=.05*Y.clip(0)+bony(.58,.93,.21,.17,.33,.72)+bony(.30,.72,.13,.07,.085)+bony(.90,.88,.2,.2,.15)+bony(.10,.95,.2,.2,.16)+bony(-.12,.6,.16,.35,.11)+bony(1.15,.45,.17,.4,.10)
    back=np.clip((Y-1.12)/.6,0,1)
    h+=back*(.20+.13*np.abs(fbm(4,6,5)))+np.clip((Y-1.45)/.5,0,1)*.14
    # cingle de la cova (mira cap a nosaltres)
    cl=1/(1+np.exp(np.clip(-(Y-(.628+.012*np.sin(X*30)+.008*n1))/.004,-60,60))); lat=np.exp(-((X-.30)/.105)**4)
    h+=lat*(cl*.062-.02)
    # planes: clariana, roure, cabana, gira-sols, cim
    def pla(x,y,rx,ry,f=1):
        global h
        w=np.exp(-((((X-x)/rx)**2+((Y-y)/ry)**2)**2)); i=int((y-Y0)*R); j=int((x-X0)*R); h=h*(1-w*f)+w*f*float(G(h[i-60:i+60,j-60:j+60],15)[60,60])
    for a in((.335,.17,.10,.075),(.505,.41,.07,.055),(.715,.225,.10,.075),(.70,.51,.12,.06),(.60,.89,.045,.03)): pla(*a)
    # rius
    aig=np.zeros((H,W),'f4'); prof=np.zeros((H,W),'f4')
    def riu(P,w0,w1,fons,zz=None):
        global h
        C=crv(P); d,s=dist(C); i=((C[:,1]-Y0)*R).astype(int).clip(0,H-1); j=((C[:,0]-X0)*R).astype(int).clip(0,W-1)
        z=G(minimum_filter(h[::4,::4],23),2)[i//4,j//4]; z=np.minimum.accumulate(z)-fons; z=np.convolve(np.pad(z,20,'edge'),np.ones(41)/41,'valid'); z=np.minimum.accumulate(z)
        zr=np.interp(s.ravel(),np.linspace(0,1,len(z)),z).reshape(s.shape).astype('f4'); zr=np.where(d<.0,zr,G(zr,7)); w=(w0+(w1-w0)*s)*(1+.18*n2)
        if zz is not None: w=w+zz(s)
        riba=np.clip((d-w)/(.075),0,1); riba=riba*riba*(3-2*riba); b=zr+.0012+(h-zr-.0012)*riba; h=b; m=d<w; h=np.where(m,zr,h); aig[m]=1; prof[m]=np.maximum(prof,np.clip((1-d/w),0,1))[m]
    toll=lambda s:.030*np.exp(-((s-.24)/.10)**2)
    riu(RIU1,.004,.009,.006); riu(RIU2,.012,.021,.004,toll); 
    llac=lambda s:.026*np.exp(-((s-.70)/.075)**2)
    riu(RIE,.004,.010,.010,llac)
    # gorja del pont de corda
    d,_=dist(crv([(.725,.79),(.735,.745),(.76,.70),(.80,.665)])); gj=np.exp(-(d/.013)**2)*.045; h=h-gj*(1-aig)-gj*aig
    np.savez('/tmp/map/t1.npz',h=h,aig=aig,prof=prof,n1=n1,n2=n2)
    print(h.shape,h.min(),h.max())
