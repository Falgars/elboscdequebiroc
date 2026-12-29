// ===== CAMÍ AL ROURE DE LA QUERALT (29-12-2026) · cinc versions =====
const OX=1290,GY=560,PY=-470,DW=80,DH=122;               // roure: base al (OX,GY); replà de la porta a PY (relatiu)
const SKY=[[-1200,'#0f1838'],[-500,'#17224a'],[0,'#1c2a55'],[60,'#27325f'],[120,'#2a3366'],[180,'#32386f'],[240,'#393e78'],[270,'#47427a'],[300,'#5c497b'],[330,'#71507c'],[365,'#8a587c'],[384,'#9a5d7c'],[1000,'#9a5d7c']];
const cnv=(w,h,s)=>{const c=document.createElement('canvas');c.width=w*s;c.height=h*s;const g=c.getContext('2d');g.scale(s,s);return[c,g]};
let M,OA,OB,FT;const MX=355,MY=150,MW=1500,MH=740,OXW=760,OTOP=-1180,OH=1260;
const E=(g,cx,cy,rx,ry,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(cx,cy,rx,ry,r,0,7);g.fill()};
const P=(g,pts,f,s,w)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||1.5;g.lineJoin='round';g.stroke()}};
const flor=(g,X,Y,s,q)=>{g.strokeStyle='#3b7440';g.lineWidth=s*.35;g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y-s*2.2);g.stroke();for(let i=0;i<6;i++){g.save();g.translate(X,Y-s*2.6);g.rotate(i*Math.PI/3+q);E(g,0,-s*.75,s*.48,s*.78,'#b48be3');g.restore()}E(g,X,Y-s*2.6,s*.4,s*.4,'#f6f2ff')};
const bolet=(g,X,Y,s,c)=>{g.fillStyle='#f2e3c6';g.fillRect(X-s*.22,Y-s*.9,s*.44,s*.9);g.fillStyle=c;g.beginPath();g.ellipse(X,Y-s*.85,s*.8,s*.62,0,Math.PI,0);g.fill()};
const falguera=(g,X,Y,s,c)=>{g.strokeStyle=c;g.lineCap='round';for(let k=-3;k<=3;k++){g.lineWidth=s*.09;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+k*s*.18,Y-s*.8,X+k*s*.38,Y-s*(1-Math.abs(k)*.14));g.stroke()}};
const arbreB=(g,X,Y,h,w,r,cs)=>{P(g,[[X-w*.9,Y+4],[X-w*.45,Y-h*.2],[X-w*.36,Y-h],[X+w*.36,Y-h],[X+w*.45,Y-h*.2],[X+w*.9,Y+4]],'#5e3f28');P(g,[[X+w*.1,Y],[X+w*.12,Y-h],[X+w*.36,Y-h],[X+w*.45,Y-h*.2],[X+w*.9,Y+4]],'#4a3020');
  const R=w*2.6;for(const[a,b,k,c]of[[-.9,.15,.9,0],[.9,.1,.9,0],[0,-.1,1.15,1],[-.55,-.75,.85,1],[.5,-.8,.85,2],[0,-1.2,.75,2]])E(g,X+a*R+(r()-.5)*6,Y-h+b*R,R*k,R*k*.88,cs[c])};
