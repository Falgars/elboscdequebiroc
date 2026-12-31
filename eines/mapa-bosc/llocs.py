# els llocs, el camí i els noms, damunt de la vista
from vista import *
from PIL import ImageDraw, ImageFont, ImageFilter, ImageChops
D=np.load('/tmp/map/t2.npz'); hz=D['h']; r=np.random.default_rng(3); K=3
def z(x,y): return float(hz[int((y-Y0)*R),int((x-X0)*R)])
def p(x,y,dz=0): a,b=P(x,y,z(x,y)+dz); return a,b
base=Image.open('/tmp/map/vista.png').convert('RGBA')
LUM=np.array([-.55,-.55,.63])
def boles(L,w,h):   # esferes amb relleu: (x,y,z,r,color)
    Z=np.full((h,w),-1e9); C=np.zeros((h,w,4))
    for x,y,zz,rr,c in L:
        i0,i1,j0,j1=int(max(0,y-rr)),int(min(h,y+rr+1)),int(max(0,x-rr)),int(min(w,x+rr+1))
        if i1<=i0 or j1<=j0: continue
        yy,xx=np.mgrid[i0:i1,j0:j1]; a=(xx-x)/rr; b=(yy-y)/rr; q=1-a*a-b*b; m=q>0; n=np.sqrt(q.clip(0)); d=zz+n*rr; u=m&(d>Z[i0:i1,j0:j1])
        l=np.clip(a*LUM[0]+b*LUM[1]+n*LUM[2],0,1); v=(.42+.78*l)*(.9+.2*r.random(a.shape)); Z[i0:i1,j0:j1][u]=d[u]; s=C[i0:i1,j0:j1]
        s[u,:3]=(np.array(c)/255*v[...,None])[u]; s[u,3]=1
    return C,Z
