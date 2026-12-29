// ELS CINC FINALS (29-12-2026, esbossos): 51 tot arriba · 52 els focs ho omplen · 53 la porta · 54 des del cel · 55 els cinc llocs
const W=390,H=844,D=55,TF=20.4,cv=document.getElementById('c'),x=cv.getContext('2d');x.scale(2,2);
const IM={},GR={};const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,S=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},L=(a,b,k)=>a+(b-a)*k,rnd=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const herm=(K,t)=>{if(t<=K[0][0])return K[0].slice(1);const n=K.length;if(t>=K[n-1][0])return K[n-1].slice(1);let i=0;while(t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=(t-a[0])/h,m=j=>{const p=K[j-1],q=K[j+1];return p&&q?a.slice(1).map((_,c)=>(q[c+1]-p[c+1])/(q[0]-p[0])):a.slice(1).map(()=>0)},ma=m(i),mb=m(i+1),u2=u*u,u3=u2*u;return a.slice(1).map((v,c)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*ma[c]+(-2*u3+3*u2)*b[c+1]+(u3-u2)*h*mb[c])};
const halo=(X,Y,R,a,c='255,214,130')=>{if(a<=0||R<=0)return;const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)};
const CX=165,BY=484,FX=316,FY=712,BX=124,BYY=716;
const COL={E:'255,216,74',G:'255,176,84',S:'110,180,255',F:'196,150,255',M:'255,206,70'};
let P=[],ATE=1;
const ini=async()=>{await Promise.all(Object.entries(SRC).map(async([k,v])=>{const i=new Image();i.src=v;await i.decode();const w=i.width,h=i.height,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0);IM[k]=c}));
  for(const k of['estel','gla','pedra','flor']){const c=document.createElement('canvas'),i=IM[k];c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.filter='grayscale(1) brightness(.62)';g.drawImage(i,0,0);GR[k]=c}
  const add=(k,a)=>a.forEach((p,i)=>P.push({k,i,p,x:p[0],y:p[1]}));add('E',POS.E);add('G',POS.G);add('S',POS.S);add('F',POS.F);add('M',POS.M);
  await document.fonts.load('700 40px Quicksand');prepT();for(const v of[71,72,73])pla(v);return FW};
// ---------- un premi ----------
const dib=(o,X,Y,k=1,rot=0,gris=0,a=1)=>{const p=o.p,I=gris?GR:IM;if(k<=0||a<=0)return;x.save();x.globalAlpha=a;x.translate(X,Y);
  if(o.k==='E'){const s=p[3]/10*k;if(!gris)halo(0,0,p[3]*2.1*k,.62*a*ATE);x.globalAlpha=a;x.rotate(p[2]*Math.PI/180+rot);x.scale(s,s);x.drawImage(I.estel,-14,-14,28,28)}
  else if(o.k==='G'){x.rotate(p[2]*Math.PI/180+rot);x.scale(.62*k,.62*k);x.drawImage(I.gla,-18,-20,36,40)}
  else if(o.k==='S'){x.rotate(rot);x.scale(p[2]*k,p[2]*k);x.drawImage(I.pedra,-11,-9,22,18)}
  else if(o.k==='F'){x.rotate(rot);x.scale(p[2]*k,p[2]*k);x.drawImage(I.flor,-20,-20,40,44)}
  else{x.rotate(p[2]*Math.PI/180+rot);x.scale(p[3]*k,p[4]*k);x.drawImage(IM.moneda,-50,-50,100,100)}x.restore()};