const GR=X=>GY+6*Math.sin(X*.012)+3*Math.sin(X*.031);
// graons: tres trams davant del tronc [x,y] relatius a la base
const TR=[[[236,-6],[-128,-196]],[[-140,-214],[158,-392]],[[162,-404],[98,PY+6]]],NG=[13,12,5];
const GRA=(()=>{const o=[];TR.forEach(([a,b],k)=>{for(let i=0;i<NG[k];i++){const u=i/(NG[k]-1);o.push([L(a[0],b[0],u),L(a[1],b[1],u),k,a[0]>b[0]?-1:1])}});return o})();
const FAN=[[210,-70],[110,-126],[0,-180],[-172,-262],[-20,-262],[40,-364],[190,-456],[-62,PY-88],[62,PY-88]];   // fanalets
const GARL=[[-235,-690],[-150,-640],[-60,-622],[30,-622],[130,-640],[235,-690]];
function fanal(g,X,Y,s=1){g.strokeStyle='#3a2616';g.lineWidth=1.6*s;g.beginPath();g.moveTo(X,Y-14*s);g.lineTo(X,Y-8*s);g.stroke();P(g,[[X-6*s,Y-8*s],[X+6*s,Y-8*s],[X+3.5*s,Y-12*s],[X-3.5*s,Y-12*s]],'#7a3f1c');g.fillStyle='#8a6a3a';g.fillRect(X-5*s,Y-8*s,10*s,12*s);g.fillStyle='#4a3018';g.fillRect(X-6*s,Y+3.6*s,12*s,2.6*s)}
function prepara(){let g;const r=rnd(8);[M,g]=cnv(MW,MH,2);g.translate(-MX,-MY);
  // carena i prat del fons, que continuen els de la clariana
  g.fillStyle='#3f6f5a';g.beginPath();g.moveTo(MX,MY+MH);for(let X=MX;X<=MX+MW;X+=8)g.lineTo(X,377-14*S(360,620,X)-16*Math.sin((X-360)*.0085)*S(360,560,X));g.lineTo(MX+MW,MY+MH);g.fill();
  const TC=[['#2f7446','#3c8a50','#57a35a'],['#2f6b4a','#418a55','#7aa94c'],['#a9651f','#d08a2c','#ecb23f'],['#9a4a22','#c9692c','#e88f3e'],['#34704a','#4b9258','#a8b045']];
  for(let i=0;i<26;i++){const X=455+i*54+r()*26;if(Math.abs(X-OX)<60)continue;arbreB(g,X,424+r()*14,44+r()*30,9+r()*4,r,TC[(r()*5)|0].map(c=>c+'cc'))}
  g.fillStyle='#4f8f5f';g.beginPath();g.moveTo(MX,MY+MH);for(let X=430;X<=MX+MW;X+=8)g.lineTo(X,430-10*Math.sin((X-430)*.01));g.lineTo(MX+MW,MY+MH);g.fill();
  for(let i=0;i<17;i++){const X=470+i*80+r()*34;if(Math.abs(X-OX)<175)continue;arbreB(g,X,482+r()*16,84+r()*52,15+r()*6,r,TC[(r()*5)|0])}
  // prat de davant
  g.fillStyle='#5d9e62';g.beginPath();g.moveTo(MX+MW,MY+MH);for(let X=MX+MW;X>=420;X-=8)g.lineTo(X,GR(X)-44);g.quadraticCurveTo(404,560,424,640);g.quadraticCurveTo(436,760,410,MY+MH);g.fill();
  // riu: continua l'aigua de la clariana fins a la riba
  g.fillStyle='#5aa0c8';g.beginPath();g.moveTo(MX,390);g.lineTo(424,390);g.bezierCurveTo(402,440,440,500,414,548);g.bezierCurveTo(400,600,440,660,420,MY+MH);g.lineTo(MX,MY+MH);g.fill();g.strokeStyle='#a9d6d6';g.lineWidth=3.4;g.beginPath();g.moveTo(424,390);g.bezierCurveTo(402,440,440,500,414,548);g.bezierCurveTo(400,600,440,660,420,MY+MH);g.stroke();
  for(const[X,Y]of[[372,512],[396,530]]){E(g,X,Y,16.5,10.5,'#0f2f52');E(g,X,Y,15,9,'#4f93d6');E(g,X-4,Y-3,6,3,'#d8ecff')}
  // camí
  g.fillStyle='#d9b877';g.beginPath();for(let X=414;X<=OX+250;X+=8)g.lineTo(X,GR(X)-12+3*Math.sin(X*.05));for(let X=OX+250;X>=414;X-=8)g.lineTo(X,GR(X)+17+3*Math.sin(X*.04+1));g.fill();for(let i=0;i<120;i++){const X=430+r()*1090;E(g,X,GR(X)-6+r()*20,2+r()*4,1+r()*1.6,r()<.5?'#c7a263':'#e8cd94')}
  for(let i=0;i<150;i++){const X=436+r()*1380,q=r(),Y=GR(X)+(q<.45?-20-r()*18:28+r()*70);if(r()<.55)flor(g,X,Y,3.2+(Y-GY)*.018+r()*1.4,r());else if(r()<.45)bolet(g,X,Y,7+r()*5,['#c9692c','#e0a23a','#a8552b'][r()*3|0]);else falguera(g,X,Y,17+r()*13,r()<.5?'#3a7c48':'#7fae4e')}
  // tanca rústica amb fanalets vora el camí
  for(let X=520;X<OX-300;X+=74){const Y=GR(X)-20;g.fillStyle='#7a5230';g.fillRect(X-3,Y-28,6,30);if(X+74<OX-300){g.strokeStyle='#8f6238';g.lineWidth=3.4;g.beginPath();g.moveTo(X,Y-20);g.lineTo(X+74,GR(X+74)-40+1);g.stroke();g.beginPath();g.moveTo(X,Y-9);g.lineTo(X+74,GR(X+74)-29);g.stroke()}}
  roure();
  [FT,g]=cnv(760,1000,1.3);g.translate(380,960);arbreB(g,0,40,620,58,r,['#1d4a33','#255a3c','#2f6b43']);falguera(g,-70,40,60,'#1d4a33');falguera(g,66,40,70,'#255a3c');}
