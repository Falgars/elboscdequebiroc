import json,base64
A=json.load(open('anim.json')); u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
def sv(s): 
    s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="400" ' if 'xmlns' not in s else '<svg width="400" ',1); return 'data:image/svg+xml;base64,'+base64.b64encode(s.encode()).decode()
js=open('eng.js').read()
open('v.html','w').write('<!doctype html><body style="margin:0;background:#000"><canvas id=c width=720 height=1248></canvas><script>const SRC='+json.dumps({'c0':u('cla0.png'),'c1':u('cla1.png'),**{k:sv(v) for k,v in A.items()}})+';\n'+js+'</script>')