// ---------- focs d'artifici de llum: [t, x, y, R, color, forma] ----------
const OR='255,205,64',LI='190,130,255',BL='90,175,255',VE='120,230,120',TA='255,145,50',BLA='255,246,220',FW={},CI={},POP={};
const gran=(t0,n,pas)=>{const r=rnd(77+n),C=[OR,LI,BL,TA,VE,OR],F=['rodo','flor','rodo','salze','anell','estel'],XS=[195,95,300,150,250,70,330,195,120,280],o=[];for(let i=0;i<n;i++)o.push([+(t0+i*pas+r()*.12).toFixed(2),XS[i%10]+(r()-.5)*24,120+r()*100,92+r()*30,C[i%6],F[i%6]]);return o};
const foc1=(t,f)=>{const [t0,X,Y,R,c,q]=f,u=t-t0;if(u<-1||u>2.9)return;if(q==='paisatge'&&u>=0)return;x.save();x.globalCompositeOperation='lighter';x.lineCap='round';const r=rnd((t0*1000+X*7)|0);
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
  const f=[],sh={};for(const k in G)sh[k]=G[k].slice().sort(()=>r()-.5);CI[v]=[];POP[v]=[];const xs=v===0?[112,276,150,284,178]:[104,290,120,282,196];
  for(let n=0;n<5;n++){const t0=v===0?4.6+n*3.0:4.4+n*2.75,X=xs[n],Y=v===0?[168,176,186,170,180][n]:[150,176,196,160,172][n],te=v===0?t0+2.55:t0+4.1;CI[v].push([t0,X,Y,n+1,te]);if(v===0)f.push([+(t0+.75).toFixed(2),X,Y,100,[OR,TA,BL,LI,OR][n],'paisatge']);else POP[v].push([te,X]);
    for(const k in G)sh[k].splice(0,k==='M'?(n===4?99:5):10).forEach((p,j)=>{const a=r()*6.283;o.push({p,t:te+r()*.35,d:1.25+r()*.5,m:'foc',x:X+(r()-.5)*50,y:Y+(r()-.5)*50,ax:X+Math.cos(a)*92,ay:Y+Math.sin(a)*86})})}
  if(v>0)[[5.6,300,120],[7.4,70,110],[8.9,215,95],[10.6,60,190],[12.0,200,120],[13.6,330,110],[15.2,70,120],[16.9,330,190],[18.2,90,150]].forEach((q,i)=>f.push([q[0],q[1],q[2],62,[LI,OR,BL,TA,VE][i%5],['flor','rodo','anell','rodo','estel'][i%5]]));
  FW[v]=f.concat(gran(22.4,4,3.4),gran(({71:48.6,72:47.2,73:38.6})[v],18,.52));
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
const seient=t=>{x.save();x.translate(268,783);x.fillStyle='rgba(18,50,30,.55)';x.beginPath();x.ellipse(0,11,23,5,0,0,7);x.fill();x.fillStyle='#8a93a0';x.strokeStyle='#38404a';x.lineWidth=1.6;x.beginPath();x.moveTo(-19,8);x.bezierCurveTo(-23,-6,-12,-13,0,-13);x.bezierCurveTo(13,-13,22,-5,19,8);x.quadraticCurveTo(0,14,-19,8);x.fill();x.stroke();x.fillStyle='#b4bdc8';x.beginPath();x.ellipse(-1,-8,13,3.6,0,0,7);x.fill();x.restore()};
const foc=(t)=>{const f=1+.07*Math.sin(t*11)+.05*Math.sin(t*17.3);halo(FX+2,FY-4,70,.2+.05*Math.sin(t*9),'255,170,70');x.save();x.translate(FX+2,FY+6);x.strokeStyle='#5a3414';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-14,6);x.lineTo(14,1);x.moveTo(-14,1);x.lineTo(14,6);x.stroke();x.translate(0,3);x.scale(1+.05*Math.sin(t*8),f);x.translate(0,-3);x.fillStyle='#ff8c2a';x.fill(new Path2D('M0 -26C10 -14 12 -6 8 1Q0 6 -8 1C-12 -7 -5 -12 0 -26Z'));x.fillStyle='#ffd65a';x.fill(new Path2D('M0 -13C5 -7 6 -3 4 1Q0 3 -4 1C-6 -4 -2 -7 0 -13Z'));x.restore();const r=rnd(8);for(let i=0;i<7;i++){const c=(t*(.3+r()*.4)+r())%1;x.globalAlpha=(1-c)*.9;x.fillStyle='#ffd65a';x.beginPath();x.arc(FX+2+Math.sin(t*3+i)*7*c+(i-3),FY-8-c*52,1.4*(1-c)+.3,0,7);x.fill()}x.globalAlpha=1};
// ================= LA HISTÒRIA: s'aixequen, miren el cel, es giren, et donen regals i se t'emporten a casa =================
let TG=21.2,GT=[99,99,99],TM=35.9,TW=37.9,TL2=99;const TWv={71:37.9,72:37.9,73:99};   // girar · regals · la mà · caminar · cap a la porta · llum
const ell=(X,Y,a,b,f,r=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(X,Y,Math.max(0,a),Math.max(0,b),r,0,7);x.fill()};
const lin=(pts,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(...pts[0]);if(pts.length===3)x.quadraticCurveTo(...pts[1],...pts[2]);else for(const p of pts.slice(1))x.lineTo(...p);x.stroke()};
// ---- el Pau, dret (200 d'alt, origen als peus) ----
const pau=(X,Y,s,sx,b,o={})=>{const{l=[-40,-92],r=[40,-92],w=0,boca=0}=o;x.save();x.translate(X,Y);ell(0,0,38*s,7*s,'rgba(14,40,26,.5)');x.scale(s*sx,s);
  const pas=k=>Math.sin(w+k*Math.PI)*6*(w?1:0),arm=(sg,h)=>{const S0=[sg*25,-146],e=[(S0[0]+h[0])/2+sg*8,(S0[1]+h[1])/2+6];lin([S0,e,h],17,'#1f6b41');lin([S0,e,h],14,'#2f8a57');ell(h[0],h[1],8.2,8.2,'#a9713f');ell(h[0],h[1],7.2,7.2,'#c98b5e')};
  for(const k of[0,1]){const q=k?13:-13,p=Math.max(0,pas(k));x.fillStyle='#2d4a86';x.beginPath();x.roundRect(q-11,-88,22,82-p,7);x.fill();x.fillStyle='#35569a';x.beginPath();x.roundRect(q-9.5,-88,18,80-p,6);x.fill();ell(q+(b?0:(k?3:-3)),-4-p,14,7,'#2e1c12')}
  if(b){arm(-1,l);arm(1,r)}
  x.fillStyle='#1f6b41';x.beginPath();x.moveTo(-29,-150);x.quadraticCurveTo(0,-166,29,-150);x.lineTo(28,-78);x.quadraticCurveTo(0,-70,-28,-78);x.fill();x.fillStyle='#2f8a57';x.beginPath();x.moveTo(-26.5,-149);x.quadraticCurveTo(0,-163,26.5,-149);x.lineTo(25.5,-84);x.quadraticCurveTo(0,-77,-25.5,-84);x.fill();
  x.fillStyle='#b97a4e';x.fillRect(-7,-166,14,14);
  if(b){ell(-21.5,-181,5,7,'#c98b5e');ell(21.5,-181,5,7,'#c98b5e');ell(0,-184,21.5,23,'#2a1a12');ell(0,-168,12,6,'#c98b5e');ell(0,-175,17,9,'#2a1a12');ell(-7,-192,8,6,'#3d281c',-.4)}
  else{ell(-21,-180,5,7,'#b97a4e');ell(21,-180,5,7,'#b97a4e');ell(0,-181,20.5,22.5,'#c98b5e');x.fillStyle='#2a1a12';x.beginPath();x.moveTo(-21.5,-180);x.bezierCurveTo(-26,-212,24,-216,21.5,-180);x.bezierCurveTo(16,-194,4,-197,-6,-194);x.bezierCurveTo(-14,-193,-18,-188,-21.5,-180);x.fill();
    ell(-8,-181,2.7,3.3,'#1d1208');ell(8,-181,2.7,3.3,'#1d1208');ell(-7,-182.2,.9,.9,'#fff');ell(9,-182.2,.9,.9,'#fff');lin([[-12,-188.5],[-8,-190.5],[-4,-188.8]],1.8,'#2a1a12');lin([[4,-188.8],[8,-190.5],[12,-188.5]],1.8,'#2a1a12');lin([[0,-178],[2.6,-173.5],[-.5,-172.6]],1.5,'#a9693d');ell(-13,-172,3.8,2.4,'rgba(226,110,70,.35)');ell(13,-172,3.8,2.4,'rgba(226,110,70,.35)');
    x.fillStyle='#8a3b24';x.beginPath();x.moveTo(-8,-168.5);x.quadraticCurveTo(0,-157-boca*3,8,-168.5);x.quadraticCurveTo(0,-164,-8,-168.5);x.fill();arm(-1,l);arm(1,r)}
  x.restore()};
