from vista import *
from PIL import ImageDraw, ImageFont, ImageFilter
D=np.load('/tmp/map/t2.npz'); hz=D['h']; r=np.random.default_rng(1)
def p(x,y,dz=.004): return P(x,y,float(hz[int((y-Y0)*R),int((x-X0)*R)])+dz)
im=Image.open('/tmp/map/llocs.png').convert('RGBA')
def F_(t,w=800):
    f=ImageFont.truetype('../../lletres/Quicksand.ttf',t)
    try: f.set_variation_by_axes([min(w,700)])
    except Exception as e: print(e)
    return f
# el camí: punts blancs per terra, blaus per aigua
def ruta(C,c,skip=lambda x,y:False):
    pts=[p(x,y,.006) for x,y in C if not skip(x,y)]; o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o); s=0; nx=0
    for a,b in zip(pts,pts[1:]):
        q=np.hypot(b[0]-a[0],b[1]-a[1]); 
        if q>60: s=0; nx=0; continue
        s+=q
        if s>=nx: d.ellipse((a[0]-8,a[1]-7,a[0]+8,a[1]+7),fill=(40,30,20,150)); d.ellipse((a[0]-6.5,a[1]-6,a[0]+6.5,a[1]+5),fill=c); nx+=24
    im.alpha_composite(o)
T_=(255,250,232,255); A_=(150,226,255,255)
ruta(crv(CAMI,1500)[330:],T_); ruta(crv([(.39,.243),(.42,.256),(.452,.268)],200),T_); ruta(crv(CAMI4,500)[:-40],T_)
ruta(crv([(.475,.415),(.44,.43),(.385,.445),(.335,.485),(.305,.52),(.29,.572)],700),A_)
ruta(crv(RIU1,900)[::-1],A_); ruta(crv(CAMI2,1800)[640:],T_)
ruta(crv([(.745,.395),(.70,.375),(.655,.335),(.622,.30),(.612,.262)],600),A_); ruta(crv([(.614,.250),(.640,.225),(.700,.200)],300),T_)
def pinl(x,y,n,t,sub):
    f=F_(50); g=F_(33); w=max(f.getlength(t),g.getlength(sub))+108; h=112; o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o)
    d.rounded_rectangle((x+4,y+8,x+w+4,y+h+8),34,fill=(0,0,0,120)); o=o.filter(ImageFilter.GaussianBlur(7)); d=ImageDraw.Draw(o); d.rounded_rectangle((x,y,x+w,y+h),34,fill=(255,250,236,246),outline=(122,82,48),width=4)
    d.ellipse((x+14,y+21,x+84,y+91),fill=(226,112,28),outline=(255,255,255),width=4); d.text((x+49,y+55),str(n),font=F_(46),fill='white',anchor='mm')
    d.text((x+96,y+38),t,font=f,fill=(38,72,42),anchor='lm'); d.text((x+97,y+83),sub,font=g,fill=(112,74,40),anchor='lm'); im.alpha_composite(o)
def nom(x,y,t,a='mm'):
    d=ImageDraw.Draw(im); d.multiline_text((x,y),t,font=F_(36),fill=(255,252,240),anchor=a,stroke_width=5,stroke_fill=(34,50,34),align='center',spacing=2)
def nomt(x,y,t): d=ImageDraw.Draw(im); d.text((x,y),t,font=F_(82),fill=(255,250,232),anchor='mm',stroke_width=8,stroke_fill=(38,66,42))
nomt(750,72,'El bosc de Quebiroc')
pinl(118,1558,1,'La clariana','on comença tot'); pinl(842,1078,2,'El roure','de la Queralt') if False else None
pinl(676,738,2,'El roure','de la Queralt'); pinl(60,800,3,'La cova','del Roc'); pinl(958,218,4,'El cim','del Biel'); pinl(1082,1400,5,'La cabana',"d'en Pau")
nom(735,1835,"l'entrada\ndel bosc"); nom(568,1312,'el pas\nde pedres'); nom(560,1160,'el toll\nfondo','rm'); nom(1130,775,'el pont\nde corda','lm'); nom(1090,1040,'els\ngira-sols','lm'); nom(640,612,'riu amunt','rm'); nom(912,1160,"l'estany") ; nom(985,1720,'els dos rius\ns’ajunten','lm')
im.convert('RGB').save('/tmp/mapa-del-bosc.png'); im.convert('RGB').save('mapa-del-bosc.jpg',quality=90)