function roure(){let g;const r=rnd(21);[OA,g]=cnv(OXW,OH,3.6);g.translate(OXW/2,-OTOP);
  const blob=(n,c,rx,ry,cy,R)=>{for(let i=0;i<n;i++){const a=r()*7,k=Math.sqrt(r());E(g,Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k,R*(.7+r()*.6),R*(.6+r()*.5),c[(r()*c.length)|0])}};
  blob(46,['#22593a','#2a6841'],290,190,-850,80);
  // tronc i arrels
  const T=(d)=>{g.beginPath();g.moveTo(-250+d,14);g.bezierCurveTo(-170+d,-4,-148+d,-40,-140+d*.6,-120);g.bezierCurveTo(-120,-300,-122,-460,-128+d*.4,-640);g.lineTo(-210+d*.3,-800);g.lineTo(-150,-812);g.lineTo(-60,-700);g.lineTo(-20,-860);g.lineTo(34,-860);g.lineTo(60,-700);g.lineTo(160,-822);g.lineTo(214,-800);g.lineTo(130,-640);g.bezierCurveTo(122,-460,122,-300,142,-120);g.bezierCurveTo(150,-40,176,-4,256,14);g.quadraticCurveTo(170,20,120,8);g.quadraticCurveTo(60,24,0,12);g.quadraticCurveTo(-80,26,-120,8);g.quadraticCurveTo(-180,22,-250+d,14);g.fill()};
  g.fillStyle='#7a4c28';T(0);g.save();T(0);g.beginPath();g.rect(-400,-900,800,930);g.clip();g.restore();
  g.save();g.beginPath();g.moveTo(-250,14);g.bezierCurveTo(-170,-4,-148,-40,-140,-120);g.bezierCurveTo(-120,-300,-122,-460,-128,-640);g.lineTo(130,-640);g.bezierCurveTo(122,-460,122,-300,142,-120);g.bezierCurveTo(150,-40,176,-4,256,14);g.closePath();g.clip();
  const sg=g.createLinearGradient(-140,0,140,0);sg.addColorStop(0,'rgba(255,190,110,.20)');sg.addColorStop(.35,'rgba(255,190,110,.05)');sg.addColorStop(1,'rgba(40,18,6,.42)');g.fillStyle=sg;g.fillRect(-260,-660,520,690);
  g.lineCap='round';for(let i=0;i<46;i++){const X=-150+i*6.8+r()*4,y0=-640+r()*560,l=60+r()*150;g.strokeStyle=r()<.6?'rgba(70,38,16,.55)':'rgba(176,118,66,.45)';g.lineWidth=1.4+r()*2.4;g.beginPath();g.moveTo(X,y0);g.bezierCurveTo(X+r()*10-5,y0+l*.3,X+r()*12-6,y0+l*.6,X+r()*8-4,y0+l);g.stroke()}
  for(let i=0;i<30;i++)E(g,-150+r()*300,-20-r()*110,10+r()*16,5+r()*6,'rgba(92,140,70,.45)');g.restore();
  // forat petit de baix i bústia (el repte del dia)
  E(g,-60,-72,30,37,'#5a3418');E(g,-60,-71,24,31,'#2a170a');const fg=g.createRadialGradient(-60,-58,2,-60,-66,28);fg.addColorStop(0,'rgba(255,190,90,.75)');fg.addColorStop(1,'rgba(255,170,70,0)');g.fillStyle=fg;g.beginPath();g.ellipse(-60,-71,24,31,0,0,7);g.fill();
  g.fillStyle='#6b4526';g.fillRect(-196,-44,7,52);g.fillStyle='#7a1522';g.beginPath();g.roundRect(-222,-80,60,38,17);g.fill();g.fillStyle='#e63946';g.beginPath();g.roundRect(-219,-77,54,32,14);g.fill();g.strokeStyle='#a71d2a';g.lineWidth=2;g.beginPath();g.moveTo(-212,-60);g.lineTo(-172,-60);g.stroke();g.fillStyle='#7a1522';g.fillRect(-174,-96,4,22);P(g,[[-170,-96],[-154,-96],[-154,-86],[-170,-86]],'#ffd166','#7a1522',2);
  // finestretes rodones amb cortina
  for(const[X,Y,R]of[[-74,-300,19],[84,-268,17],[-66,PY-160,18],[70,PY-168,17]]){E(g,X,Y,R+5,R+5,'#4a2c12');E(g,X,Y,R+3,R+3,'#b5793c');E(g,X,Y,R,R,'#ffcf6e');g.save();g.beginPath();g.arc(X,Y,R,0,7);g.clip();E(g,X-R,Y-R*.6,R*.95,R*1.1,'#d9534a');E(g,X+R,Y-R*.6,R*.95,R*1.1,'#d9534a');g.restore();g.strokeStyle='#7a4c24';g.lineWidth=2.2;g.beginPath();g.moveTo(X-R,Y);g.lineTo(X+R,Y);g.moveTo(X,Y-R);g.lineTo(X,Y+R);g.stroke();g.fillStyle='#8a5a30';g.fillRect(X-R-4,Y+R+2,2*R+8,6);for(let k=-2;k<=2;k++){E(g,X+k*7,Y+R,4,4,'#3f8a4c');E(g,X+k*7,Y+R-3,2.6,2.6,['#ffd166','#e8705a','#b48be3'][(k+2)%3])}}
  // escales: tirants, graons
  TR.forEach(([a,b],k)=>{g.strokeStyle='#4a2c14';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]+10);g.lineTo(b[0],b[1]+10);g.stroke()});
  GRA.forEach(([X,Y],i)=>{const w=k=>k;P(g,[[X-19,Y],[X+19,Y-1],[X+20,Y+7],[X-18,Y+8]],['#c98a4b','#b97a3e','#d29a58'][i%3],'#5a3418',1.6);g.strokeStyle='rgba(255,220,160,.4)';g.lineWidth=1.2;g.beginPath();g.moveTo(X-15,Y+2);g.lineTo(X+15,Y+1.4);g.stroke()});
  for(const[X,Y,w]of[[-146,-204,36],[172,-396,38]]){g.strokeStyle='#4a2c14';g.lineWidth=7;g.beginPath();g.moveTo(X,Y+10);g.lineTo(X*.72,Y+44);g.stroke();P(g,[[X-w,Y],[X+w,Y],[X+w,Y+9],[X-w,Y+9]],'#c08447','#5a3418',1.8)}
  // replà
  for(const s of[-1,1]){g.strokeStyle='#4a2c14';g.lineWidth=8;g.beginPath();g.moveTo(s*104,PY+12);g.lineTo(s*62,PY+66);g.stroke()}
  for(let i=0;i<13;i++)P(g,[[-130+i*20,PY],[-111+i*20,PY],[-111+i*20,PY+13],[-130+i*20,PY+13]],['#c98a4b','#b97a3e','#d29a58'][i%3],'#5a3418',1.4);
  // teuladet de fusta i molsa damunt la porta
  P(g,[[-78,PY-128],[0,PY-182],[78,PY-128],[66,PY-122],[0,PY-164],[-66,PY-122]],'#8a4b22','#4a2611',2);for(let i=0;i<9;i++){const u=i/8,X=L(-74,74,u);E(g,X,PY-128-52*(1-Math.abs(u*2-1))-2,11,6.5,i%2?'#6fa04a':'#4f8a45')}
  // testos
  for(const[X,c]of[[-104,'#e8705a'],[-84,'#ffd166'],[112,'#b48be3']]){for(let k=0;k<5;k++){E(g,X+(k-2)*5,PY-19-(k%2)*6,5,5,'#3f8a4c')}for(let k=0;k<4;k++)E(g,X+(k-1.5)*6,PY-23-(k%2)*7,3.4,3.4,c);P(g,[[X-9,PY-15],[X+9,PY-15],[X+6,PY],[X-6,PY]],'#c96a3a','#7a3a1a',1.2)}
  // capçada de davant: verds, daurats i taronges
  const c1=['#2f7a45','#3c8f50','#2a6d40'],c2=['#58a856','#7cb552','#4b9b52'],c3=['#e0a02f','#ecb944','#d9822b','#e06a35','#c9d052'];
  blob(60,c1,300,170,-890,66);for(const s of[-1,1])for(let i=0;i<22;i++)E(g,s*(130+r()*190),-720-r()*90,38+r()*22,32+r()*16,c1[r()*3|0]);
  blob(64,c2,290,165,-910,44);blob(46,c3,300,175,-900,26);blob(50,c2,300,170,-930,22);
  for(let i=0;i<34;i++){const a=r()*7,k=Math.sqrt(r()),X=Math.cos(a)*300*k,Y=-880+Math.sin(a)*160*k;E(g,X,Y+7,5.6,8,'#e09a3e');g.fillStyle='#7a5230';g.beginPath();g.ellipse(X,Y+3,7,5.4,0,Math.PI,0);g.fill();g.fillRect(X-.9,Y-6,1.8,5)}
  // garlandes de colors
  g.strokeStyle='#5a3a20';g.lineWidth=1.8;g.beginPath();GARL.forEach((p,i)=>i?g.quadraticCurveTo((p[0]+GARL[i-1][0])/2,(p[1]+GARL[i-1][1])/2+24,p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  FAN.forEach(p=>fanal(g,p[0],p[1],1.25));
  // baranes, per davant de qui puja
  [OB,g]=cnv(OXW,OH,3.6);g.translate(OXW/2,-OTOP);const bar=(a,b,n)=>{g.lineCap='round';for(let i=0;i<=n;i++){const X=L(a[0],b[0],i/n),Y=L(a[1],b[1],i/n);g.strokeStyle='#6b4222';g.lineWidth=4.6;g.beginPath();g.moveTo(X,Y+8);g.lineTo(X+(i%2?1:-1),Y-25);g.stroke()}g.strokeStyle='#d9b27a';g.lineWidth=3;g.beginPath();for(let i=0;i<n;i++){const X=L(a[0],b[0],i/n),Y=L(a[1],b[1],i/n)-23,X2=L(a[0],b[0],(i+1)/n),Y2=L(a[1],b[1],(i+1)/n)-23;g.moveTo(X,Y);g.quadraticCurveTo((X+X2)/2,(Y+Y2)/2+7,X2,Y2)}g.stroke()};
  bar([236,2],[-128,-188],6);bar([-140,-206],[158,-384],5);bar([-128,PY+6],[-46,PY+6],2);bar([132,PY+6],[128,PY+6],1)}
// porta rústica (a = 0 tancada, 1 oberta). A dins ja es veu la sala
function porta(a,clip=1){const X=OX,Y=GY+PY,w=DW/2,h=DH;const arc=(m)=>{x.beginPath();x.moveTo(X-w-m,Y);x.lineTo(X-w-m,Y-h+w);x.arc(X,Y-h+w,w+m,Math.PI,0);x.lineTo(X+w+m,Y);x.closePath()};
  arc(9);x.fillStyle='#4a2811';x.fill();arc(7);x.fillStyle='#3f7d4d';x.fill();x.save();arc(0);x.clip();x.fillStyle='#2a1608';x.fillRect(X-60,Y-150,120,160);
  const iw=DW*1.0,ih=iw*H/W;if(a>.01)x.drawImage(IM.rb,X-iw/2,Y-ih+6,iw,ih);
  const g=x.createRadialGradient(X,Y-50,4,X,Y-50,95);g.addColorStop(0,`rgba(255,205,110,${.30*a*clip})`);g.addColorStop(1,'rgba(255,170,70,0)');x.fillStyle=g;x.fillRect(X-60,Y-150,120,160);x.restore();
  if(a<.995){const c=Math.cos(a*1.42),k=a*13;x.save();x.beginPath();x.moveTo(X-w,Y+k*.5);x.lineTo(X-w,Y-h+w);x.bezierCurveTo(X-w,Y-h+w-w*.56,X-w+w*.44*c,Y-h,X-w+w*c,Y-h);x.bezierCurveTo(X-w+w*1.56*c,Y-h-k*.3,X-w+DW*c,Y-h+w*.44-k*.6,X-w+DW*c,Y-h+w-k*.6);x.lineTo(X-w+DW*c,Y+k);x.closePath();x.fillStyle='#b0602c';x.fill();x.clip();
    x.translate(X-w,0);x.scale(c,1);const co=['#b5652f','#a65627','#c27438','#ab5c2a','#bb6c33'];for(let i=0;i<5;i++){x.fillStyle=co[i];x.fillRect(i*16,Y-h-16,16,h+40);x.fillStyle='rgba(60,26,8,.6)';x.fillRect(i*16-.8,Y-h-16,1.6,h+40);x.fillStyle='rgba(80,36,12,.35)';x.fillRect(i*16+5,Y-h+20+i*7,1.2,46);x.fillRect(i*16+10,Y-50+i*3,1.2,34)}
    x.fillStyle='#4a4038';for(const q of[-92,-24]){x.fillRect(0,Y+q,56,6.5);x.beginPath();x.arc(58,Y+q+3.2,5.4,0,7);x.fill();for(const m of[10,28,46]){x.fillStyle='#8d8178';x.beginPath();x.arc(m,Y+q+3.2,1.6,0,7);x.fill();x.fillStyle='#4a4038'}}
    x.fillStyle='#4a2811';x.beginPath();x.arc(40,Y-66,14,0,7);x.fill();x.fillStyle='#ffd27a';x.beginPath();x.arc(40,Y-66,11,0,7);x.fill();x.fillStyle='#d9822b';x.beginPath();x.ellipse(40,Y-63,5,7,0,0,7);x.fill();x.fillStyle='#6b4222';x.beginPath();x.ellipse(40,Y-67,6.4,4.6,0,Math.PI,0);x.fill();x.fillRect(39.2,Y-75,1.6,5);
    x.strokeStyle='#3a3029';x.lineWidth=2.6;x.beginPath();x.arc(67,Y-46,4.6,0,7);x.stroke();x.fillStyle=`rgba(40,16,4,${a*.35})`;x.fillRect(0,Y-h-20,80,h+50);x.restore()}}
const halo=(X,Y,R,a,c='255,196,92')=>{if(a<=.003)return;const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.3,`rgba(${c},${a*.42})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)};
// punt del camí: u de 0 (a baix) a nombre de graons; després, el replà
const pas=(u,lift=9)=>{const n=GRA.length,all=GRA.map(q=>[OX+q[0],GY+q[1],q[3]]);all.push([OX+72,GY+PY,-1],[OX+44,GY+PY,-1],[OX+14,GY+PY,-1]);u=cl(u,0,all.length-1);const i=Math.min(Math.floor(u),all.length-2),f=u-i,k=cl((f-.25)/.75);return{X:L(all[i][0],all[i+1][0],k*k*(3-2*k)),Y:L(all[i][1],all[i+1][1],k*k*(3-2*k))-Math.sin(k*Math.PI)*lift,d:all[i+1][0]<all[i][0]?-1:1,f:k}};const NP=GRA.length+2;
// personatges: QUERALT mira a la dreta; ROC i BIEL miren a l'esquerra
const qu=(X,Y,w,d=1,rot=0,al=1)=>img(IM.QUERALT,X,Y+w*.08,w,{flip:d<0,rot:rot*d,alpha:al}),ro=(X,Y,w,d=1,rot=0,al=1)=>img(IM.RB||IM.ROC,X,Y+w*.33,w,{flip:d>0,rot:rot,alpha:al}),bi=(X,Y,w,d=1,rot=0,al=1)=>img(IM.BIEL,X,Y+w*.03,w,{flip:d>0,rot,alpha:al});
const omb=(X,Y,w)=>{x.globalAlpha=.22;el(X,Y+1,w,w*.17,'#14301c');x.globalAlpha=1};
const salt=(t,p,h)=>{const u=cl(((t/p)%1-.2)/.8);return[Math.sin(u*Math.PI)*h,u>0&&u<1?(u-.5)*.36:0]};
// fulles que cauen, de colors
const fullesC=(n,t,a,vx=10)=>{const r=rnd(31);for(let i=0;i<n;i++){const p=r(),q=r(),c=r(),Y=((p*700+t*(22+q*26))%700)-30,X=((q*430+t*vx+Math.sin(t*1.1+c*9)*24)%430+430)%430-30;x.save();x.translate(X,Y);x.rotate(t*(.6+q)+c*7);x.scale(1,.35+.6*Math.abs(Math.sin(t*1.7+p*8)));x.globalAlpha=a;x.fillStyle=['#e8a33a','#d9692f','#f2c14e','#8fb552','#c9502c'][c*5|0];x.beginPath();x.moveTo(0,-7);x.quadraticCurveTo(7,-1,0,7);x.quadraticCurveTo(-7,-1,0,-7);x.fill();x.restore()}x.globalAlpha=1};
// el món sencer: càmera (cx,cy,z), llum dels fanalets, porta i què hi ha viu
function mon(t,c,o){const z=c.z,sx=X=>(X-c.x)*z+180,sy=Y=>(Y-c.y)*z+312;
  const g=x.createLinearGradient(0,sy(-1200),0,sy(1000));SKY.forEach(([y,k])=>g.addColorStop((y+1200)/2200,k));x.fillStyle=g;x.fillRect(0,0,W,H);
  {const r=rnd(6);for(let i=0;i<520;i++){const X=sx(360+r()*1500*1-(r()<.3?420:0)),Y=sy(-1200+r()*1500),q=r(),b=r();if(X<0||X>W||Y<0||Y>H||(X<sx(360)&&Y>sy(0)))continue;x.globalAlpha=.35+.6*Math.abs(Math.sin(t*1.2+q*9));el(X,Y,.6+b*1.2,.6+b*1.2,'#fff6d8')}x.globalAlpha=1}
  if(c.y<120)for(const[X0,Y0,k]of[[520,-300,1.2],[700,-470,1],[900,-420,1.4],[980,-640,.9],[620,-720,1.1]]){const X=(X0-c.x)*z*.9+180,Y=(Y0-c.y)*z+312;x.globalAlpha=.16;for(const[a,b,q]of[[-46,6,26],[-16,-6,34],[20,0,30],[50,8,22]])el(X+a*k,Y+b*k,q*k*1.3,q*k*.55,'#b9b6e6');x.globalAlpha=1}
  if(o.lluna){const X=sx(o.lluna[0]),Y=sy(o.lluna[1]);halo(X,Y,110*z,.35,'255,243,201');el(X,Y,30*z,30*z,'#fff3c9')}
  x.save();x.translate(180,312);x.scale(z,z);x.translate(-c.x,-c.y);
  const vx0=c.x-180/z,vx1=c.x+180/z;
  if(vx0<360){x.fillStyle='#5d9e62';x.fillRect(-900,560,1168,900);x.fillStyle='#5aa0c8';x.fillRect(266,620,100,400);x.drawImage(IM.cl,0,0,W,H);const f=.16+.05*Math.sin(t*9)+.04*Math.sin(t*23);halo(60,575,120,f*1.5,'255,165,60');const r=rnd(3);for(let i=0;i<14;i++){const p=r(),q=r(),k=((t*(.35+q*.4)+p)%1);x.globalAlpha=(1-k)*.9;el(60+(p-.5)*20+Math.sin(t*3+i)*6*k,552-k*90,1.5*(1-k)+.4,1.5*(1-k)+.4,'#ffd65a')}x.globalAlpha=1}
  if(c.y+312/z>880){x.fillStyle='#5d9e62';x.fillRect(420,880,2200,900)}
  if(vx1>MX)x.drawImage(M,MX,MY,MW,MH);
  {const r=rnd(4);if(vx0<430)for(let i=0;i<26;i++){const X=292+r()*118,Y=400+((r()*230+t*20)%230);x.globalAlpha=.35;el(X+Math.sin(Y*.05)*4,Y,1.2,5,'#dff2fa')}x.globalAlpha=1}
  if(vx1>520)for(let X=520;X<OX-300;X+=148){const Y=GR(X)-50;fanal(x,X,Y,.95);halo(X,Y-2,46,.6*(o.ll==null?1:cl(o.ll*1.4))*(.9+.1*Math.sin(t*5+X)))}
  if(vx1>OX-380){x.drawImage(OA,OX-OXW/2,GY+OTOP,OXW,OH);
    porta(o.po||0);
    const nl=o.fan==null?99:o.fan;FAN.forEach(([X,Y],i)=>{const a=cl(nl-i)*(.88+.12*Math.sin(t*5.3+i*2));if(a>0){x.globalAlpha=a;x.fillStyle='#ffe08a';x.fillRect(OX+X-5,GY+Y-9,10,13);x.globalAlpha=1;halo(OX+X,GY+Y-2,62,.72*a)}});
    const gl=o.gar==null?1:o.gar,CO=['#ffd84a','#ff8a5c','#8fd16a','#7cc0f0','#c9a0f0','#ffb347'];for(let i=1,n=0;i<GARL.length;i++)for(let k=0;k<4;k++,n++){const u=(k+.5)/4,a=GARL[i-1],b=GARL[i],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+24,X=OX+(1-u)*(1-u)*a[0]+2*u*(1-u)*mx+u*u*b[0],Y=GY+(1-u)*(1-u)*a[1]+2*u*(1-u)*my+u*u*b[1]+6,li=cl(gl*20-n);el(X,Y,4.6,5.6,li>0?CO[n%6]:'#6b5a48');if(li>0)halo(X,Y,20,.4*li*(.8+.2*Math.sin(t*3+n)),'255,220,130')}
    if(o.po>0)halo(OX,GY+PY-50,150,.34*o.po,'255,190,90')}
  (o.viu||(()=>{}))();
  if(vx1>OX-380)x.drawImage(OB,OX-OXW/2,GY+OTOP,OXW,OH);
  (o.davant||(()=>{}))();x.restore();
  for(const[X0,k,s]of[[600,1.7,.85],[850,1.7,.9]]){const X=(X0-c.x)*z*k+180;if(X>-420&&X<W+420&&c.z>.7&&!o.senseF)x.drawImage(FT,X-380*s,H-930*s+Math.max(0,(312-c.y))*1.5,760*s,1000*s)}
  if(o.fosc>0){x.fillStyle=`rgba(10,16,44,${o.fosc})`;x.fillRect(0,0,W,H);if(o.brilla){x.save();x.globalCompositeOperation='lighter';o.brilla(sx,sy,z);x.restore()}}
}
// entrar: la càmera va a la porta i la sala omple la pantalla
const ZF2=W/DW,DC=[OX,GY+PY+6-DW*H/W/2];
function entra(t,a,b,c0){const u=S(a,b,t),z=c0.z*Math.pow(ZF2/c0.z,u),k=(1/c0.z-1/z)/(1/c0.z-1/ZF2);return{x:L(c0.x,DC[0],k),y:L(c0.y,DC[1],k),z}}
function sala(t,T){if(t<T-.7)return;x.globalAlpha=S(T-.7,T,t);x.drawImage(IM.rb,0,0,W,H);x.globalAlpha=S(T+.1,T+.9,t);x.drawImage(IM.r0,0,0,W,H);const k=S(T+1.1,T+2.3,t);if(k>0){x.globalAlpha=k*S(T-.7,T,t);x.drawImage(IM.r1,0,0,W,H)}x.globalAlpha=S(T-.7,T,t);halo(232,447,150,.16+.05*Math.sin(t*9)+.03*Math.sin(t*21),'255,160,60');x.globalAlpha=1}
const obre=t=>{const u=cl(t);return u<1?1-Math.pow(1-u,2.4):1};
const cam3=(t,ks)=>{let i=0;while(i<ks.length-2&&t>ks[i+1][0])i++;const a=ks[i],b=ks[i+1],u=S(a[0],b[0],t);return{x:L(a[1],b[1],u),y:L(a[2],b[2],u),z:L(a[3],b[3],u)}};
// recorregut per terra: per damunt de les pedres del riu i pel camí
const TER=[[-30,560],[60,512],[150,506],[238,500],[293,494],[322,517],[372,506],[398,524],[440,556],[520,560],[OX+190,560]];
const terra=X=>{let i=0;while(i<TER.length-2&&X>TER[i+1][0])i++;const a=TER[i],b=TER[i+1];return X>520?GR(X)+6:L(a[1],b[1],cl((X-a[0])/(b[0]-a[0])))};
const V={
 // 1 · Seguim la Queralt
 1(t){const X=t<1?L(-40,60,S(0,1,t)):L(60,OX+226,cl((t-1.6)/8.4)*(.55+.45*cl((t-1.6)/8.4))),pj=(t-10.5)/.21,cx=cl(X+20,180,OX),dalt=pas(cl(pj,0,NP));
  let c=cam3(t,[[0,180,312,1],[1.7,180,312,1],[2.6,0,312,1],[9.2,0,318,.92],[10.6,OX+4,322,.8],[16.9,OX+8,GY+PY-40,1.12],[19.2,OX,GY+PY-52,1.35],[40,OX,GY+PY-52,1.35]]);if(t>1.7&&t<10.4){const k=S(1.7,3,t);c.x=L(180,cl(X+34*S(3,5,t),180,OX+4),k);c.y=L(312,318,k);c.z=L(1,.8,S(3,9.6,t))}if(t>=9.4&&t<10.6){c.x=OX+4;c.y=L(318,322,S(9.4,10.6,t));c.z=.8};if(t>19.9)c=entra(t,19.9,22.6,c);
  mon(t,c,{lluna:[OX-330,-330],po:obre((t-18.6)/1.5),viu(){if(t<10.5){const[h,r]=salt(t,.42,24),Y=terra(X);omb(X,Y,20);qu(X,Y-h,58,1,r)}else if(t<20.9){const k=S(20.1,20.9,t);qu(dalt.X-14*k,dalt.Y+(pj>=NP?-Math.abs(Math.sin(cl((t-17.7)/.7)*Math.PI*2))*3:0),54*(1-.35*k),pj>=NP?-1:dalt.d,dalt.f>0&&dalt.f<1?(dalt.f-.5)*.3:0,1-S(20.4,20.9,t))}
    if(t>4&&t<19)ocell(X*0+c.x+Math.sin(t*.7)*110,c.y-150+Math.cos(t*.9)*26,.8,t*.5,{flip:Math.cos(t*.7)<0})}});fullesC(12,t,.9*S(4,7,t)*(1-S(19.5,21,t)));sala(t,22.4)},
 // 2 · Tots els amics pugen
 2(t){const cap=t<2.2?150:L(150,OX+236,cl((t-2.2)/9)),de=[0,-62,-104];let c={x:L(180,cl(cap-20,180,OX+10),S(2.2,4,t)),y:L(312,322,S(2.2,4,t)),z:L(1,.86,S(3,9,t))};const pj=[(t-11.44)/.22,(t-12.76)/.22,0];
  if(t>10.6){const d=cam3(t,[[10.6,c.x,322,.86],[12,OX+10,312,.84],[18.8,OX+6,GY+PY-34,1.04],[22,OX,GY+PY-50,1.2],[60,OX,GY+PY-50,1.2]]);c=d}if(t>24.2)c=entra(t,24.2,26.8,c);
  mon(t,c,{lluna:[OX-330,-330],po:obre((t-21.4)/1.3),viu(){
    // Queralt
    {const X=cap,[h,r]=salt(t,.44,t<2.2?14:22);if(pj[0]<0){omb(X,terra(X),20);qu(X,terra(X)-h,56,1,t<2.2?0:r)}else{const p=pas(pj[0]),k=S(22.4,23.1,t);if(k<1)qu(p.X-16*k,p.Y-(pj[0]>NP&&t<22.4?Math.abs(Math.sin(t*5))*5:0),54*(1-.3*k),pj[0]>=NP?-1:p.d,0,1-S(.6,1,k))}}
    // Roc
    {const X=t<2.2?88+0:cap-64,w=Math.sin(t*13)*.05;if(pj[1]<0){omb(X,terra(X),24);ro(X,terra(X)+1-Math.abs(Math.sin(t*6.5))*3,74,1,w)}else{const p=pas(Math.min(pj[1],NP-1.4),5),k=S(23,23.7,t);if(k<1)ro(p.X-46*k,p.Y,66*(1-.3*k),pj[1]>=NP-1.4?-1:p.d,(p.d<0?1:-1)*.26*(pj[1]<NP-2?1:0)+w,1-S(.6,1,k))}}
    // Biel
    {const e=S(1.2,2.6,t),X=t<11.3?L(205,cap-20+Math.sin(t*1.3)*46,e):L(cap-20+Math.sin(t*1.3)*46,OX+Math.sin(t*1.2)*105,S(11.3,13,t)),Y0=t<11.3?L(470,392+Math.sin(t*1.9)*18,e):L(392,c.y-84+Math.sin(t*1.8)*20,S(11.3,13,t)),k=S(20,21,t),q=S(23.6,24.3,t),X2=L(X,OX-88+88*q,k),Y2=L(Y0,GY+PY-26+(-14)*q,k);if(q<1){if(t<1.2)bi(205,512,36,1);else if(k>=1&&q<=0)bi(OX-88,GY+PY-23,34,1,0);else x.globalAlpha=1-S(.6,1,q),ocell(X2,Y2,.78,t*.62,{flip:t>=12.4&&Math.cos(t*1.2)<0&&k<.5}),x.globalAlpha=1}}
  }});fullesC(16,t,.9*S(4,7,t)*(1-S(24,25,t)),16);sala(t,26.6)},
 // 3 · Com si hi anessis tu
 3(t){const ca=(t>3.2&&t<9.6)||(t>10.6&&t<18.6)?1:0,pb=Math.sin(t*Math.PI*2/ (t<10?1.0:.62));
  if(t<3.6){const u=S(.9,3.6,t),z=Math.pow(2.6,u);mon(t,{x:L(180,250,u),y:L(312,452,u),z},{senseF:1});}
  if(t>=2.7){const u=S(2.4,10,t),z=t<10.4?L(.36,.9,Math.pow(cl((t-2.4)/7.8),1.5)):0,pu=S(10.4,18.6,t);let c=t<10.4?{x:OX+4,y:L(170,330,u)+pb*1.6*ca,z}:cam3(t,[[10.4,OX+4,330,.9],[11.4,OX-50,430,1.5],[13.4,OX-60,430,1.55],[16,OX+40,GY-330,1.25],[18.6,OX,GY+PY-46,1.35],[60,OX,GY+PY-46,1.35]]);if(t>=10.4)c.y+=pb*1.8*ca;if(t>20.6)c=entra(t,20.6,23.6,c);
    const a=S(2.7,3.6,t);let b;if(a<1){b=document.createElement('canvas');b.width=720;b.height=1248;b.getContext('2d').drawImage(cv,0,0)}
    mon(t,c,{lluna:[OX+300,-420],senseF:1,po:obre((t-19)/1.9),viu(){if(t>13&&t<21){const e=S(12.8,14,t);} }});
    // arbres que passen pel costat mentre ens hi acostem
    if(t<11)for(let i=0;i<9;i++){const zf=2.2+i*2.1-(t-2.7)*2.1;if(zf<.35||zf>14)continue;const s=1.5/zf,sd=i%2?1:-1,X=180+sd*(235+(i*37%70))*s*1.5,al=S(14,9,zf)*S(.35,.8,zf);x.globalAlpha=al;x.drawImage(FT,X-380*s,H*.62+110*s-960*s,760*s,1000*s);x.globalAlpha=1}
    if(a<1){x.globalAlpha=1-a;x.drawImage(b,0,0,W,H);x.globalAlpha=1}}
  cuques(18,t*.4,S(3,6,t)*(1-S(19,21,t))*.9);sala(t,23.4)},
 // 4 · El vol del Biel
 4(t){const k=[[0,205,512],[1.3,205,512],[2.6,250,330],[5.2,420,-250],[7.6,800,-560],[10,OX-150,-640],[12.2,OX+250,-380],[14.4,OX-210,-150],[16.2,OX-20,GY+PY-150],[17.2,OX+84,GY+PY-26],[60,OX+84,GY+PY-26]];let i=0;while(i<k.length-2&&t>k[i+1][0])i++;const cr=q=>{const p=j=>k[cl(j,0,k.length-1)],u=(q-k[i][0])/(k[i+1][0]-k[i][0]),h=(a,b,c,d)=>.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u);return[h(p(i-1)[1],p(i)[1],p(i+1)[1],p(i+2)[1]),h(p(i-1)[2],p(i)[2],p(i+1)[2],p(i+2)[2])]};
  const b=t<1.3?[205,512]:t>17.2?[OX+84,GY+PY-26]:cr(t),b2=cr(Math.min(t+.05,17.19)),dx=b2[0]-b[0],dy=b2[1]-b[1];
  const sg=S(1.6,4,t);let c={x:L(180,b[0]+30*S(3,5,t)*(1-S(9,11,t)),sg),y:L(312,b[1]+20,sg),z:L(1,L(.95,.8,S(8,11,t)),sg)};const f=S(13.6,17.4,t);c={x:L(c.x,OX,f),y:L(c.y,GY+PY-50,f),z:L(c.z,1.3,f)};if(t>21.2)c=entra(t,21.2,23.8,c);
  mon(t,c,{lluna:[760,-690],senseF:1,po:obre((t-18.9)/1.3),viu(){
    if(t>19.4&&t<22.4){const q=S(19.5,20.2,t),s=S(21.6,22.3,t);qu(OX+6,GY+PY-Math.abs(Math.sin((t-20.2)*6))*6*(t>20.2&&t<21.5?1:0),52*(.75+.25*q),1,0,q*(1-s))}
    const s=S(21.5,22.2,t);if(s>=1)return;if(t<1.3)bi(205,512+3,36,1,Math.sin(t*6)*.05);else if(t<17.2)ocell(b[0],b[1],.95,t*.75,{flip:dx<-.4,rot:cl(dy/Math.max(6,Math.abs(dx)+3)*.35,-.5,.4)});else{x.globalAlpha=1-S(.5,1,s);bi(OX+84-70*s,GY+PY-23+18*s-(t>18.1&&t<18.8?Math.abs(Math.sin((t-18.1)*13))*3:0),36,-1,t>18.1&&t<18.8?-.12*Math.abs(Math.sin((t-18.1)*13)):0);x.globalAlpha=1}}});
  fullesC(34,t,S(8,10.5,t)*(1-S(20,22,t)),24);sala(t,23.6)},
 // 5 · Els fanalets s'encenen
 5(t){const fo=.46*S(3,8,t)*(1-S(17.5,21,t)),pj=(t-11)/.25,X=L(150,OX+236,cl((t-2)/8.6));let c={x:L(180,cl(X-10,180,OX),S(1.8,4,t)),y:L(312,322,S(2,4,t)),z:L(1,.86,S(3,9,t))};if(t>10)c=cam3(t,[[10,c.x,322,.86],[11.4,OX,316,.8],[18.6,OX,GY+PY-46,1.1],[20.6,OX,GY+PY-50,1.28],[60,OX,GY+PY-50,1.28]]);if(t>22.4)c=entra(t,22.4,25,c);const nf=cl(t-11.5,0,99);
  const R=rnd(17),C=[];for(let i=0;i<26;i++){const p=R(),q=R(),w=R();C.push([p,q,w])}
  mon(t,c,{lluna:[OX+320,-420],ll:S(3,6,t),fan:nf,gar:S(18.6,20.6,t),po:obre((t-20.4)/1.5),fosc:fo,brilla(sx,sy,z){C.forEach(([p,q,w],i)=>{const e=S(.3+p*1.5,2.6+p*1.6,t),lid=pas(cl(pj-1-p*5,0,NP)),bx=L(70+p*200,(t<11?X+30:0)+(p-.5)*190,e),by=L(560-q*40,470-q*170,e),k=S(11,12.4,t),X2=L(bx,OX+(lid.X-OX)+(q-.5)*120,k),Y2=L(by,lid.Y-30+(w-.5)*110,k),a=(.55+.45*Math.sin(t*(2+q)+p*20))*e*(1-S(21.5,23.5,t));const U=sx(X2+Math.sin(t*(.9+w)+p*9)*18),Q=sy(Y2+Math.cos(t*(1.1+q)+w*9)*13);halo(U,Q,15*z+4,a*.95,'226,250,120');el(U,Q,1.9,1.9,`rgba(250,255,200,${a})`)});
    FAN.forEach(([X,Y],i)=>{const a=cl(nf-i);halo(sx(OX+X),sy(GY+Y),88*z,.5*a);const b=cl((nf-i)*1.4)*(1-cl((nf-i-.2)*1.1));if(b>0)halo(sx(OX+X),sy(GY+Y),150*z,b*.7,'255,230,150')});for(const[X,Y]of[[-74,-300],[84,-268],[-66,PY-160],[70,PY-168]])halo(sx(OX+X),sy(GY+Y),70*z,.45*S(16.5,18.5,t))},
   viu(){const Xq=X-40;if(pj<0){const[h,r]=salt(t,.5,16);if(t>1.2){omb(Xq,terra(Xq),18);qu(Xq,terra(Xq)-h,54,1,r,S(1.2,1.8,t))}}else{const p=pas(cl(pj,0,NP)),k=S(23,23.7,t);if(k<1)qu(p.X-14*k,p.Y,54*(1-.3*k),pj>=NP?-1:p.d,0,1-S(.6,1,k))}}});sala(t,24.8)}};
const DUR={1:26,2:30.2,3:27,4:27.2,5:28.4};
window.fes2=(v,t)=>{x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;x.filter='none';V[v](t);if(t<.5){x.fillStyle=`rgba(6,12,20,${1-S(0,.5,t)})`;x.fillRect(0,0,W,H)}return cv.toDataURL('image/jpeg',.92)};
window.ini=async()=>{await load();{const[c,g]=cnv(400,400*IM.ROC.height/IM.ROC.width,1);g.filter='brightness(1.45) saturate(1.15)';g.drawImage(IM.ROC,0,0,c.width,c.height);IM.RB=c}prepara()};
