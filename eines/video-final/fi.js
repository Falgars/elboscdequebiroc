// ELS CINC FINALS (29-12-2026, esbossos): 51 tot arriba · 52 els focs ho omplen · 53 la porta · 54 des del cel · 55 els cinc llocs
const W=390,H=844,D=33,TF=20.5,cv=document.getElementById('c'),x=cv.getContext('2d');x.scale(2,2);
const IM={},GR={};const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,S=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},L=(a,b,k)=>a+(b-a)*k,rnd=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const herm=(K,t)=>{if(t<=K[0][0])return K[0].slice(1);const n=K.length;if(t>=K[n-1][0])return K[n-1].slice(1);let i=0;while(t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=(t-a[0])/h,m=j=>{const p=K[j-1],q=K[j+1];return p&&q?a.slice(1).map((_,c)=>(q[c+1]-p[c+1])/(q[0]-p[0])):a.slice(1).map(()=>0)},ma=m(i),mb=m(i+1),u2=u*u,u3=u2*u;return a.slice(1).map((v,c)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*ma[c]+(-2*u3+3*u2)*b[c+1]+(u3-u2)*h*mb[c])};
const halo=(X,Y,R,a,c='255,214,130')=>{if(a<=0||R<=0)return;const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)};
const CX=165,BY=484,FX=316,FY=712,BX=124,BYY=716;
const COL={E:'255,216,74',G:'255,176,84',S:'110,180,255',F:'196,150,255',M:'255,206,70'};
let P=[],ATE=1;
const ini=async()=>{await Promise.all(Object.entries(SRC).map(async([k,v])=>{const i=new Image();i.src=v;await i.decode();const w=i.width,h=i.height,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0);IM[k]=c}));
  for(const k of['estel','gla','pedra','flor']){const c=document.createElement('canvas'),i=IM[k];c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.filter='grayscale(1) brightness(.62)';g.drawImage(i,0,0);GR[k]=c}
  const add=(k,a)=>a.forEach((p,i)=>P.push({k,i,p,x:p[0],y:p[1]}));add('E',POS.E);add('G',POS.G);add('S',POS.S);add('F',POS.F);add('M',POS.M);
  for(const v of[51,52,53,54,55])pla(v);return FW};
// ---------- un premi ----------
const dib=(o,X,Y,k=1,rot=0,gris=0,a=1)=>{const p=o.p,I=gris?GR:IM;if(k<=0||a<=0)return;x.save();x.globalAlpha=a;x.translate(X,Y);
  if(o.k==='E'){const s=p[3]/10*k;if(!gris)halo(0,0,p[3]*2.1*k,.62*a*ATE);x.globalAlpha=a;x.rotate(p[2]*Math.PI/180+rot);x.scale(s,s);x.drawImage(I.estel,-14,-14,28,28)}
  else if(o.k==='G'){x.rotate(p[2]*Math.PI/180+rot);x.scale(.62*k,.62*k);x.drawImage(I.gla,-18,-20,36,40)}
  else if(o.k==='S'){x.rotate(rot);x.scale(p[2]*k,p[2]*k);x.drawImage(I.pedra,-11,-9,22,18)}
  else if(o.k==='F'){x.rotate(rot);x.scale(p[2]*k,p[2]*k);x.drawImage(I.flor,-20,-20,40,44)}
  else{x.rotate(p[2]*Math.PI/180+rot);x.scale(p[3]*k,p[4]*k);x.drawImage(IM.moneda,-50,-50,100,100)}x.restore()};