// ---- la Queralt ----
const querB=(X,Y,s,sx=1)=>{x.save();x.translate(X,Y);ell(0,1,30*s,6*s,'rgba(14,40,26,.5)');x.scale(s*sx,s);x.translate(-70,-118);const o='#d9773a',o2='#b85a24',P=(p,f)=>{x.fillStyle=f;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()};ell(60,112,13,7,o2);ell(94,112,13,7,o2);ell(77,88,23,28,o);ell(78,48,20,18.5,o);P([[62,40],[60,17],[75,33]],o2);P([[94,40],[96,17],[81,33]],o2);ell(98,84,6.5,13,o,-.3);x.fillStyle='#c8642a';x.beginPath();x.moveTo(72,116);x.bezierCurveTo(24,122,2,84,18,50);x.bezierCurveTo(28,26,60,24,64,44);x.bezierCurveTo(66,60,50,64,46,72);x.bezierCurveTo(44,86,60,92,78,104);x.fill();x.strokeStyle='#e8935a';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(56,107);x.bezierCurveTo(26,100,16,70,34,48);x.stroke();x.restore()};
const spr=(k,X,Y,w,h,sx=1,omb=1)=>{x.save();x.translate(X,Y);if(omb)ell(0,0,w*.3,w*.055,'rgba(14,40,26,.5)');x.scale(sx,1);x.drawImage(IM[k],-w/2,-h,w,h);x.restore()};
const querF=(X,Y,s,sx=-1)=>spr('QUERALT',X,Y+9*s,118*s,118*s,sx);   // mira cap a l'esquerra
const rocF=(X,Y,s,sx=-1)=>spr('ROC',X,Y+6*s,140*s,140*s*70/130,sx);
const rocB=(X,Y,s,t,k)=>{const w=t*8,sp=u=>Math.sin(w-u*.9)*(2+u*5)*k;x.save();x.translate(X,Y);x.scale(s,s);x.lineCap='round';const ps=[];for(let i=0;i<=14;i++){const u=i/14;ps.push([sp(u*2.2)*.9*u,-26+u*56,u<.18?10+u*8:u<.5?12.5:Math.max(1.4,12.5*(1-(u-.5)/.52))])}
  ell(0,6,20,26,'rgba(14,40,26,.35)');x.strokeStyle='#4f5f2b';x.lineWidth=5;for(const[i,d,f]of[[4,-1,0],[4,1,Math.PI],[7,-1,Math.PI],[7,1,0]]){const p=ps[i],a=Math.sin(w+f)*5*k;x.beginPath();x.moveTo(p[0]+d*8,p[1]);x.lineTo(p[0]+d*19,p[1]-3+a);x.lineTo(p[0]+d*23,p[1]+5+a);x.stroke()}
  for(const[c,m]of[['#4f5f2b',1.6],['#7a8d42',0]])for(let i=14;i>=0;i--)ell(ps[i][0],ps[i][1],ps[i][2]+m,ps[i][2]*.8+2+m,c);for(let i=2;i<11;i++)ell(ps[i][0]+(i%2?3.4:-3.4),ps[i][1],2.2,1.9,'#3f4d20');for(const d of[-1,1]){ell(ps[0][0]+d*7.4,-31,3.6,3.6,'#7a8d42');ell(ps[0][0]+d*8.4,-32,1.7,1.9,'#fff')}x.restore()};
// ---- el Biel ----
const bielB=(X,Y,s,t,vola=0)=>{x.save();x.translate(X,Y);x.scale(s,s);if(vola)for(const k of[-1,1]){x.save();x.scale(k,1);x.rotate(-.15-Math.sin(t*15)*.65);x.fillStyle='#6e4a2f';x.beginPath();x.moveTo(5,-6);x.quadraticCurveTo(26,-20,50,-4);x.quadraticCurveTo(28,6,5,8);x.fill();x.fillStyle='#8a5d3b';x.beginPath();x.moveTo(5,-6);x.quadraticCurveTo(20,-15,34,-5);x.quadraticCurveTo(20,3,5,6);x.fill();x.restore()}
  x.fillStyle='#5a3d24';x.beginPath();x.moveTo(-6,8);x.lineTo(6,8);x.lineTo(9,30);x.lineTo(-9,30);x.fill();ell(0,1,12,15,'#8a5d3b');if(!vola){ell(-7,3,6,12,'#6e4a2f',.15);ell(7,3,6,12,'#6e4a2f',-.15)}ell(0,-16,10,9.4,'#8a5d3b');ell(-8.8,-12,3,5,'#e8643a');ell(8.8,-12,3,5,'#e8643a');x.restore()};
const bielF=(X,Y,w,t,vola,sx=1)=>{x.save();x.translate(X,Y);x.scale(sx,1);x.drawImage(IM.BIEL,-w/2,-w/2,w,w);if(vola){x.translate(w*.08,w*.02);x.rotate(.5+Math.sin(t*15)*.75);x.fillStyle='#6e4a2f';x.beginPath();x.moveTo(-w*.1,0);x.quadraticCurveTo(w*.1,-w*.62,w*.5,-w*.5);x.quadraticCurveTo(w*.42,-w*.1,w*.12,w*.1);x.fill()}x.restore()};
// ---- les teves mans: guants de llana (ni pell clara ni pell fosca: són de tothom) ----
let QP=[0,0],RP=[0,0],BP=[0,0];
const guant=(X,Y,rot,sg,tanca=0)=>{x.save();x.translate(X,Y);x.rotate(rot);x.scale(sg,1);x.fillStyle='#27406b';x.beginPath();x.moveTo(-25,44);x.lineTo(25,44);x.lineTo(38,330);x.lineTo(-38,330);x.fill();x.fillStyle='#35568c';x.fillRect(-20,44,14,286);
  x.fillStyle='#c25a17';x.beginPath();x.roundRect(-25,-36,50,76,[24,24,14,14]);x.fill();x.fillStyle='#e8781f';x.beginPath();x.roundRect(-22,-33,44,72,[21,21,12,12]);x.fill();
  x.save();x.translate(20,6);x.rotate(tanca?-.15:.5);x.fillStyle='#c25a17';x.beginPath();x.roundRect(-9,-27,20,40,10);x.fill();x.fillStyle='#e8781f';x.beginPath();x.roundRect(-7,-25,16,37,8);x.fill();x.restore();
  x.strokeStyle='#ffd76a';x.lineWidth=3;x.lineJoin='round';x.beginPath();for(let i=0;i<=8;i++)x[i?'lineTo':'moveTo'](-20+i*5,i%2?4:-3);x.stroke();x.fillStyle='#ffd76a';x.beginPath();x.roundRect(-26,34,52,17,7);x.fill();x.strokeStyle='#d99a2b';x.lineWidth=1.6;for(let i=0;i<9;i++){x.beginPath();x.moveTo(-21+i*5.2,36.5);x.lineTo(-21+i*5.2,48.5);x.stroke()}x.restore()};
