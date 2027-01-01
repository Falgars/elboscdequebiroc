# Artefacte «Dues opcions» (1-1-2027): A, la pàgina d'ara; B, postal gran. Exemple inventat (bolets), no és cap aventura.
import subprocess,json,base64,os,io
from fontTools import subset
os.chdir(os.path.dirname(os.path.abspath(__file__)))
js=r'''const fs=require('fs');global.window={};eval(fs.readFileSync('../../../histories-dib.js','utf8').replace(/window\./g,'global.window.'));
let s=fs.readFileSync('../../../histories-data.js','utf8').replace('return {DIES, L: [H1, H2], B, a};','return {bosc,MATI,ALBA,PLUJA,a,R,SOL,amics,foto1};').replace(/window\.H/g,'global.window.H');eval(s);
const {bosc,MATI,ALBA,PLUJA,a,R,SOL,amics,foto1}=global.window.HISTORIES;const t=(e,x,y,z)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle">${e}</text>`;
const TAR=['#f3dcae',['#a9a24a','#bdb058']],pl=R(26,i=>`<path d="M${(i*67)%380} ${(i*43)%250}l-7 16" stroke="#eef6fa" stroke-width="2.6" stroke-linecap="round"/>`);
const S=[bosc(...TAR,amics()+t('🍂',252,262,34)+t('🍂',110,290,30)+t('🍁',214,118,28)),bosc(...PLUJA,pl+amics()),bosc(...MATI,a('PAUD',196,128,70)+a('QUERALT',74,196,66)+a('BIEL',258,186,46,1)),bosc(...MATI,amics(-8)+t('🎩',232,120,64)),bosc(...MATI,amics()+t('🧺',262,284,62)),bosc(...ALBA,amics()+t('🔍',236,116,60),SOL)];
console.log(JSON.stringify({S,F:foto1(false),FI:bosc(...MATI,amics()+[[70,286,40],[250,288,52],[300,270,34],[112,262,26]].map(x=>t('🍄',...x)).join(''))}))'''
D=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True,check=True).stdout)
o=subset.Options();o.flavor='woff2';f=subset.load_font('../../../lletres/Quicksand.ttf',o);z=subset.Subsetter(o);z.populate(unicodes=list(range(32,384))+[0x2019,0x2026,0x2192,0x279c,0x2039]);z.subset(f);b=io.BytesIO()
try:subset.save_font(f,b,o)
except Exception:o.flavor=None;f.flavor=None;b=io.BytesIO();f.save(b)
H=open('dues.src.html').read().replace('/*FONT*/',"@font-face{font-family:Quicksand;font-weight:300 700;src:url(data:font/%s;base64,%s)}"%('woff2' if f.flavor else 'ttf',base64.b64encode(b.getvalue()).decode())).replace('/*DADES*/','const D='+json.dumps(D,ensure_ascii=False)+';')
open('dues.html','w').write(H);print(len(H))