// ---------- focs d'artifici de llum: [t, x, y, R, color, forma] ----------
const OR='255,205,64',LI='190,130,255',BL='90,175,255',VE='120,230,120',TA='255,145,50',BLA='255,246,220',FW={},CI={};
const gran=(t0,n,pas)=>{const r=rnd(77+n),C=[OR,LI,BL,TA,VE,OR],F=['rodo','flor','rodo','salze','anell','estel'],XS=[195,95,300,150,250,70,330,195,120,280],o=[];for(let i=0;i<n;i++)o.push([+(t0+i*pas+r()*.12).toFixed(2),XS[i%10]+(r()-.5)*24,120+r()*100,92+r()*30,C[i%6],F[i%6]]);return o};
const foc1=(t,f)=>{const [t0,X,Y,R,c,q]=f,u=t-t0;if(u<-1||u>2.9)return;x.save();x.globalCompositeOperation='lighter';x.lineCap='round';const r=rnd((t0*1000+X*7)|0);
  if(u<0){const k=1+u,e=1-(1-k)*(1-k),X0=X+(r()-.5)*50,xx=j=>L(X0,X,j),yy=j=>L(392,Y,j);for(let i=0;i<9;i++){const j=Math.max(0,e-i*.022);x.globalAlpha=(1-i/9)*.8*S(0,.15,k);x.fillStyle=`rgb(${i?c:BLA})`;x.beginPath();x.arc(xx(j)+Math.sin(j*20+i)*.8,yy(j),1.9-i*.15,0,7);x.fill()}x.restore();return}
  const e=1-Math.exp(-2.9*u),e2=1-Math.exp(-2.9*Math.max(0,u-.11)),al=Math.pow(cl(1-u/2.8),.8);halo(X,Y,R*1.5,.34*Math.exp(-u*3.2)+.07*al,c);
  x.globalCompositeOperation='source-over';const n=q==='anell'?56:q==='salze'?70:104;for(let i=0;i<n;i++){let a=r()*6.283,m=Math.pow(r(),.45),g=7;
    if(q==='flor'){a=i/n*6.283;m=(.42+.58*Math.abs(Math.cos(a*3)))*(i%3?1:.62)}else if(q==='estel'){a=i/n*6.283;const h=((a/6.283*5)%1);m=(1-.56*(1-Math.abs(h*2-1)))*(i%3?1:.6);a-=Math.PI/2}else if(q==='anell'){a=i/n*6.283;m=i%2?1:.6}else if(q==='salze'){m=.55+.45*r();g=26}
    const px=j=>X+Math.cos(a)*R*m*j,py=(j,w)=>Y+Math.sin(a)*R*m*j+g*w*w,tw=u>1?.55+.45*Math.sin(u*17+i*2.4):1;x.globalAlpha=al*tw;x.strokeStyle=`rgb(${i%9?c:BLA})`;x.lineWidth=q==='salze'?2:2.9*(1-u*.2);x.beginPath();x.moveTo(px(e2),py(e2,Math.max(0,u-(q==='salze'?.3:.11))));x.lineTo(px(e)+.1,py(e,u));x.stroke();
    if(i%3===0&&u>.5){x.fillStyle=`rgb(${BLA})`;x.globalAlpha=al*tw*.9;x.beginPath();x.arc(px(e),py(e,u),1.5,0,7);x.fill()}}
  x.restore()};
