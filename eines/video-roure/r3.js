// ===== TRES VERSIONS DE «SEGUIM LA QUERALT» (11, 12, 13): cada salt cau a cada cop de la música (0,42 s) =====
const B=.42,ES=B*30,PUJ=ES+6.72;                       // ES = comença l'escala; PUJ = és al replà
const PE=[[293,499],[319,523],[372,512],[396,530]],ALL=GRA.map(q=>[OX+q[0],GY+q[1]]).concat([[OX+72,GY+PY],[OX+44,GY+PY],[OX+14,GY+PY]]);
const TRONC=[];                                         // 12: pedres i soques vora el camí [x, alçada, tipus]
const RI2=[868,1000];
const SEQ={};for(const v of[11,12,13]){const s=[[1.68-B,-44,520,16,0]];let t=1.68;const p=(X,Y,h=22,g=0,d=1)=>{s.push([t,X,Y,h,g]);t+=B*d};
  p(28,514);p(86,508,20);p(146,506,24);p(212,503,22);p(262,501,16,0,.5);PE.forEach(([X,Y],i)=>p(X,Y+1,24,0,1));p(446,GR(446)+4,26,v===13?1:0);
  if(v===11){const n=Math.round((ES-t)/B);for(let i=1;i<=n;i++){const X=L(446,ALL[0][0]-34,i/(n+0.0001));p(X,GR(X)+5,i%4===0?34:22)}}
  if(v===12){const D=[1,1,.5,.5,1,1,.5,.5,1,1];let tot=(ES-t)/B,X=446,i=0,ac=0;while(ac<tot-.01){const d=Math.min(D[i%10],tot-ac);ac+=d;X=L(446,ALL[0][0]-34,ac/tot);const riu=X>RI2[0]-14&&X<RI2[1]+14,lliure=X>OX-190;const a=lliure?0:riu?0:[14,24,10,30,18][i%5];if(!lliure)TRONC.push([X,a,riu?'p':['r','s','b','r','s'][i%5]]);p(X,GR(X)+(riu?9:4)-a,d<1?15:26,0,1);t+=B*(d-1);i++}
    // els temps de cada salt van segons la durada del salt
  }
  if(v===13){const n=Math.round((ES-t)/B),pa=3;let i=1;const Xb=OX-120,n1=Math.round(n*.56);for(;i<=n1;i++){const X=L(446,Xb,i/n1);p(X,GR(X)+5,i%4===0?46:22,i%4===0?1:0)}for(let k=0;k<pa;k++,i++)p(Xb,GR(Xb)+5,k===1?20:9,0);const m=n-i+1;for(let k=1;k<=m;k++){const X=L(Xb,ALL[0][0]-34,k/m);p(X,GR(X)+5,k===m?20:24)}}
  // escala
  t=ES;if(v===11)for(let i=0;i<ALL.length;i++){s.push([ES+i*.21,ALL[i][0],ALL[i][1],10,0])}
  if(v===12){let i=0,k=0;while(i<ALL.length){s.push([t,ALL[i][0],ALL[i][1],k%3===0&&i?22:9,0]);const st=[1,1,2][k%3];i+=st;t+=.21*st;k++}}
  if(v===13)for(let i=0;i<ALL.length;i+=2)s.push([ES+i*.21,ALL[i][0],ALL[i][1],i&&i%8===0?30:17,i&&i%8===0?1:0]);
  s.sort((a,b)=>a[0]-b[0]);SEQ[v]=s}