// ---- els tres regals ----
const txt=(s,X,Y,sz,c,w=700,al='center')=>{x.font=`${w} ${sz}px Quicksand`;x.textAlign=al;x.fillStyle=c;x.fillText(s,X,Y)};
const orG=(y0,y1)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#fff4b8');g.addColorStop(.45,'#ffd23e');g.addColorStop(1,'#d8920f');return g};
const diploma=()=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.roundRect(-147,-93,300,196,8);x.fill();x.fillStyle='#fdf3d7';x.strokeStyle='#b98447';x.lineWidth=2.5;x.beginPath();x.roundRect(-150,-98,300,196,8);x.fill();x.stroke();x.strokeStyle='#d8a53a';x.lineWidth=2;x.beginPath();x.roundRect(-140,-88,280,176,5);x.stroke();
  txt('Diploma',0,-52,34,'#8a4a12');txt('Has fet tot el camí del bosc',0,-24,18,'#3f2a14');
  for(let n=0;n<5;n++){const X=-104+n*52;x.save();x.beginPath();x.arc(X,16,22,0,7);x.clip();x.drawImage(CROP[n+1],X-22,-6,44,44);x.restore();x.strokeStyle='#c98f2e';x.lineWidth=2.5;x.beginPath();x.arc(X,16,22,0,7);x.stroke()}
  const s=.62;[['estel',28,28],['flor',40,44],['pedra',22,18],['gla',36,40]].forEach(([k,w,h],i)=>{const q=k==='pedra'?1.15:k==='estel'?.95:.62;x.drawImage(IM[k],-114+i*34-w*q/2,64-h*q/2,w*q,h*q)});
  ell(104,64,19,19,'#b8391f');ell(104,64,14.5,14.5,'#d14f31');x.save();x.translate(104,64);x.scale(.36,.36);x.translate(-50,-50);x.fillStyle='#ffe3b0';x.fill(new Path2D('M50 76V64M50 66C42 68 37 63 40 57C33 56 32 48 38 45C34 39 39 32 45 34C46 27 54 27 55 34C61 32 66 39 62 45C68 48 67 56 60 57C63 63 58 68 50 66Z'));x.restore()};
const placa=()=>{halo(0,0,210,.55);x.fillStyle='#b8391f';for(const k of[-1,1]){x.beginPath();x.moveTo(k*118,-10);x.lineTo(k*166,6);x.lineTo(k*146,28);x.lineTo(k*166,54);x.lineTo(k*112,40);x.fill()}x.fillStyle='#8a5a06';x.beginPath();x.roundRect(-139,-57,278,114,26);x.fill();x.fillStyle=orG(-54,54);x.beginPath();x.roundRect(-135,-53,270,106,23);x.fill();x.strokeStyle='#fff6cf';x.lineWidth=2.5;x.beginPath();x.roundRect(-126,-44,252,88,17);x.stroke();txt('Moltes',0,-6,35,'#5c3500');txt('felicitats!',0,31,35,'#5c3500')};
const pissarra=()=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.roundRect(-137,-73,280,156,14);x.fill();x.fillStyle='#8a5a2b';x.beginPath();x.roundRect(-141,-79,282,158,13);x.fill();x.strokeStyle='#5e3a18';x.lineWidth=2;x.stroke();x.fillStyle='#2f3843';x.beginPath();x.roundRect(-128,-66,256,132,6);x.fill();x.fillStyle='rgba(255,255,255,.05)';x.beginPath();x.moveTo(-120,60);x.lineTo(-40,-62);x.lineTo(20,-62);x.lineTo(-60,60);x.fill();txt('Gràcies',0,-18,36,'#fff8e6');txt('pel teu esforç!',0,24,31,'#ffe08a');lin([[-88,42],[0,50],[88,40]],3,'#ffb347')};
// ---- el text del cel (es queda per sempre) ----
let TX=[];const CROP={},DOTS={};
const prepT=()=>{const c0=document.createElement('canvas').getContext('2d');for(const[s,w,y]of[['Excel·lent!',214,137],['Moltes felicitats!',348,184],['Gràcies pel teu esforç!',330,226]]){c0.font='700 100px Quicksand';const sz=100*w/c0.measureText(s).width,c=document.createElement('canvas'),K=4;c.width=390*K;c.height=80*K;const g=c.getContext('2d');g.scale(K,K);g.font=`700 ${sz}px Quicksand`;g.textAlign='center';g.lineJoin='round';g.shadowColor='rgba(255,200,70,.95)';g.shadowBlur=11*K;g.strokeStyle='#7a4a00';g.lineWidth=5;g.strokeText(s,195,52);g.shadowBlur=0;g.strokeStyle='#5c3500';g.lineWidth=4;g.strokeText(s,195,52);const q=g.createLinearGradient(0,20,0,60);q.addColorStop(0,'#fffbe0');q.addColorStop(.5,'#ffdf5e');q.addColorStop(1,'#ffb92e');g.fillStyle=q;g.fillText(s,195,52);TX.push({c,y,w})}
  const OY={1:250,2:205,3:140,4:215,5:210};for(let n=1;n<=5;n++){const I=IM['L'+n],k=I.width/360,c=document.createElement('canvas');c.width=c.height=540;c.getContext('2d').drawImage(I,0,OY[n]*k,I.width,I.width,0,0,540,540);CROP[n]=c;const s=document.createElement('canvas');s.width=s.height=41;const g=s.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,41,41);const d=g.getImageData(0,0,41,41).data,o=[],r=rnd(n*9);for(let j=0;j<41;j++)for(let i=0;i<41;i++){const a=(i-20)/20,b=(j-20)/20;if(a*a+b*b>1)continue;const q=(j*41+i)*4,f=1.35;o.push([a,b,`rgb(${Math.min(255,d[q]*f+25)|0},${Math.min(255,d[q+1]*f+25)|0},${Math.min(255,d[q+2]*f+25)|0})`,r()])}DOTS[n]=o}};
const TT={71:[[49,1.5],[50.6,2],[52.7,2]],72:[[47.6,1.5],[49.2,2],[51.3,2]],73:[[39,1.5],[40.6,2],[42.7,2]]};const cel=(t,v)=>{TT[v].forEach(([t0,d],i)=>{const u=cl((t-t0)/d);if(u<=0)return;const{c,y,w}=TX[i],x0=195-w/2-8,xe=x0+(w+16)*u,sw=Math.exp(-Math.max(0,t-t0-d)*2);x.save();x.beginPath();x.rect(0,y-60,u<1?xe:390,90);x.clip();x.globalAlpha=.93+.07*Math.sin(t*2.2+i);x.drawImage(c,0,y-52,390,80);x.restore();
  if(u<1){x.save();x.globalCompositeOperation='lighter';halo(xe,y-14,34,.9);const r=rnd((t*30|0)+i*99);for(let k=0;k<26;k++){const a=r()*6.28,m=r()*24;ell(xe-r()*22+Math.cos(a)*m*.5,y-14+Math.sin(a)*m+r()*r()*26,1.5,1.5,`rgba(255,${200+r()*55|0},120,${.9-r()*.5})`)}x.restore()}
  else{x.save();x.globalCompositeOperation='lighter';for(let k=0;k<7;k++){const X=195-w/2+((k*97+i*41)%100)/100*w,tw=Math.pow(Math.max(0,Math.sin(t*1.7+k*2.1+i)),6),Y=y-30+((k*53)%30);x.strokeStyle=`rgba(255,250,220,${tw})`;x.lineWidth=1.3;x.beginPath();x.moveTo(X-6*tw,Y);x.lineTo(X+6*tw,Y);x.moveTo(X,Y-6*tw);x.lineTo(X,Y+6*tw);x.stroke()}x.restore()}})};