const llumF=(t,v)=>{let a=0,c=OR,X=195;for(const f of FW[v]){const u=t-f[0];if(u>0&&u<1.6){const k=Math.exp(-u*2.4)*S(0,.06,u);if(k>a){a=k;c=f[4];X=f[1]}}}return[a,c,X]};
// ---------- plans: d'on surt cada premi, quan, i com ----------
const PL={};
function pla(v){const r=rnd(v*13),o=[],by=k=>P.filter(p=>p.k===k);PL[v]=o;const G={E:by('E'),G:by('G'),S:by('S'),F:by('F'),M:by('M')};
  if(v===51){ // cada cosa arriba a la seva manera
    G.S.slice().sort((a,b)=>b.y-a.y).forEach((p,i)=>o.push({p,t:1.6+i*.075,d:1.7,m:'riu'}));G.F.slice().sort((a,b)=>b.y-a.y).forEach((p,i)=>o.push({p,t:5.4+i*.07,d:.7,m:'creix'}));
    G.G.slice().sort((a,b)=>b.y-a.y).forEach((p,i)=>o.push({p,t:9+i*.06,d:.55,m:'creix'}));G.M.forEach((p,i)=>o.push({p,t:12+i*.09,d:.75,m:'cau',x:BX+(r()-.5)*150,y:470+r()*60}));
    G.E.slice().sort(()=>r()-.5).forEach((p,i)=>o.push({p,t:14.4+i*.095,d:1.7,m:'fum',x:210,y:306}));FW[v]=gran(21.6,17,.46)}
  else if(v===52){ // de cada foc en surten deu premis
    const f=[],O=['E','F','S','G','M'],N={E:0,F:0,S:0,G:0,M:0},CC={E:OR,F:LI,S:BL,G:TA,M:VE},FF={E:'estel',F:'flor',S:'rodo',G:'salze',M:'anell'},XS=[120,270,90,300,195,250,130,320,80,200],sh={};for(const k of O)sh[k]=G[k].slice().sort(()=>r()-.5);
    for(let i=0;i<20;i++){const k=O[i%5],n=k==='M'?6:(i<15?12:14);const t=2.2+i*.86,X=XS[i%10]+(r()-.5)*20,Y=110+r()*90;f.push([+t.toFixed(2),X,Y,74,CC[k],FF[k]]);sh[k].splice(0,k==='M'?6:i>=15?99:12).forEach((p,j)=>{const a=j/12*6.283+r();o.push({p,t:t+.12+r()*.2,d:1.35+r()*.5,m:'foc',x:X,y:Y,ax:X+Math.cos(a)*74,ay:Y+Math.sin(a)*70})})}FW[v]=f.concat(gran(21.6,17,.46))}
  else if(v===53){for(const p of P){const d=Math.hypot(p.x-CX,(p.y-455));o.push({p,t:5.2+d/470*11.4,d:.6,m:'color'})}FW[v]=gran(18.6,23,.46)}
  else if(v===54){G.E.slice().sort((a,b)=>a.y-b.y).forEach((p,i)=>o.push({p,t:1.2+p.y/318*5.4+r()*.8,d:.6,m:'encen'}));G.G.slice().sort((a,b)=>a.y-b.y).forEach((p,i)=>o.push({p,t:8.3+i*.04+r()*.3,d:.55,m:'encen'}));G.S.concat(G.F).forEach(p=>o.push({p,t:9.6+(p.y-400)/440*4.4+r()*.5,d:.6,m:'encen'}));G.M.forEach((p,i)=>o.push({p,t:14.2+i*.05,d:.5,m:'cau',x:p.x,y:p.y-60}));
    FW[v]=[[1.9,120,95,60,OR,'rodo'],[3.6,280,150,60,LI,'flor'],[5.3,130,200,56,BL,'rodo']].concat(gran(21.9,17,.45))}
  else{ // els cinc llocs: cada un puja com un foc i es converteix en els seus premis
    const f=[],xs=[110,280,195,105,285],sh={};for(const k in G)sh[k]=G[k].slice().sort(()=>r()-.5);CI[v]=[];for(let n=0;n<5;n++){const t=1.3+n*3.7,X=xs[n],Y=170+(n%2)*26;CI[v].push([t,X,Y,n+1]);f.push([+(t+2.75).toFixed(2),X,Y,86,[OR,TA,BL,LI,OR][n],['estel','rodo','rodo','flor','estel'][n]]);for(const k in G)sh[k].splice(0,k==='M'?(n===4?99:5):10).forEach((p,j)=>{const a=r()*6.283;o.push({p,t:t+2.8+r()*.35,d:1.3+r()*.6,m:'foc',x:X,y:Y,ax:X+Math.cos(a)*88,ay:Y+Math.sin(a)*84})})}FW[v]=f.concat(gran(21.4,18,.45))}
  FW[v].sort((a,b)=>a[0]-b[0]);PL[v].arr=o.map(q=>[+(q.t+q.d).toFixed(2),q.p.k,q.p.x])}