const seg=(s,t)=>{let i=0;while(i<s.length-2&&t>=s[i+1][0])i++;return i};
const onQ=(v,t)=>{const s=SEQ[v],n=s[s.length-1];if(t>=n[0])return{X:n[1],Y:n[2],d:-1,rot:0,sq:0,Yt:n[2]};const i=seg(s,t),a=s[i],b=s[i+1],D=b[0]-a[0],u=cl((t-a[0])/D),q=D<.3?.12:.26,k=cl((u-q)/(1-q)),e=k*k*(3-2*k)*.45+k*.55,dx=b[1]-a[1];return{X:L(a[1],b[1],e),Y:L(a[2],b[2],e)-Math.sin(k*Math.PI)*b[3],Yt:L(a[2],b[2],e),d:Math.abs(dx)<2?0:dx<0?-1:1,rot:b[4]?k*Math.PI*2:k>0&&k<1?(k-.5)*.34:0,sq:k===0?Math.sin(cl(u/q)*Math.PI)*.16:-Math.sin(k*Math.PI)*.07}};
const lin=(v,t)=>{const s=SEQ[v],n=s[s.length-1];if(t>=n[0])return[n[1],n[2],-1];const i=seg(s,t),a=s[i],b=s[i+1],u=cl((t-a[0])/(b[0]-a[0]));return[L(a[1],b[1],u),L(a[2],b[2],u),b[1]<a[1]-1?-1:1]};
const suau=(v,t)=>{let X=0,Y=0;for(let k=-4;k<=4;k++){const p=lin(v,Math.max(1.3,t+k*.14));X+=p[0]/9;Y+=p[1]/9}return[X,Y]};
const quS=(p,w,al=1)=>{x.save();x.translate(p.X,p.Y);if(p.rot&&Math.abs(p.rot)>.5){x.translate(0,-w*.42);x.rotate(p.rot*(p.d||1));x.translate(0,w*.42)}x.scale(1+p.sq*.6,1-p.sq);qu(0,0,w,p.d||1,Math.abs(p.rot)>.5?0:p.rot,al);x.restore()};
const roca=(X,Y,a,k,i)=>{if(k==='p'){E(x,X,Y+9,17,8.5,'#0f2f52');E(x,X,Y+8,15.4,7,'#4f93d6');E(x,X-4,Y+5.6,6,2.4,'#d8ecff');return}const y=Y+4;omb(X,y,20);
  if(k==='s'){x.fillStyle='#7a5230';x.fillRect(X-15,y-a,30,a);E(x,X,y,15,4,'#6b4526');E(x,X,y-a,15,4.6,'#e0b57a');x.strokeStyle='#a9793f';x.lineWidth=1.2;for(const r of[10,5.5]){x.beginPath();x.ellipse(X,y-a,r,r*.3,0,0,7);x.stroke()}}
  else if(k==='b'){x.fillStyle='#f2e3c6';x.fillRect(X-5,y-a,10,a);x.fillStyle=['#d9692f','#e0a23a'][i%2];x.beginPath();x.ellipse(X,y-a+4,17,10,0,Math.PI,0);x.fill()}
  else{x.fillStyle='#7f8b8f';x.beginPath();x.moveTo(X-20,y+1);x.quadraticCurveTo(X-19,y-a-1,X-6,y-a);x.lineTo(X+9,y-a);x.quadraticCurveTo(X+20,y-a+3,X+20,y+1);x.fill();x.fillStyle='#a3aeb0';x.beginPath();x.moveTo(X-14,y-a*.7);x.quadraticCurveTo(X-12,y-a,X-5,y-a);x.lineTo(X+8,y-a);x.quadraticCurveTo(X,y-a*.55,X-14,y-a*.7);x.fill();E(x,X+3,y-a+1,11,3,'#6fa04a')}};