// ---- A: cada paisatge és un foc d'artifici ----
const paisFoc=(t,[t0,X,Y,n,te])=>{const u=t-t0-.75,R=98;if(u<0||t>te+1.5)return;const e=1-Math.exp(-6.5*u),f=t-te,al=f<0?1:cl(1-f/1.3),im=S(.28,.7,u)*(1-S(-.1,.25,f));x.save();x.globalCompositeOperation='lighter';halo(X,Y,R*1.9,.6*Math.exp(-u*3)+.2*al);x.restore();
  if(im>0){x.save();x.globalAlpha=im*.8;x.beginPath();x.arc(X,Y,R*e,0,7);x.clip();x.drawImage(CROP[n],X-R*e,Y-R*e,2*R*e,2*R*e);x.restore()}
  const S0=L(1.9,2.2,S(0,.6,u))*(f>0?1-.4*f:1);x.globalAlpha=al;for(const[a,b,c,q]of DOTS[n]){const k=f>0?1+f*(.25+q*.5):1;x.globalAlpha=al*(im>.3?.55+.45*Math.sin(t*9+q*30):1);x.fillStyle=u<.25?'#fff3c4':c;x.beginPath();x.arc(X+a*R*e*k,Y+b*R*e*k+(f>0?f*f*46*(.4+q):0),S0,0,7);x.fill()}x.globalAlpha=1;
  x.save();x.globalCompositeOperation='lighter';const r=rnd(n);for(let i=0;i<46;i++){const a=i/46*6.283,l=u-r()*.25;if(l<=0)continue;const c=l%1.1,m=R*e+c*22;x.strokeStyle=`rgba(255,214,96,${al*(1-c/1.1)})`;x.lineWidth=2;x.lineCap='round';x.beginPath();x.moveTo(X+Math.cos(a)*m,Y+Math.sin(a)*m+c*c*8);x.lineTo(X+Math.cos(a)*(m+6),Y+Math.sin(a)*(m+6)+c*c*8);x.stroke()}x.restore()};