def im(C): return Image.fromarray((np.clip(C,0,1)*255).astype('u1'),'RGBA')
def posa(s,x,y,w=None):   # x,y = centre de baix
    s=s.resize((s.width//K,s.height//K),Image.LANCZOS); base.alpha_composite(s,(int(x-s.width/2),int(y-s.height)))
def ombra(x,y,rx,ry,a=120):
    o=Image.new('RGBA',base.size,(0,0,0,0)); ImageDraw.Draw(o).ellipse((x-rx,y-ry,x+rx,y+ry),fill=(14,26,18,a)); base.alpha_composite(o.filter(ImageFilter.GaussianBlur(ry*.35)))
def llum(x,y,rr,c,a):
    yy,xx=np.mgrid[0:base.height,0:base.width]; q=np.exp(-(((xx-x)/rr)**2+((yy-y)/(rr*.75))**2)*2.2)*a
    global_=np.asarray(base).astype('f4'); global_[...,:3]+=q[...,None]*np.array(c); return Image.fromarray(np.clip(global_,0,255).astype('u1'),'RGBA')
def capa(W_,H_,verds,n=5200,rr=(5,11)):
    L=[]; lob_=[(r.uniform(0,6.283),np.sqrt(r.uniform(.05,1)),r.uniform(.78,1.18)) for _ in range(26)]; cx,cy=W_/2,H_/2
    for _ in range(n):
        t=r.uniform(0,6.283); u=np.sqrt(r.uniform(0,1)); lob=1+.10*np.sin(t*5+1)+.06*np.sin(t*9); x=cx+np.cos(t)*u*W_*.43*lob; y=cy+np.sin(t)*u*H_*.41*lob; zz=np.sqrt(max(0,1-u*u))*H_*.42; q=r.uniform(*rr); k_=min(range(26),key=lambda i:(np.cos(lob_[i][0])*lob_[i][1]-np.cos(t)*u)**2+(np.sin(lob_[i][0])*lob_[i][1]-np.sin(t)*u)**2); bx,by=np.cos(t)*u-np.cos(lob_[k_][0])*lob_[k_][1],np.sin(t)*u-np.sin(lob_[k_][0])*lob_[k_][1]; zz+=(.16-bx*bx-by*by)*H_*.35
        c=np.array(verds[r.integers(len(verds))])*lob_[k_][2]*np.clip(1-1.1*(bx+by),.55,1.3)*(.80+.32*(1-y/H_)+.16*(1-x/W_)); L.append((x,y,zz,q,c))
    return boles(L,W_,H_)[0]
V=[(86,122,48),(98,136,54),(76,110,46),(112,142,58),(92,128,50),(84,118,48),(188,132,54)]
# ---------- EL ROURE ----------
def roure():
    W_,H_=330*K,400*K; I=np.zeros((H_,W_,4)); yy,xx=np.mgrid[0:H_,0:W_].astype('f4'); t0,t1=150*K,H_-14*K; q=((yy-t0)/(t1-t0)).clip(0,1)
    wd=(46+10*(1-q)**2+34*np.clip((q-.74)/.26,0,1)**2.2)*K; a=(xx-W_/2+3*K*np.sin(yy/50/K))/wd; m=(np.abs(a)<1)&(yy>t0)&(yy<t1-10*K*np.abs(np.sin(a*7))*(q>.9))
    esc=np.sin(a*26+2.2*np.sin(yy/(17*K))+r.normal(size=(H_,1))*.12); l=np.clip(.95-.55*a-.35*a*a,.22,1.15)*(.84+.16*esc)*(.95+.1*r.random((H_,W_))); I[m,:3]=(np.array([.50,.345,.21])*l[...,None])[m]; I[m,3]=1
    s=im(I); d=ImageDraw.Draw(s); c=W_/2; k=K
    # escales en ziga-zaga amb barana
    def esc_(x0,y0,x1,y1,n):
        for i in range(n):
            u=i/(n-1); x=x0+(x1-x0)*u; y=y0+(y1-y0)*u; d.rectangle((x-6*k,y,x+6*k,y+3.2*k),fill=(214,158,92),outline=(92,58,28),width=k//2)
        d.line((x0,y0-13*k,x1,y1-13*k),fill=(232,206,160),width=int(1.6*k)); 
        for i in range(0,n,2): u=i/(n-1); x=x0+(x1-x0)*u; y=y0+(y1-y0)*u; d.line((x,y,x,y-13*k),fill=(150,100,56),width=k)
    esc_(c+74*k,378*k,c-50*k,318*k,13); esc_(c-50*k,316*k,c+50*k,262*k,11)
    d.rounded_rectangle((c-62*k,258*k,c+66*k,266*k),3*k,fill=(190,132,74),outline=(84,52,26),width=k)
    for x in range(-58,64,15): d.line((c+x*k,258*k,c+x*k,245*k),fill=(150,100,56),width=int(1.4*k))
    d.line((c-60*k,245*k,c+64*k,245*k),fill=(226,196,146),width=int(1.8*k))
    # porta de dalt
    d.rounded_rectangle((c-19*k,200*k,c+19*k,258*k),19*k,fill=(74,112,56)); d.rounded_rectangle((c-14*k,206*k,c+14*k,258*k),14*k,fill=(168,92,44)); 
    for x in(-5,4): d.line((c+x*k,208*k,c+x*k,257*k),fill=(120,62,28),width=k)
    d.ellipse((c-5*k,215*k,c+5*k,225*k),fill=(255,214,120)); d.ellipse((c+7*k,234*k,c+10*k,237*k),fill=(250,220,140))
    for x,y,q_ in((-30,226,8),(34,222,8),(-18,292,8),(24,304,7),(-2,184,8)): d.ellipse((c+(x-q_)*k,(y-q_)*k,c+(x+q_)*k,(y+q_)*k),fill=(255,206,104),outline=(150,48,34),width=int(2.4*k)); d.line((c+x*k,(y-q_)*k,c+x*k,(y+q_)*k),fill=(150,48,34),width=k)
    # forat petit de baix i bústia
    d.ellipse((c-20*k,336*k,c+6*k,372*k),fill=(40,24,14),outline=(112,74,42),width=2*k)
    d.line((c-62*k,384*k,c-62*k,362*k),fill=(104,70,40),width=3*k); d.rounded_rectangle((c-74*k,350*k,c-50*k,365*k),5*k,fill=(196,48,40),outline=(110,20,18),width=k)
    cp=im(capa(W_,215*K,V)); s.alpha_composite(cp,(0,0)); return s
x,y=p(.508,.392); ombra(x+46,y-8,150,46); posa(roure(),x,y+16)
base=llum(x,y-140,70,(255,190,90),.30)
# ---------- arbre del cim amb el niu del Biel ----------
def arbre(w_,h_,v,niu=False):
    W_,H_=w_*K,h_*K; s=Image.new('RGBA',(W_,H_),(0,0,0,0)); d=ImageDraw.Draw(s); c=W_/2; d.polygon([(c-6*K,H_*.5),(c+6*K,H_*.5),(c+11*K,H_),(c-11*K,H_)],fill=(104,72,44)); s.alpha_composite(im(capa(W_,int(H_*.78),v,2400,(4,8))),(0,0))
    if niu: d=ImageDraw.Draw(s); x,y=c+6*K,H_*.34; d.ellipse((x-17*K,y-4*K,x+17*K,y+11*K),fill=(122,84,48),outline=(74,48,26),width=K); d.ellipse((x-13*K,y-4*K,x+13*K,y+3*K),fill=(58,38,22)); d.ellipse((x-9*K,y-15*K,x+9*K,y+1*K),fill=(112,82,58)); d.ellipse((x-7*K,y-11*K,x+7*K,y+1*K),fill=(222,92,40)); d.ellipse((x+1*K,y-12*K,x+4*K,y-9*K),fill=(20,14,10))
    return s
x,y=p(.625,.905); ombra(x+16,y-3,44,13); posa(arbre(112,136,V[:4],True),x,y+4)
# foc (clariana, cim, cabana)
def foc(x,y,e=1.):
    global base
    base=llum(x,y-8*e,95*e,(255,140,44),.40); s=Image.new('RGBA',(60*K,64*K),(0,0,0,0)); d=ImageDraw.Draw(s); c=30*K
    for i in range(11): t=i/11*6.283; a,b=c+np.cos(t)*21*K,52*K+np.sin(t)*8*K; d.ellipse((a-5*K,b-4*K,a+5*K,b+4*K),fill=(150,146,140),outline=(80,76,72),width=K//2+1)
    d.line((c-13*K,54*K,c+12*K,48*K),fill=(86,54,30),width=5*K); d.line((c+13*K,54*K,c-12*K,48*K),fill=(104,66,36),width=5*K)
    for q,co in((1,(240,110,30)),(.68,(255,176,48)),(.36,(255,238,160))): d.polygon([(c-12*K*q,50*K),(c-13*K*q,(50-16*q)*K),(c-6*K*q,(50-24*q)*K),(c-4*K*q,(50-33*q)*K),(c+3*K*q,(50-42*q)*K),(c+6*K*q,(50-27*q)*K),(c+13*K*q,(50-18*q)*K),(c+11*K*q,50*K)],fill=co)
    s=s.filter(ImageFilter.GaussianBlur(.8)); s=s.resize((int(s.width*e),int(s.height*e))); posa(s,x,y+10*e)
foc(*p(.350,.150),1.25); foc(*p(.572,.878),.7)
# ---------- LA CABANA ----------
def cabana():
    W_,H_=230*K,200*K; s=Image.new('RGBA',(W_,H_),(0,0,0,0)); d=ImageDraw.Draw(s); k=K
    A=[(34,96),(126,96),(126,178),(34,178)]   # façana
    def q(L): return [(a*k,b*k) for a,b in L]
    d.rectangle((168*k,22*k,184*k,74*k),fill=(120,106,96)); 
    for i in range(6): d.line((168*k,(28+i*8)*k,184*k,(28+i*8)*k),fill=(84,72,66),width=k)
    d.rectangle((165*k,18*k,187*k,25*k),fill=(98,86,78))
    for i in range(9):   # troncs del costat i de la façana
        y0=96+i*9.1; d.polygon(q([(126,y0),(204,y0-9),(204,y0),(126,y0+9)]),fill=(112-i,72,40),outline=(66,40,20)); d.rounded_rectangle((30*k,y0*k,130*k,(y0+9.2)*k),4*k,fill=(172-(i%2)*10,114-(i%2)*8,62),outline=(92,56,28),width=k); d.line((33*k,(y0+2.4)*k,127*k,(y0+2.4)*k),fill=(204,146,86),width=k)
        d.ellipse((124*k,y0*k,133*k,(y0+9)*k),fill=(222,170,108),outline=(92,56,28),width=k)
    d.polygon(q([(30,97),(80,40),(130,97)]),fill=(160,104,56),outline=(92,56,28)); 
    for i in range(1,6): w=50*(1-i/6.4); yy=97-i*9; d.line(((80-w)*k,yy*k,(80+w)*k,yy*k),fill=(104,64,32),width=int(1.4*k))
    d.polygon(q([(80,30),(156,22),(216,86),(132,100)]),fill=(98,66,46)); 
    for i in range(1,8): u=i/8; d.line(((80+52*u)*k,(30+70*u)*k,(156+60*u)*k,(22+64*u)*k),fill=(70,46,30),width=int(1.6*k))
    for i in range(24): u,v=r.random(),r.random(); a,b=80+52*u+(76+8*u)*v,30+70*u-(8+6*u)*v; d.ellipse(((a-5)*k,(b-2)*k,(a+5)*k,(b+2)*k),fill=(98,120,58,150))
    d.line(q([(80,31),(24,100)]),fill=(122,82,54),width=7*k); d.line(q([(80,31),(133,101)]),fill=(134,92,60),width=6*k)
    d.rounded_rectangle((88*k,126*k,114*k,178*k),4*k,fill=(120,70,36),outline=(64,36,18),width=2*k); d.ellipse((107*k,152*k,111*k,156*k),fill=(246,214,130))
    d.rectangle((44*k,122*k,76*k,150*k),fill=(255,214,116),outline=(92,54,26),width=3*k); d.line((60*k,122*k,60*k,150*k),fill=(92,54,26),width=2*k); d.line((44*k,136*k,76*k,136*k),fill=(92,54,26),width=2*k)
    d.ellipse((71*k,66*k,89*k,84*k),fill=(255,214,116),outline=(92,54,26),width=2*k); return s
x,y=p(.735,.222); ombra(x+34,y-10,104,30); posa(cabana(),x,y+8); base=llum(x-46,y-52,60,(255,190,90),.40)
f=Image.new('RGBA',base.size,(0,0,0,0)); d=ImageDraw.Draw(f)
for i in range(15): u=i/14; a,b=x+61+26*np.sin(u*2.6)*u+34*u,y-178-125*u; q=7+17*u; d.ellipse((a-q,b-q,a+q,b+q),fill=(244,244,240,int(120*(1-u)**.8)))
base.alpha_composite(f.filter(ImageFilter.GaussianBlur(6)))
# camí de pissarra fins a la porta
d=ImageDraw.Draw(base)
for i in range(8): u=i/7; a,b=x-12+9*np.sin(u*4)+16*u,y+15+u*62; q=9+3*u; d.ellipse((a-q,b-q*.42,a+q,b+q*.42),fill=(62,68,74),outline=(34,38,42),width=1)
foc(*p(.668,.172),.9)
# ---------- LA COVA ----------
x,y=p(.287,.592); W_,H_=250*K,190*K; L=[]
for _ in range(900):
    t=r.uniform(-.10,3.24); e=.90+.55*r.random()*(1+.18*np.sin(t*5)); q=r.uniform(3,16)*K*r.uniform(.6,1); g=r.uniform(.78,1.12); L.append((W_/2+np.cos(t)*76*K*e,H_-22*K-np.sin(t)*100*K*e,r.uniform(0,34*K)*(1.6-e),q,np.array([150,140,122])*g))
for _ in range(1500):
    t=r.uniform(-.12,3.26); e=r.uniform(1.12,1.52) if r.random()<.8 else r.uniform(.92,1.12); L.append((W_/2+np.cos(t)*76*K*e,H_-22*K-np.sin(t)*100*K*e,r.uniform(20*K,40*K),r.uniform(2.5,6)*K,np.array(V[r.integers(6)])*r.uniform(.75,1.1)))
for sx in(-1,1):
    for _ in range(420): L.append((W_/2+sx*r.uniform(48,120)*K,H_-r.uniform(1,26)*K,r.uniform(44*K,60*K),r.uniform(3,7)*K,np.array(V[r.integers(6)])*r.uniform(.7,1.1)))
s=im(boles(L,W_,H_)[0]); m=Image.new('RGBA',(W_,H_),(0,0,0,0)); d=ImageDraw.Draw(m); c=W_/2; d.rounded_rectangle((c-66*K,H_-118*K,c+66*K,H_+60*K),62*K,fill=(30,21,18,255)); 
g=Image.new('RGBA',(W_,H_),(0,0,0,0)); dg=ImageDraw.Draw(g); dg.ellipse((c-52*K,H_-84*K,c+34*K,H_+16*K),fill=(255,160,70,215)); g=g.filter(ImageFilter.GaussianBlur(13*K)); al=ImageChops.multiply(g.getchannel('A'),m.getchannel('A')); g.putalpha(al); m.alpha_composite(g); d=ImageDraw.Draw(m)
for a,l in((-30,9),(-14,13),(3,8),(19,12),(33,7)): d.line((c+a*K,H_-(111-abs(a)*.75)*K,c+a*K,H_-(111-abs(a)*.75-l)*K),fill=(96,84,72),width=2*K)
d.polygon([(c-10*K,H_-34*K),(c+12*K,H_-34*K),(c+34*K,H_),(c-26*K,H_)],fill=(52,116,140)); d.line((c-2*K,H_-28*K,c+2*K,H_),fill=(150,200,210),width=2*K)
s2=Image.new('RGBA',(W_,H_),(0,0,0,0)); s2.alpha_composite(m); s_=s.copy(); s2.alpha_composite(s_); ea=np.asarray(s2).copy(); Yf=np.arange(H_)[:,None]; Xf=np.abs(np.arange(W_)[None]-c); ea[...,3]=(ea[...,3]*np.clip((H_-Yf-6*K*np.abs(np.sin(Xf/(9*K))))/(16*K),0,1)**.8).astype('u1'); s2=Image.fromarray(ea,'RGBA'); ombra(x+20,y-6,110,24,90); posa(s2,x,y+12)
# ---------- PONT DE CORDA ----------
(a,b),(c_,e)=p(.742,.728),p(.795,.672); a-=6; b-=6
def corda(o,ff): 
    return [(a+(c_-a)*u,b+(e-b)*u+o+ff*4*u*(1-u)) for u in np.linspace(0,1,26)]
B=Image.new('RGBA',base.size,(0,0,0,0)); d=ImageDraw.Draw(B)
C1=corda(0,16); nx,ny=9,-8
for (u,v) in C1: d.line((u-nx,v-ny,u+nx,v+ny),fill=(206,156,96),width=5); 
for sg in(-1,1):
    C2=[(u+sg*nx,v+sg*ny-18) for u,v in corda(0,11)]; d.line(C2,fill=(236,214,170),width=3)
    for i in range(0,26,3): d.line((C1[i][0]+sg*nx,C1[i][1]+sg*ny,*C2[i]),fill=(214,186,140),width=2)
for (u,v) in(C1[0],C1[-1]):
    for sg in(-1,1): d.line((u+sg*nx,v+sg*ny+6,u+sg*nx,v+sg*ny-26),fill=(104,68,38),width=6)
ob=B.getchannel('A').point(lambda v:v*0.55); o=Image.new('RGBA',base.size,(10,20,16,255)); o.putalpha(ob); o=ImageChops.offset(o,10,22).filter(ImageFilter.GaussianBlur(4)); base.alpha_composite(o); base.alpha_composite(B)
# fulla-barca a l'estany, tanca i arc de l'entrada
x,y=p(.705,.383); d=ImageDraw.Draw(base); d.polygon([(x-32,y-4),(x-10,y-12),(x+16,y-10),(x+36,y-20),(x+22,y+4),(x-8,y+9)],fill=(214,122,44),outline=(130,66,22)); d.line((x-28,y-3,x+36,y-20),fill=(250,186,104),width=2)
for sx in(-1,1):
    q=[p(.300+sx*(.020+.017*i),.005+.004*i) for i in range(5)]
    for dy in(-14,-25): d.line([(u,v+dy) for u,v in q],fill=(150,108,68),width=5)
    for u,v in q: d.line((u,v+2,u,v-34),fill=(112,76,46),width=7)
base.convert('RGB').save('/tmp/map/llocs.png')