const rierol=t=>{const[a,b]=RI2;x.fillStyle='#a9d6d6';x.beginPath();x.moveTo(a+44,GY-43);x.lineTo(b-8,GY-43);x.bezierCurveTo(b-14,GY-10,b+26,GY+40,b-4,GY+340);x.lineTo(a-26,GY+340);x.bezierCurveTo(a+10,GY+40,a-24,GY-10,a+44,GY-43);x.fill();x.fillStyle='#5aa0c8';x.beginPath();x.moveTo(a+47,GY-43);x.lineTo(b-11,GY-43);x.bezierCurveTo(b-17,GY-10,b+22,GY+40,b-8,GY+340);x.lineTo(a-22,GY+340);x.bezierCurveTo(a+14,GY+40,a-20,GY-10,a+47,GY-43);x.fill();const r=rnd(5);for(let i=0;i<26;i++){const X=a+18+r()*(b-a-26),Y=GY-36+((r()*250+t*24)%250);x.globalAlpha=.4;el(X+Math.sin(Y*.05)*4,Y,1.2,5,'#dff2fa')}x.globalAlpha=1};
const TROC=SEQ[11].find(q=>q[1]===372)[0];                // en Roc surt de l'aigua just quan ella hi passa
function segueix(v,t){const OB3=PUJ+1.3,EN=OB3+1.55,ZO=EN+1.45,FI=ZO+2.5,cs=suau(v,t),zB=v===13?1.36:1.24,yB=v===13?408:398,lag=L(.55,1.05,S(ES-.8,ES+1.6,t));
  const zz=t<9.2?L(1,zB,S(3,5.5,t)):0,kk=S(1.9,4.2,t);let c;const ax=OX+4+34*S(ES-2,ES-.6,t);
  if(t<ES-1.2)c={x:L(180,cl(cs[0]+14,180,ax),kk),y:L(312,yB,kk),z:L(1,zB,S(3,5.5,t))};const c0={x:180};
  // cap a l'arbre: s'obre el pla i després puja amb ella
  const zo=S(ES-3.1,ES-.5,t);if(t>=ES-3.1){const X=cl(cs[0]+14,180,ax);c={x:L(X,ax,zo),y:L(yB,322,zo),z:L(zB,.8,zo)}}
  if(t>=ES-.2){const h=S(ES+.4,ES+3,t),yq=cs[1]-50;c={x:L(ax,L(OX,cs[0],v===13?.35:.15),h*(1-S(PUJ-1,PUJ+.6,t)))+0,y:L(322,Math.min(322,yq),h),z:L(.8,v===13?1.3:1.2,h)};const f=S(PUJ-1,PUJ+1,t);c={x:L(c.x,OX,f),y:L(c.y,GY+PY-50,f),z:L(c.z,1.28,f)}}
  if(t>ZO)c=entra(t,ZO,FI+.1,c);
  mon(t,c,{lluna:[OX-330,-330],senseF:1,po:obre((t-OB3)/1.25),viu(){
    if(v===12){if(c.x>650&&c.x<1300)rierol(t);TRONC.forEach((r,i)=>{if(Math.abs(r[0]-c.x)<260)roca(r[0],GR(r[0]),r[1],r[2],i)})}
    // ones al riu quan surt el Roc
    for(let i=0;i<4;i++){const q=(t-TROC+.15)*.8-i*.28;if(q<0||q>1.3)continue;x.globalAlpha=(1-q/1.3)*.9;x.strokeStyle='#e6f6fc';x.lineWidth=2;x.beginPath();x.ellipse(346,548,8+q*40,3+q*11,0,0,7);x.stroke()}x.globalAlpha=1;
    for(let i=0;i<9;i++){const q=(t-TROC)*1.5;if(q<0||q>1)continue;const a=-2.6+i*.26;x.globalAlpha=1-q;el(346+Math.cos(a)*44*q,540+Math.sin(a)*46*q+46*q*q,2.4,2.8,'#dff2fa')}x.globalAlpha=1;
    // Roc
    if(t>TROC-.9){const T1=TROC+1.15,w=Math.sin(t*14)*.05;
      if(t<TROC){const q=S(TROC-.9,TROC,t);x.save();x.beginPath();x.rect(300,440,100,104);x.clip();ro(346,566-22*q,70,1,-.2);x.restore()}
      else if(t<T1){const u=cl((t-TROC)/1.15),X=L(346,430,u),Y=L(544,GR(440)+6,u)-Math.sin(u*Math.PI)*40;ro(X,Y,72,1,-.35+.5*u)}
      else{const pT=lin(v,t-lag),k0=S(T1,T1+1.3,t);let X=L(430,Math.min(pT[0],t<ES+lag?1e9:pT[0]),t<ES?k0:1),es=t-lag>ES-.02,Y=es?pT[1]:X>430?GR(X)+7:GR(440)+7;const fi=t-lag>PUJ-.42;if(fi){X=OX+72;Y=GY+PY}
        const e=S(EN+.55,EN+1.15,t);if(e<1){if(!es)omb(X,Y,25);const b=Math.abs(Math.sin((t/B)*Math.PI))*(es?4:5);ro(X-54*e,Y-(fi?b*.8*(t<EN?1:0):b),68*(1-.3*e),es?pT[2]:1,(es&&!fi?(pT[2]<0?.32:-.3):0)+w*(fi?.4:1),1-S(.6,1,e))}}}
    // Biel: sempre al voltant d'ella
    {const TL=PUJ-.1,e=S(1.4,3.2,t),q=onQ(v,Math.min(t,PUJ)),es=S(ES-1,ES+1,t),am=v===13?86:64,vX=Math.sin(t*(v===13?1.7:1.25)),X=cs[0]+L(24,0,es)+vX*am,Y=cs[1]-L(118,128,es)+Math.cos(t*(v===13?2.3:1.7))*20,k=S(TL,TL+.9,t),en=S(EN+1.0,EN+1.55,t);let X1=L(-50,X,e),Y1=L(330,Y,e);X1=L(X1,OX-88+92*en,k);Y1=L(Y1,GY+PY-26-8*en,k);
      if(en<1){if(k>=1&&en<=0){const b=Math.abs(Math.sin((t/B)*Math.PI))*3;bi(OX-88,GY+PY-23-b,35,1,0)}else{const vx=Math.cos(t*(v===13?1.7:1.25))*(v===13?1.7:1.25)*am+(t<ES?90:0);x.globalAlpha=1-S(.6,1,en);ocell(X1,Y1,.82,t*.62,{flip:e>=1&&k<.3&&vx<-20,rot:-.05});x.globalAlpha=1}}}
    // Queralt, per davant de tots
    {const p=onQ(v,t),k=S(EN,EN+.6,t);if(k<1){if(t>=PUJ){const T0=PUJ+.0;p.Y-=t<EN?Math.abs(Math.sin(((t-T0)/B)*Math.PI))*(t<OB3-.1?8:5):0;p.X-=16*k}if(v===13&&t>ES-3.9&&t<ES-2.2&&p.d===0)p.d=-1;if(t<ES)omb(p.X,p.Yt,20*(1-Math.min(.5,(p.Yt-p.Y)/60)));quS(p,(t<ES?60:58)*(1-.32*k),1-S(.6,1,k))}}
    // espurnes a cada salt damunt de pedra o graó
    {const s=SEQ[v],i=seg(s,t);for(const j of[i,i-1]){const a=s[j];if(!a||t<a[0]||a[0]<3)continue;const u=(t-a[0])/.45;if(u>1)continue;const pe=PE.some(q=>q[0]===a[1])||(v===12&&a[1]>RI2[0]&&a[1]<RI2[1]&&a[0]<ES),gr=a[0]>=ES;for(let m=0;m<5;m++){const g=-2.7+m*.55;x.globalAlpha=(1-u)*.9;el(a[1]+Math.cos(g)*22*u,a[2]+Math.sin(g)*13*u+(pe?14*u*u:4*u),pe?2:1.7,pe?2.3:1.7,pe?'#dff2fa':gr?'#ffdf8a':'#d9e6a0')}}x.globalAlpha=1}
  }});fullesC(12,t,.9*S(4,7,t)*(1-S(ZO-1,ZO,t)));sala(t,FI)}
for(const v of[11,12,13]){V[v]=t=>segueix(v,t);DUR[v]=29.4}
window.DADES=()=>({ES,PUJ,TROC,SEQ});