// ---- B: cada paisatge és una bombolla ----
const bombo=(t,[t0,X,Y,n,te])=>{const u=t-t0,f=t-te;if(u<0||f>.5)return;const p=S(0,2.1,u),A=X+Math.sin(t*1.1+n)*7*p+(1-p)*(195-X)*.35,B=L(520,Y,1-(1-p)*(1-p))+Math.sin(t*1.5+n*2)*5,R=L(7,64,S(0,1.9,u)),w=1+.035*Math.sin(t*3.1+n);
  if(f>0){x.save();x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(210,240,255,${1-f/.5})`;x.lineWidth=2.5;x.beginPath();x.arc(A,B,R+f*34,0,7);x.stroke();for(let i=0;i<18;i++){const a=i/18*6.283,m=R+f*70;ell(A+Math.cos(a)*m,B+Math.sin(a)*m+f*f*60,2.2*(1-f/.5),2.2*(1-f/.5),'#d8f1ff')}x.restore();return}
  x.save();x.translate(A,B);x.scale(w,1/w);x.save();x.beginPath();x.arc(0,0,R,0,7);x.clip();x.drawImage(CROP[n],-R,-R,2*R,2*R);let g=x.createRadialGradient(0,0,R*.55,0,0,R);g.addColorStop(0,'rgba(190,230,255,0)');g.addColorStop(.75,'rgba(150,215,255,.22)');g.addColorStop(.9,'rgba(255,190,240,.42)');g.addColorStop(1,'rgba(200,255,225,.7)');x.fillStyle=g;x.fillRect(-R,-R,2*R,2*R);ell(-R*.42,-R*.52,R*.26,R*.13,'rgba(255,255,255,.75)',-.7);ell(R*.5,R*.56,R*.13,R*.06,'rgba(255,255,255,.55)',-.7);x.restore();x.strokeStyle='rgba(235,250,255,.85)';x.lineWidth=1.6;x.beginPath();x.arc(0,0,R,0,7);x.stroke();x.restore()};
// ---- càmera: quieta fins que et donen la mà ----
const CAMK=[[37.9,195,422,1],[39.6,205,560,1.7],[41.4,185,560,2.6],[43.4,168,500,4.2],[45.2,165,462,7.4],[46,165,459,8.4]],CAMF=[[37.9,195,422,1],[39.9,270,560,1.7],[42,308,674,2.5],[44,312,680,2.6]];
const cam=(t,v,fi)=>v===71?(fi?herm([[45,165,440,2.5],[47.9,165,436,2.3],[50.6,195,422,1],[70,195,422,1]],t):t<=TW?[195,422,1]:herm(CAMK,t)):v===72?(fi?herm([[41,306,705,2.7],[45.9,306,700,2.55],[49,195,422,1],[70,195,422,1]],t):t<=TW?[195,422,1]:herm(CAMF,t)):[195,422,1];
const PY=732;
// ---- amics grans ----
const grans=(t)=>{if(t>TL2+1)return;const k=S(1.6,4.3,t),cam1=t>TW,wk=(t>1.6&&t<4.3)||(t>TW&&t<45.6),w=wk?t*8.5:0,hp=(f,p,a)=>Math.abs(Math.sin(t*f+p))*a;
  // girs: davant→esquena (4.3), esquena→davant (TG), davant→esquena (TW)
  const gir=T=>{const u=cl((t-T)/.4);return[Math.max(.1,Math.abs(1-2*u)),u>=.5]};let b=false,sx=1;for(const T of[4.2,TG,TW-.1]){const[q,m]=gir(T);if(t>T&&t<T+.4)sx=q;if(t>=T&&m)b=T!==TG}
  const sus=t>TG&&t<TG+.9?Math.sin(cl((t-TG)/.55)*Math.PI)*16:0,alg=t>4.7&&t<TG?hp(3.2,0,3):0,fest=0;
  const en=TWv[VV]===37.9&&VV===71?S(43.4,45,t):0,pS=(k0,A,B,s0,s1)=>[L(A[0],B[0],k0),L(A[1],B[1],k0),L(s0,s1,k0)];
  // qui dona el regal s'acosta
  const da=i=>S(GT[i]-.1,GT[i]+.45,t)*(1-S(GT[i]+.9,GT[i]+1.5,t));
  let P0=pS(k,[272,744],[150,PY],.42,.96),Q0=pS(k,[358,734],[268,PY-2],.46,1),R0=pS(k,[334,760],[56,PY+6],.5,.95);
  {const bk=S(TG+.5,TG+1.4,t);for(const p of[P0,Q0,R0]){p[1]-=64*bk;p[2]*=1-.06*bk}Q0[0]+=14*bk;R0[0]+=14*bk}
  const PB=P0.slice(),QB0=Q0.slice(),RB0=R0.slice();if(cam1){const q=S(TW,TW+1.4,t),f=VV===72?S(40.8,42,t):0;P0=[L(PB[0],118,q)-f*18+en*52,L(PB[1],PY+30,q)-en*62,L(PB[2],1.06,q)*(1-.32*en)];Q0=[L(QB0[0],250,q)+f*52-en*30,L(QB0[1],PY-38,q)-en*26,L(QB0[2],.88,q)*(1-.4*en)];R0=[L(RB0[0],196,q)-f*150-en*4,L(RB0[1],PY-8,q)-en*50,L(RB0[2],1,q)*(1-.4*en)]}
  const al=1;x.globalAlpha=al;
  const ord=[];
  ord.push([R0[1],()=>{const rv=viu(RK,t,R0);if(rv){const[a,b2]=rv;rocF(a[0],a[1]-Math.abs(Math.sin(t*9))*3,a[2],b2[0]>a[0]?-1:1);RP=[a[0]+(b2[0]>a[0]?62:-62)*a[2],a[1]-34*a[2]];return}const y=R0[1]-sus*.3-da(2)*-10;if(b||cam1)rocB(R0[0],y-26*R0[2],1.35*R0[2],t,wk?1:.25);else rocF(R0[0]+da(2)*26,y,R0[2]*1.0*(sx<1?1:1),-1*sx)}]);
  ord.push([Q0[1],()=>{const qv=viu(QK,t,Q0);if(qv){const[a,b2]=qv,puja=t>25.95&&t<27.65,h=puja?0:Math.abs(Math.sin(t*9))*14*a[2];if(puja){x.save();x.translate(a[0]+2,a[1]);x.rotate(t<27.05?-Math.PI/2:Math.PI/2);x.drawImage(IM.QUERALT,-38,-52,76,76);x.restore()}else querF(a[0],a[1]-h,a[2],b2[0]>a[0]?1:-1);QP=[a[0]+(t<27.6?0:-34*a[2]),a[1]-(puja?14:46*a[2]+h)];return}const y=Q0[1]-(wk?hp(8.5,0,13*Q0[2]):0)-sus-alg*1.3-fest*Math.abs(Math.sin(t*6.5))*1.4;if(b||cam1)querB(Q0[0]-da(0)*20,y,Q0[2],sx);else querF(Q0[0]-da(0)*24,y+da(0)*8,Q0[2],(k<1&&t<4?-1:-1)*sx)}]);
  ord.push([P0[1],()=>{let l=[-38,-90],r=[38,-90],boca=0;const y=P0[1]-sus*.8-fest*.5*Math.abs(Math.sin(t*6.5+.6));if(wk&&!cam1){l=[-36+Math.sin(w)*6,-92];r=[36+Math.sin(w)*6,-92]}
    if(b&&!cam1){const m=S(5,5.8,t);const f=S(19.9,20.4,t)*(1-S(20.7,21.1,t));const u=[L(-38,-60,m),L(-90,-190+Math.sin(t*1.4)*5,m)];l=[L(u[0],-52,f),L(u[1],-212+Math.sin(t*9)*6,f)];r=[L(38,62,f),L(-90,-200+Math.sin(t*9+1)*6,f)]}
    if(!b&&t>TG){const o=S(TG+.3,TG+.8,t)*(1-S(TG+1.4,TG+2,t));l=[L(-38,-66,o),L(-90,-150,o)];r=[L(38,66,o),L(-90,-150,o)];boca=1;const m=TW<90?S(TM,TM+.6,t):0;r=[L(r[0],44,m),L(r[1],-52,m)];const g1=S(30.9,31.5,t)*(1-S(32.9,33.5,t)),g2=S(32.4,32.9,t)*(1-S(34.2,34.7,t));r=[L(r[0],L(58,40,S(31.7,32.4,t)),g1),L(r[1],L(-70,-62,S(31.7,32.4,t)),g1)];l=[L(l[0],L(-36,24,S(33.2,33.8,t)),g2),L(l[1],L(-52,-70,S(33.2,33.8,t)),g2)]}
    if(cam1){r=[L(44,52,S(TW,TW+.8,t)),L(-52,-74,S(TW,TW+.8,t))+Math.sin(t*4.2)*2*(wk?1:0)]}
    pau(P0[0],y,P0[2],sx,b||cam1,{l,r,w,boca});HAND=[P0[0]+r[0]*P0[2]*sx,y+r[1]*P0[2]];HANL=[P0[0]+l[0]*P0[2]*sx,y+l[1]*P0[2]]}]);
  ord.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
  // el Biel: a l'espatlla, vola per donar el seu regal, i vola al davant pel camí
  {const sh=[P0[0]+34*P0[2],P0[1]-168*P0[2]-sus*.8];if(t<1.6)0;else if(t<4.3){const q=S(1.6,4.3,t);bielF(L(303,sh[0],q),L(690,sh[1]-8,q)-Math.sin(q*Math.PI)*50,L(26,42,q),t,1,-1)}
    else if(t>22.3&&t<26.1){const a=herm(BK.map((q,i)=>i===0||i===BK.length-1?[q[0],sh[0]+4,sh[1]-12,44]:q),t),b3=herm(BK.map((q,i)=>i===0||i===BK.length-1?[q[0],sh[0]+4,sh[1]-12,44]:q),t+.05);bielF(a[0],a[1],a[2],t,1,b3[0]>a[0]?-1:1);BP=[a[0]+(b3[0]>a[0]?1:-1)*a[2]*.42,a[1]]}else if(!cam1){const d=S(GT[1]-.6,GT[1]+.1,t)*(1-S(GT[1]+1.2,GT[1]+2,t));if(d>0)bielF(L(sh[0],214,d),L(sh[1]-12,545,d)-Math.sin(d*Math.PI)*24,L(42,62,d),t,1,1);else if(b)bielB(sh[0]+4,sh[1]-12,.95,t);else bielF(sh[0]+4,sh[1]-12,44,t,0,1)}
    else{const q=S(TW,TW+1.2,t),ff=VV===72?S(40.2,41.6,t):0;bielB(L(sh[0],212,q)+Math.sin(t*1.3)*26*q*(1-en)*(1-ff*.7)+ff*92,L(sh[1]-12,455,q)-ff*62+Math.sin(t*2.1)*12+en*40,L(.95,1.15,q)*(1-.35*en),t,1)}}
  x.globalAlpha=1};
const EST=[205,262],BK=[[22.3,0,0,0],[23.5,222,268,30],[23.8,218,266,30],[25.2,212,700,56],[26.1,0,0,0]];let HAND=[0,0],HANL=[0,0];const QK=[[25,0,0,0],[25.9,306,632,.6],[26.7,322,520,.55],[27.05,322,512,.55],[27.7,312,632,.6],[28.6,246,718,.95],[29.5,0,0,0]],RK=[[28.3,0,0,0],[29.1,30,672,.8],[29.5,30,676,.8],[30.6,132,738,1],[31.4,0,0,0]],viu=(K,t,P)=>{const k=K.map((q,i)=>i===0||i===K.length-1?[q[0],...P]:q);return t>k[0][0]&&t<k[k.length-1][0]?[herm(k,t),herm(k,t+.05)]:null};
// ---- mans i regals ----
const IT=[['E',25.15,2],['G',28.55,3],['S',30.6,1],['F',32.4,0],['M',33.85,4]];
const item=(k,X,Y,s,rot=0)=>{x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);if(k==='E'){halo(0,0,24,.7);x.drawImage(IM.estel,-19,-19,38,38)}else if(k==='G')x.drawImage(IM.gla,-20,-22,40,44);else if(k==='S')x.drawImage(IM.pedra,-20,-16,40,32);else if(k==='F')x.drawImage(IM.flor,-22,-22,44,48);else x.drawImage(IM.moneda,-16,-16,32,32);x.restore()};
const regals=(t,v)=>{if(t<TG+.4)return;const puja=S(TG+.5,TG+1.5,t),resp=Math.sin(t*1.8)*2.5,guarda=S(34.9,35.7,t);let Lh=[153,L(990,808,puja)+resp,.42],Rh=[237,L(990,808,puja)+resp,-.42],tan=0;
  // el camí de cada premi: de la boca o la mà de qui el porta, fins a les teves mans
  const port={E:[23.75,()=>BP],G:[26.95,()=>QP],S:[29.35,()=>RP],F:[31.45,()=>[HAND[0]+4,HAND[1]-8]],M:[32.95,()=>[HANL[0],HANL[1]-6]]};
  halo(195,752,130,.4*S(25,26,t)*(1-guarda));
  for(const[k,t1,sl]of IT){const[t0,on]=port[k];if(t<t0-.5||t>35.75)continue;const D1=[195+(sl-2)*39,752-(2-Math.abs(sl-2))*13+resp];
    if(t<t0){const u=S(t0-.5,t0,t),o=k==='F'?[222,700]:k==='M'?[BX,BYY-24]:null;if(o){const q=on();item(k,L(o[0],q[0],u),L(o[1],q[1],u)-Math.sin(u*3.14)*14,L(.5,.95,u))}continue}
    if(t<t1-.25){const q=on();item(k,q[0],q[1],k==='E'?.95:k==='G'&&t<27.8?.55:k==='S'?.8:.95);if(t<t0+.5)espurna(q[0],q[1],t-t0,COL[k]);continue}
    const u=S(t1-.25,t1+.35,t),q=on(),a=t-t1-.35;if(u<1){port[k].p=port[k].p||0}const o=u<1?q:D1,X=L(o[0],D1[0],u),Y=L(o[1],D1[1],u)-Math.sin(u*Math.PI)*22;const s=(1.3+.25*Math.exp(-Math.max(0,a)*4)*Math.cos(Math.max(0,a)*12)*(u>=1?1:0))*(1-guarda*.8);
    item(k,L(X,195,guarda),L(Y,775,guarda),s,Math.sin(t*2+sl)*.06);espurna(D1[0],D1[1]-4,a,COL[k]);espurna(D1[0],D1[1]-4,t-34.35-sl*.04,COL[k])}
  const m=TW<90?S(TM+.4,TM+1.3,t):0;Lh[1]+=S(TM,TM+1,t)*240;if(m>0){Rh=[L(Rh[0],HAND[0]+4,m),L(Rh[1],HAND[1]+22,m),L(-.42,-.12,m)];tan=m>.9?1:0}else if(TW>90)Rh[1]+=S(TM,TM+1,t)*240;const en=v===71?S(43.8,45.1,t):0;if(en>0)x.globalAlpha=1-en;
  guant(Lh[0],Lh[1],Lh[2],1);guant(Rh[0],Rh[1],Rh[2],-1,tan);if(m>.95){ell(HAND[0],HAND[1]+4,9.5,7.5,'#a9713f');ell(HAND[0],HAND[1]+3.4,8.4,6.4,'#c98b5e')}x.globalAlpha=1};
// ---- tu, d'esquena, dret (gorra, bufanda i guants: no se't veu la pell) ----
const tuG=(X,Y,s,l,rr)=>{x.save();x.translate(X,Y);ell(0,0,38*s,7*s,'rgba(14,40,26,.5)');x.scale(s,s);const arm=(sg,h)=>{const S0=[sg*25,-146],e=[(S0[0]+h[0])/2+sg*4,(S0[1]+h[1])/2-4];lin([S0,e,h],19,'#27406b');lin([S0,e,h],15.5,'#35568c');ell(h[0],h[1],11,11,'#c25a17');ell(h[0],h[1],9.6,9.6,'#e8781f')};
  for(const q of[-13,13]){x.fillStyle='#5a3d24';x.beginPath();x.roundRect(q-11.5,-88,23,82,7);x.fill();x.fillStyle='#6f4d2e';x.beginPath();x.roundRect(q-9.5,-88,18,80,6);x.fill();ell(q,-4,14,7,'#2e1c12')}
  x.fillStyle='#27406b';x.beginPath();x.moveTo(-30,-150);x.quadraticCurveTo(0,-166,30,-150);x.lineTo(29,-76);x.quadraticCurveTo(0,-68,-29,-76);x.fill();x.fillStyle='#35568c';x.beginPath();x.moveTo(-27,-149);x.quadraticCurveTo(0,-163,27,-149);x.lineTo(26,-82);x.quadraticCurveTo(0,-75,-26,-82);x.fill();
  if(l)arm(-1,l);if(rr)arm(1,rr);ell(0,-183,22.5,24,'#c25a17');ell(0,-184,21,22.5,'#e8781f');for(const q of[-12,-4,4,12])lin([[q*.6,-203],[q,-186]],1.6,'#c25a17');x.fillStyle='#d99a2b';x.beginPath();x.roundRect(-23,-181,46,14,6);x.fill();x.fillStyle='#ffd76a';x.beginPath();x.roundRect(-23,-182,46,12,6);x.fill();ell(0,-210,8.5,8.5,'#ffd76a');x.fillStyle='#d99a2b';x.beginPath();x.roundRect(-21,-166,42,15,7);x.fill();x.fillStyle='#ffd76a';x.beginPath();x.roundRect(-21,-167,42,13,7);x.fill();x.save();x.translate(9,-156);x.rotate(-.12);x.fillStyle='#ffd76a';x.fillRect(-6,0,12,34);x.fillStyle='#d99a2b';x.fillRect(-6,26,12,3);x.restore();x.restore()};
const abra=t=>{const e=S(36,37.6,t),dy=(1-e)*70,b=Math.sin(t*1.15),al=1.8*b,re=Math.sin(t*2.1)*1.2,Y=822+dy;
  rocB(62+al*.6,Y-22,1.55,t,.22);
  pau(124+al,Y,1.04,1,1,{l:[-42,-90+re],r:[30,-96]});querB(284+al,Y-2,1.28,-1);
  tuG(203+al,Y+4,1.0,null,[60,-104+re]);
  x.save();x.translate(124+al,Y);x.scale(1.04,1.04);{const h=[92,-134+re];lin([[25,-146],[62,-158],h],17,'#1f6b41');lin([[25,-146],[62,-158],h],14,'#2f8a57');ell(h[0],h[1],8.4,8.4,'#a9713f');ell(h[0],h[1],7.4,7.4,'#c98b5e')}x.restore();
  lin([[258+al,Y-70],[242+al,Y-79],[227+al,Y-80]],12,'#b85a24');lin([[258+al,Y-70],[242+al,Y-79],[227+al,Y-80]],9.5,'#d9773a');
  bielB(203+al,Y-228+re,1.0,t)};
// ---- les siluetes a les finestres ----
const finestres=t=>{const B=Math.sin(t*2)*.5,c='#7a4418';for(const sg of[-1,1]){const X=CX+sg*42,Y=BY-64;x.save();x.beginPath();x.rect(X-11,Y+3,22,21);x.clip();if(sg<0){ell(X-5,Y+13+B,4.3,4.7,c);x.fillStyle=c;x.fillRect(X-11,Y+18+B,12,9);ell(X+5.5,Y+13.5-B,4.4,4.6,c);ell(X+5.5,Y+8-B,1.8,1.8,c);x.fillRect(X+.5,Y+18.6-B,11,9)}else{ell(X-3,Y+15+B,4.6,4.4,c);x.fillStyle=c;x.beginPath();x.moveTo(X-7.2,Y+13+B);x.lineTo(X-6.4,Y+7.5+B);x.lineTo(X-3.4,Y+11+B);x.lineTo(X-.4,Y+7.5+B);x.lineTo(X+1,Y+13+B);x.fill();ell(X-3,Y+23+B,6,6,c);ell(X+6.5,Y+20-B,3.4,3.8,c);ell(X+6.2,Y+15.6-B,2.5,2.4,c)}x.restore();x.fillStyle='#5e3a18';x.fillRect(X-1,Y+3,2,21);x.fillRect(X-11,Y+12.5,22,2)}};
// ---- imatge final: tots a la foguera, i tu també, a la teva pedra ----
const tu=(t)=>{x.save();x.translate(268,779);ell(0,1,14.5,19,'#27406b');ell(0,-1,13,18,'#35568c');lin([[-13,-8],[-18,4],[-13,12]],8,'#35568c');lin([[13,-8],[18,4],[13,12]],8,'#35568c');ell(-13,12,5,5,'#e8781f');ell(13,12,5,5,'#e8781f');x.fillStyle='#ffd76a';x.beginPath();x.roundRect(-9,-24,18,8,4);x.fill();ell(0,-33,12,12.5,'#c25a17');ell(0,-33.5,11,11.5,'#e8781f');x.fillStyle='#ffd76a';x.beginPath();x.roundRect(-12,-31,24,7,3.5);x.fill();ell(0,-46,4.5,4.5,'#ffd76a');x.restore()};
const petits=(t,fi)=>{const s=(k,X,Y,w,h,fl=1)=>{x.save();x.translate(X,Y);x.scale(fl,1);x.drawImage(IM[k],-w/2,-h/2,w,h);x.restore()};x.drawImage(IM.PAU,FX-66,FY-50,58,75.8);s('BIEL',FX-13,FY-22,24,24);s('QUERALT',FX+42,FY-8,56,56,-1);s('ROC',FX+18,FY+40,72,72*70/130);if(fi)tu(t)};
let VV=71;const FADE={71:[45.7,46.9],72:[43,44.2],73:[36,37.2]};
const esc=(v,t,fi)=>{let[X,Y,z]=cam(t,v,fi);z=Math.max(1,z);X=cl(X,195/z,W-195/z);Y=cl(Y,422/z,H-422/z);const ini0=()=>{x.setTransform(2,0,0,2,0,0);x.globalAlpha=1};ini0();x.fillStyle='#0e1626';x.fillRect(0,0,W,H);x.translate(195,422);x.scale(z,z);x.translate(-X,-Y);
  const pl=PL[v],T0=TT[v][0][0],ob=v===71?S(39.4,41.6,t):S(TT[v][2][0],TT[v][2][0]+1.8,t);ATE=1-.4*S(T0-1,T0,t);
  x.drawImage(IM.cel,0,0,W,H);for(const f of FW[v])foc1(t,f);for(const q of pl)if(q.p.k==='E')premi(q,t,0);cel(t,v);
  x.drawImage(IM.terra,0,0,W,H);if(z>2.2)x.drawImage(IM.cab,90,380,150,150);const[la,lc,lx]=llumF(t,v);for(const q of pl)if('SGF'.includes(q.p.k))premi(q,t,0);
  porta(ob,t);if(fi&&v===71)finestres(t);seient(t);const seg=t<1.6||(fi&&v===72);if(seg)petits(t,fi);else{ell(FX-54,FY+16,17,10,'#5d6670');ell(FX-55,FY+13,14,7,'#7b8590')}foc(t);
  for(const q of pl)if(q.p.k==='M')premi(q,t,0);x.drawImage(IM.cisf,0,0,W,H);
  if(la>0){x.save();x.globalCompositeOperation='lighter';halo(lx,370,420,.18*la,lc);x.restore()}
  if(!fi)for(const c of CI[v])bombo(t,c);
  ini0();if(t>=1.6&&!fi)grans(t);if(fi&&v===73)abra(t);x.save();x.translate(195,422);x.scale(z,z);x.translate(-X,-Y);for(const q of pl)premi(q,t,1);x.restore();
  if(!fi)regals(t,v)};
const V=(v,t)=>{VV=v;TW=TWv[v];const[a,b]=FADE[v],k=S(a,b,t);let f=null;if(k<1)esc(v,t,0);if(k>0&&k<1){f=document.createElement('canvas');f.width=cv.width;f.height=cv.height;f.getContext('2d').drawImage(cv,0,0)}if(k>0)esc(v,t,1);if(f){x.setTransform(2,0,0,2,0,0);x.globalAlpha=1-k;x.drawImage(f,0,0,W,H);x.globalAlpha=1}
  const ll=v===71?S(44.2,45.6,t)*(1-S(46,47.4,t)):v===73?.55*S(35.7,36.5,t)*(1-S(36.7,37.8,t)):0;if(ll>0){const g=x.createRadialGradient(195,440,0,195,440,620);g.addColorStop(0,`rgba(255,244,205,${ll})`);g.addColorStop(1,`rgba(255,214,130,${cl(ll*1.6-.6)})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
  const q=1-S(0,.7,t);if(q>0){x.globalAlpha=q;x.fillStyle='#0e1626';x.fillRect(0,0,W,H);x.globalAlpha=1}};
window.fes=(v,t)=>{V(v,t);return cv.toDataURL('image/jpeg',.93).slice(23)};
