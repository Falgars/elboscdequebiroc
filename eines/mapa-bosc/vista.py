from terreny import *
from PIL import Image
CX,CY,CZ=.48,-2.0,3.0; PW,PH=1500,1950; S=1.6; F=2640*S; TOP=.80*F
w,hh=int(PW*S),int(PH*S)
def P(x,y,z):   # món -> píxels de la imatge final
    d=y-CY; return ((x-CX)/d*F+w/2)/S, ((CZ-z)/d*F-TOP)/S
if __name__=='__main__':
    D=np.load('/tmp/map/t2.npz'); T=D['T']; I=D['I']
    dep=1/np.linspace(1/(Y0-CY),1/(Y1-CY),5200); ry=(dep+CY-Y0)*R; ry=np.clip(ry,0,H-1.01); out=np.zeros((hh,w,3),'f4'); yy=hh-1-np.arange(hh)
    Rgb=[I[...,k] for k in range(3)]
    for a in range(w):
        rx=((a-w/2)/F*dep+CX-X0)*R; ok=(rx>0)&(rx<W-2); rx=rx.clip(0,W-2)
        z=map_coordinates(T,[ry,rx],order=1); up=hh-((CZ-z)/dep*F-TOP); m=np.maximum.accumulate(up); q=np.searchsorted(m,yy+.5).clip(0,len(dep)-1)
        # interpolar entre q-1 i q perquè no hi hagi esglaons
        for k in range(3): out[::1,a,k]=map_coordinates(Rgb[k],[ry[q],rx[q]],order=1)
        dd=dep[q]; f=np.clip((dd-3.05)/1.25,0,.72)[:,None]; out[:,a]=out[:,a]*(1-f)+f*np.array([.80,.86,.93])
    im=np.clip(out,0,1)**.92; im=im*1.03; Image.fromarray((np.clip(im,0,1)*255).astype('u1')).resize((PW,PH),Image.LANCZOS).save('/tmp/map/vista.png')
