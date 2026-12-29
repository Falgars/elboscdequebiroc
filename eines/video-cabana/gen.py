import json,base64
from PIL import Image
import numpy as np
def ret(a,b,o,box):
    a=np.asarray(Image.open(a).convert('RGB')).astype(int);b=np.asarray(Image.open(b).convert('RGB')).astype(int);d=np.abs(a-b).sum(2);m=np.zeros_like(d);x0,y0,x1,y1=box;m[y0:y1,x0:x1]=d[y0:y1,x0:x1];al=np.clip(m*6,0,255).astype('uint8');Image.fromarray(np.dstack([a.astype('uint8'),al]),'RGBA').save(o);ys,xs=np.where(al>100);print(o,xs.min()/2,xs.max()/2,ys.min()/2,ys.max()/2)
ret('ci40.png','ci40b.png','bielc.png',(500,980,720,1180));ret('cab0.png','cabb.png','pauc.png',(120,920,250,1090))
A=json.load(open('anim.json'));u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
def sv(s): return 'data:image/svg+xml;base64,'+base64.b64encode(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="400" ' if 'xmlns' not in s else '<svg width="400" ',1).encode()).decode()
r5=open('r5.js').read();r5=r5[:r5.index('const cova5=')]
open('r.html','w').write('<!doctype html><body style="margin:0;background:#000"><canvas id=c width=720 height=1248></canvas><script>const SRC='+json.dumps({'cl':u('/home/claude/rv/cl40.png'),'r0':u('rou0.png'),'rb':u('roub.png'),'ci':u('ci40b.png'),'bcc':u('bielc.png'),'hb':u('cabb.png'),'h1':u('cab1.png'),'pauc':u('pauc.png'),**{k:sv(v) for k,v in A.items()}})+';\n'+open('eng.js').read()+'\n'+open('r.js').read()+'\n'+r5+'\n'+'(()=>{'+open('r6.js').read()+'\n'+open('r7.js').read()+'})();</script>')
