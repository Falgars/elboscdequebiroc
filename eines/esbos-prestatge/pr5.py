s=open('/tmp/t/pr4.py').read()
exec(s[:s.index("# A prestatges")])
sh=lambda x,y,w:R(x,y,w,13,'#d3a066',2)+R(x,y+10,w,4,'#a8763f',2)+R(x+18,y+14,8,14,'#a8763f')+R(x+w-26,y+14,8,14,'#a8763f')
def chair(x,y,k,a,b,c,d,m,m2,side=1):
    # a fosc, b mig, c clar, d coixi; origen: centre a terra
    g=R(-76,-22,12,22,'#6b4426',2)+R(64,-22,12,22,'#6b4426',2)+R(-84,-214,168,186,b,36)+R(-67,-196,134,130,c,26)
    g+=R(-102,-120,46,104,a,20)+R(56,-120,46,104,a,20)+R(-64,-86,128,38,d,14)+R(-64,-52,128,34,b,6)
    # manteta doblegada sobre el brac
    t=f'<path d="M52 -112Q52 -126 79 -126Q107 -126 107 -112L109 -46Q95 -40 80 -45Q64 -50 50 -44Z" fill="{m}"/>'
    t+=''.join(f'<path d="M{51-.3*i} {-104+yy}Q79 {-110+yy} {107.5+.3*i} {-104+yy}" stroke="{m2}" stroke-width="5" fill="none"/>' for i,yy in enumerate((6,20,34,48)))
    t+=''.join(f'<path d="M{54+i*8.6:.1f} -46v9" stroke="{m}" stroke-width="3.4" stroke-linecap="round"/>' for i in range(7))
    t+='<path d="M80 -125Q76 -84 80 -46" stroke="#000" stroke-width="2" opacity=".1" fill="none"/>'
    g+=f'<g transform="scale({side} 1)">{t}</g>'
    return f'<g transform="translate({x} {y}) scale({k})">{g}</g>'
def lamp(x,y,h,c='#e8b33a',glow=.0):
    r=f'<circle cx="{x}" cy="{y-h+44}" r="112" fill="url(#gl)" opacity="{glow}"/>' if glow else ''
    return r+R(x-3,y-h+40,6,h-42,'#7a4f2c')+f'<ellipse cx="{x}" cy="{y}" rx="26" ry="6" fill="#7a4f2c"/><path d="M{x-22} {y-h}H{x+22}L{x+38} {y-h+48}H{x-38}Z" fill="{c}"/><path d="M{x-38} {y-h+48}H{x+38}" stroke="#fff3c4" stroke-width="5" stroke-linecap="round"/>'
GL='<defs><radialGradient id="gl"><stop stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>'
terra=lambda c,r1,r2,cx=180:R(0,404,W,76,c)+R(0,404,W,6,'#000',0,'opacity=".14"')+f'<ellipse cx="{cx}" cy="446" rx="158" ry="22" fill="{r1}"/><ellipse cx="{cx}" cy="446" rx="130" ry="15" fill="{r2}"/>'
# 1 butaca verda al mig-dreta
A=GL+R(0,0,W,H,'#f7efdf')+books(36,112,8,86,4)+plant(300,112,.85)+sh(22,112,316)+lying(38,222,90,18,'#2f6b4f')+lying(44,204,76,16,'#e8b33a')+lying(40,188,66,15,'#c9622f')+plant(172,222,.7)+books(222,222,4,70,9)+sh(22,222,316)
A+=terra('#c79a63','#ecd3a0','#dfbb78')+lamp(62,440,186,glow=.75)+chair(212,446,.9,'#2f6b4f','#3f7d4d','#4f9160','#6aa877','#e08a3a','#f6d08a')
# 2 butaca mostassa esquerra, prestatges curts a la dreta
B=GL+R(0,0,W,H,'#e6eedd')+books(30,132,6,84,14)+sh(18,132,170)+books(226,104,4,74,22)+sh(212,104,130)+plant(258,214,.8)+lying(284,214,50,15,'#4f86a8')+lying(287,199,42,14,'#c9622f')+sh(212,214,130)
B+=terra('#b98650','#f0dfb8','#d9b87a')+lamp(306,440,184,'#d9822b',.8)+chair(136,446,.96,'#b9791d','#d29a2c','#e3b04a','#f0c66c','#4f86a8','#dcebf2')
# 3 llibreria fins a terra a l'esquerra, butaca marro
C=GL+R(0,0,W,H,'#f4e7d0')+terra('#a8713f','#e6c98f','#7fa67c',205)+R(12,24,150,394,'#a8713f',5)+R(22,34,130,374,'#8a5a34')
for i,yy in enumerate((120,212,304,400)): C+=(books(26,yy,5,72,40+i) if i!=1 else books(26,yy,3,70,33)+plant(124,yy,.62))+R(18,yy,138,9,'#c99254')
C+=lamp(318,434,300,'#e8b33a',.8)+chair(226,452,.98,'#6e4325','#8a5a34','#a06c41','#b9834f','#4d8a57','#d9ecc9',-1)
# 4 vespre, llum encesa, butaca blava
D=GL+R(0,0,W,H,'#6b4a30')+R(0,0,W,H,'#2b2016',0,'opacity=".25"')+books(36,112,5,86,7)+plant(204,112,.85)+books(250,112,3,80,12)+sh(22,112,316)+books(36,222,3,72,51)+sh(22,222,130)
D+=terra('#4a2f1c','#c98a45','#a86d33')+lamp(300,440,222,'#f0bf4c',0)+'<circle cx="300" cy="262" r="190" fill="url(#gl)" opacity=".6"/>'+lamp(300,440,222,'#f7cd62')+chair(146,446,.96,'#2c5a78','#3b7295','#4f86a8','#6f9fbe','#e08a3a','#ffe0a3')
V=[A,B,C,D]
exec(s[s.index("with sync_playwright() as p"):].replace('principal-{"ABCD"[i]}','principal-A{i+1}'))