// centre del riu, per seguir-lo
const rc=y=>{const k=(y-404)/450;return 52+22*Math.sin(k*5.2)-34*k*k};
const espurna=(X,Y,u,c)=>{if(u<0||u>.6)return;x.save();x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(${c},${1-u/.6})`;x.lineWidth=1.4;x.lineCap='round';for(let i=0;i<7;i++){const a=i/7*6.283+X,r0=5+u*16,r1=r0+4*(1-u/.6);x.beginPath();x.moveTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0);x.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);x.stroke()}x.restore()};
const pop=u=>u<0?0:u<.22?u/.22*1.35:L(1.35,1,S(.22,.6,u));
function premi(q,t,fase){const {p,m}=q,u=(t-q.t)/q.d,a=t-q.t-q.d,vol=u>0&&u<1&&m!=='creix'&&m!=='encen'&&m!=='color';
  const br=p.k==='E'?1+.05*Math.sin(t*2.3+p.i):p.k==='F'?1:1;
  if(m==='color'){if(fase!==0)return;const e=S(0,1,u);if(p.k==='M'){dib(p,p.x,p.y,1,0,0,1);return}if(e<1)dib(p,p.x,p.y,1,0,1,.75);if(e>0){dib(p,p.x,p.y,(u<1?1+.35*Math.sin(u*Math.PI):1)*br,0,0,e);espurna(p.x,p.y,t-q.t,COL[p.k])}return}
  if(m==='creix'||m==='encen'){if(fase!==0||u<=0)return;const uu=t-q.t;dib(p,p.x,p.y,pop(uu)*br);espurna(p.x,p.y,uu-.1,COL[p.k]);return}
  if(a>=0){if(fase===0){dib(p,p.x,p.y,(1+.3*Math.exp(-a*5)*Math.cos(a*11))*br);espurna(p.x,p.y,a,COL[p.k])}return}
  if(!vol||fase!==(m==='riu'?0:1))return;const e=S(0,1,u);let X,Y,rot=(1-e)*4,k=1;
  if(m==='riu'){Y=L(408,p.y,1-(1-u)*(1-u)*1);const w=cl((Y-404)/(p.y-404+1));X=rc(Y)+(p.x-rc(p.y))*w;k=L(.35/p.p[2],1,w);rot=0;dib(p,X,Y+Math.sin(t*7+p.i)*.8,k);return}
  if(m==='cau'){X=L(q.x,p.x,e);Y=L(q.y,p.y,u*u)-28*Math.sin(u*Math.PI);rot=(1-u)*9;k=1}
  else if(m==='fum'){X=L(q.x,p.x,e)+Math.sin(u*9+p.i)*13*(1-u);Y=L(q.y,p.y,1-(1-u)*(1-u));k=L(.25,1,e)}
  else{const c=1-Math.exp(-5*u),w=S(.22,1,u);X=L(L(q.x,q.ax,c),p.x,w);Y=L(L(q.y,q.ay,c),p.y,w*w*.5+w*.5);k=L(.8,1,w)}
  x.save();x.globalCompositeOperation='lighter';halo(X,Y,15,.5,COL[p.k]);x.restore();dib(p,X,Y,k,rot)}
// ---------- porta, foc i amics ----------
const porta=(k,t)=>{x.save();const X0=CX-13,Y0=BY-52;if(k>0){const g=x.createLinearGradient(0,Y0,0,BY);g.addColorStop(0,'#ffcf73');g.addColorStop(1,'#fff0c0');x.fillStyle=g;x.fillRect(X0,Y0,26,52);halo(CX,BY-24,34+50*k,.42*k);x.globalCompositeOperation='lighter';const g2=x.createLinearGradient(0,BY,0,BY+110);g2.addColorStop(0,`rgba(255,214,130,${.42*k})`);g2.addColorStop(1,'rgba(255,214,130,0)');x.fillStyle=g2;x.beginPath();x.moveTo(X0,BY);x.lineTo(X0+26,BY);x.lineTo(CX+58,BY+110);x.lineTo(CX-46,BY+110);x.fill();x.globalCompositeOperation='source-over'}
  const th=k*122*Math.PI/180,hx=CX+13,ex=hx-26*Math.cos(th),dy=6*Math.sin(th);x.fillStyle='#6b4020';x.strokeStyle='#4a2b12';x.lineWidth=1.2;x.beginPath();x.moveTo(hx,Y0);x.lineTo(ex,Y0+dy);x.lineTo(ex,BY+dy);x.lineTo(hx,BY);x.closePath();x.fill();x.stroke();x.fillStyle='#ffd84a';x.beginPath();x.arc(L(hx,ex,.78),BY-24+dy*.8,1.9,0,7);x.fill();x.restore()};
const seient=t=>{x.save();x.translate(274,766);x.fillStyle='rgba(18,50,30,.55)';x.beginPath();x.ellipse(0,11,23,5,0,0,7);x.fill();x.fillStyle='#8a93a0';x.strokeStyle='#38404a';x.lineWidth=1.6;x.beginPath();x.moveTo(-19,8);x.bezierCurveTo(-23,-6,-12,-13,0,-13);x.bezierCurveTo(13,-13,22,-5,19,8);x.quadraticCurveTo(0,14,-19,8);x.fill();x.stroke();x.fillStyle='#b4bdc8';x.beginPath();x.ellipse(-1,-8,13,3.6,0,0,7);x.fill();x.restore()};
const foc=(t)=>{const f=1+.07*Math.sin(t*11)+.05*Math.sin(t*17.3);halo(FX+2,FY-4,70,.2+.05*Math.sin(t*9),'255,170,70');x.save();x.translate(FX+2,FY+6);x.strokeStyle='#5a3414';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-14,6);x.lineTo(14,1);x.moveTo(-14,1);x.lineTo(14,6);x.stroke();x.translate(0,3);x.scale(1+.05*Math.sin(t*8),f);x.translate(0,-3);x.fillStyle='#ff8c2a';x.fill(new Path2D('M0 -26C10 -14 12 -6 8 1Q0 6 -8 1C-12 -7 -5 -12 0 -26Z'));x.fillStyle='#ffd65a';x.fill(new Path2D('M0 -13C5 -7 6 -3 4 1Q0 3 -4 1C-6 -4 -2 -7 0 -13Z'));x.restore();const r=rnd(8);for(let i=0;i<7;i++){const c=(t*(.3+r()*.4)+r())%1;x.globalAlpha=(1-c)*.9;x.fillStyle='#ffd65a';x.beginPath();x.arc(FX+2+Math.sin(t*3+i)*7*c+(i-3),FY-8-c*52,1.4*(1-c)+.3,0,7);x.fill()}x.globalAlpha=1};
const amics=(t,v)=>{const al=S(TF,TF+1,t)*(1-S(30,31.4,t)),h=(f,p,a)=>Math.abs(Math.sin(t*f+p))*a*al,sp=(k,X,Y,w,h0,fl=1)=>{x.save();x.translate(X,Y);x.scale(fl,1);x.drawImage(IM[k],-w/2,-h0/2,w,h0);x.restore()};
  const pb=h(5,0,3);if(al>0){const a=-2.15+Math.sin(t*9)*.3,X=FX-52,Y=FY-14-pb;x.globalAlpha=al;x.strokeStyle='#2f8a57';x.lineWidth=5.2;x.lineCap='round';x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*15,Y+Math.sin(a)*15);x.stroke();x.fillStyle='#c98b5e';x.beginPath();x.arc(X+Math.cos(a)*18,Y+Math.sin(a)*18,3.1,0,7);x.fill();x.globalAlpha=1}
  x.drawImage(IM.PAU,FX-66,FY-50-pb,58,75.8);sp('BIEL',FX-13,FY-22-pb-h(7,1,5),24,24);sp('QUERALT',FX+42,FY-8-h(6,.6,11),56,56,-1);sp('ROC',FX+18,FY+40-h(5.5,1.4,5),72,72*70/130);foc(t)};
// ---------- càmera ----------
const CAM={51:t=>[195,422,1+.05*(1-S(0,20,t))],52:t=>[195,422,1],53:t=>{const k=S(3.4,16.8,t),z=Math.exp(L(Math.log(5.2),0,k));return[L(CX,195,(1-1/z)<=0?1:1-(1-1/z)/(1-1/5.2)),L(457,422,1-(1-1/z)/(1-1/5.2)),z]},
  54:t=>{const [X,Y,z]=herm([[0,195,150,1.95],[5.6,195,215,1.95],[9.4,235,430,2],[13,170,610,2.05],[16.4,262,716,2.35],[19.4,266,722,2.45],[22.6,195,422,1],[40,195,422,1]],t);return[X,Y,Math.max(1,z)]},55:t=>[195,422,1]};
const V=(v,t)=>{let [X,Y,z]=CAM[v](t);X=cl(X,195/z,W-195/z);Y=cl(Y,422/z,H-422/z);x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;x.fillStyle='#0e1626';x.fillRect(0,0,W,H);x.translate(195,422);x.scale(z,z);x.translate(-X,-Y);
  ATE=1-.62*S(21,22.5,t)*(1-S(29.5,31.5,t));const pl=PL[v],ob=v===53?S(1.9,4.3,t):v===51?S(20.2,21.8,t):S(20.6,22.2,t);
  x.drawImage(IM.cel,0,0,W,H);for(const f of FW[v])foc1(t,f);
  if(CI[v])for(const [t0,A,B,n] of CI[v]){const u=t-t0;if(u<0||u>2.95)continue;const p=S(0,.95,u),y=L(420,B,p),R=80*(p*.85+.15)*(1+.12*S(2.5,2.8,u)),al=1-S(2.72,2.95,u);x.save();x.globalAlpha=al;halo(A,y,R*1.6,.5*al);x.beginPath();x.arc(A,y,R,0,7);x.save();x.clip();const k=R*2/360;x.drawImage(IM['L'+n],A-R*1.0,y-R*1.0-R*L(0,1.45,S(.9,2.5,u)),R*2,624*k);x.restore();x.strokeStyle='#ffe9ad';x.lineWidth=3;x.stroke();x.restore()}
  for(const q of pl)if(q.p.k==='E')premi(q,t,0);
  x.drawImage(IM.terra,0,0,W,H);const [la,lc,lx]=llumF(t,v);
  for(const q of pl)if('SGF'.includes(q.p.k))premi(q,t,0);
  porta(ob,t);seient(t);amics(t,v);
  for(const q of pl)if(q.p.k==='M')premi(q,t,0);for(const q of pl)if(q.m==='cau')premi(q,t,1);x.drawImage(IM.cisf,0,0,W,H);
  if(la>0){x.save();x.globalCompositeOperation='lighter';halo(lx,370,420,.2*la,lc);x.restore()}
  for(const q of pl)if(q.m!=='cau')premi(q,t,1);
  if(v===54){const k=S(16.2,17.4,t)*(1-S(19.6,21,t));if(k>0){x.save();x.globalCompositeOperation='lighter';halo(274,760,40,.55*k*(.8+.2*Math.sin(t*4)));x.restore()}}
  if(v===53){const R=Math.max(70,(t-5.2)/11.4*470+90);const a=.72*(1-S(15,17,t));if(a>0){const g=x.createRadialGradient(CX,455,Math.max(1,R*.55*S(1.9,5,t)+4),CX,455,Math.max(40,R));g.addColorStop(0,'rgba(8,14,30,0)');g.addColorStop(1,`rgba(8,14,30,${a})`);x.fillStyle=g;x.fillRect(0,0,W,H)}}
  const f=1-S(0,.7,t);if(f>0){x.setTransform(2,0,0,2,0,0);x.globalAlpha=f;x.fillStyle='#0e1626';x.fillRect(0,0,W,H);x.globalAlpha=1}};
window.fes=(v,t)=>{V(v,t);return cv.toDataURL('image/jpeg',.93).slice(23)};
