import base64
a=open('fi.js').read()
def r(x,y):
    global a
    assert x in a,x; a=a.replace(x,y,1)
r("D=33,TF=20.5","D=55,TF=20.4");r("for(const v of[51,52,53,54,55])pla(v)","await document.fonts.load('700 40px Quicksand');prepT();for(const v of[61,62])pla(v)")
# plans nous
i=a.index("  if(v===51){");j=a.index("  FW[v].sort");a=a[:i]+r'''  const f=[],sh={};for(const k in G)sh[k]=G[k].slice().sort(()=>r()-.5);CI[v]=[];POP[v]=[];const xs=v===61?[112,276,150,284,178]:[104,290,120,282,196];
  for(let n=0;n<5;n++){const t0=v===61?4.6+n*3.0:4.4+n*2.75,X=xs[n],Y=v===61?[168,176,186,170,180][n]:[150,176,196,160,172][n],te=v===61?t0+2.55:t0+4.1;CI[v].push([t0,X,Y,n+1,te]);if(v===61)f.push([+(t0+.75).toFixed(2),X,Y,100,[OR,TA,BL,LI,OR][n],'paisatge']);else POP[v].push([te,X]);
    for(const k in G)sh[k].splice(0,k==='M'?(n===4?99:5):10).forEach((p,j)=>{const a=r()*6.283;o.push({p,t:te+r()*.35,d:1.25+r()*.5,m:'foc',x:X+(r()-.5)*50,y:Y+(r()-.5)*50,ax:X+Math.cos(a)*92,ay:Y+Math.sin(a)*86})})}
  if(v===62)[[5.6,300,120],[7.4,70,110],[8.9,215,95],[10.6,60,190],[12.0,200,120],[13.6,330,110],[15.2,70,120],[16.9,330,190],[18.2,90,150]].forEach((q,i)=>f.push([q[0],q[1],q[2],62,[LI,OR,BL,TA,VE][i%5],['flor','rodo','anell','rodo','estel'][i%5]]));
  FW[v]=f.concat(gran(20.9,14,.42),gran(29,9,1.35),gran(50.9,4,.4))}'''.replace("gran(50.9,4,.4))}","gran(50.9,4,.4));\n")+a[j:]
r("CI={};","CI={},POP={};")
r("if(u<-1||u>2.9)return;","if(u<-1||u>2.9)return;if(q==='paisatge'&&u>=0)return;")
i=a.index("const amics=");j=a.index("// ---------- càmera");a=a[:i]+a[j:]
i=a.index("// ---------- càmera");a=a[:i]+open('nou.js').read()
f=base64.b64encode(open('/home/claude/elboscdequebiroc/lletres/Quicksand.ttf','rb').read()).decode()
open('fi2.js','w').write(a)
open('fi2.html','w').write('<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Quicksand;src:url(data:font/ttf;base64,'+f+');font-weight:300 700}</style><body style="margin:0"><canvas id=c width=780 height=1688></canvas><script>'+open('capes2.js').read()+'\n'+a+'</script>')
