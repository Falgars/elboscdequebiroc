import json,base64
A=json.load(open('anim.json')); u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
def sv(s): return 'data:image/svg+xml;base64,'+base64.b64encode(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="400" ' if 'xmlns' not in s else '<svg width="400" ',1).encode()).decode()
open('r.html','w').write('<!doctype html><body style="margin:0;background:#000"><canvas id=c width=720 height=1248></canvas><script>const SRC='+json.dumps({'cl':u('cl40.png'),'r0':u('rou0.png'),'r1':u('rou1.png'),'rb':u('roub.png'),**{k:sv(v) for k,v in A.items()}})+';\n'+open('eng.js').read()+'\n'+open('r.js').read()+'\n'+open('r3.js').read()+'</script>')
