import json,base64
from PIL import Image,ImageChops
import numpy as np
# el Roc de casa, retallat (diferència entre la cova amb ell i sense)
a=np.asarray(Image.open('cova0.png').convert('RGB')).astype(int);b=np.asarray(Image.open('covab.png').convert('RGB')).astype(int)
d=np.abs(a-b).sum(2);m=np.zeros_like(d);m[1000:1170,400:]=d[1000:1170,400:];al=np.clip(m*6,0,255).astype('uint8')
Image.fromarray(np.dstack([a.astype('uint8'),al]),'RGBA').save('roct.png')
ys,xs=np.where(al>100);print('roc',xs.min()/2,xs.max()/2,ys.min()/2,ys.max()/2)
A=json.load(open('anim.json')); u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
def sv(s): return 'data:image/svg+xml;base64,'+base64.b64encode(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="400" ' if 'xmlns' not in s else '<svg width="400" ',1).encode()).decode()
open('r.html','w').write('<!doctype html><body style="margin:0;background:#000"><canvas id=c width=720 height=1248></canvas><script>const SRC='+json.dumps({'cl':u('/home/claude/rv/cl40.png'),'r0':u('rou0.png'),'rb':u('roub.png'),'r40':u('rou40.png'),'cb':u('covab.png'),'c1v':u('cova1.png'),'rt':u('roct.png'),**{k:sv(v) for k,v in A.items()}})+';\n'+open('eng.js').read()+'\n'+open('r.js').read()+'\n'+open('r5.js').read()+'</script>')
