# Esbós (1-1-2027): postal gran a dalt, sis quadrats, i les lletres a sota. Paraula d'exemple, no és cap solució.
from playwright.sync_api import sync_playwright
import subprocess
CSS="""#pos{flex:1;min-height:0;background:#fffaf0;border-radius:12px;padding:9px;display:flex;flex-direction:column;box-shadow:0 7px 16px rgba(0,0,0,.4);transform:rotate(-.8deg)}#pos .d{flex:1;min-height:0;border-radius:6px;overflow:hidden;position:relative}#pos .d svg{display:block;width:100%;height:100%}#pos p{margin:0;padding:9px 4px 3px;text-align:center;font-size:21px;line-height:1.15}
#six{flex:none;display:grid;grid-template-columns:repeat(6,1fr);gap:6px;color:#fff;text-align:center;font-size:16px}#six u{text-decoration:none;display:grid;place-items:center;aspect-ratio:1;border-radius:12px;background:#ffe9b8;border:3px solid #e0b45a;font-size:28px;margin-top:3px}#six u svg{width:84%;height:84%}#six .b0 u{background:#8d93ad;border-color:#aab0c6;color:#e6e8f2}#six .ar u{border-color:#e88232;border-width:5px;background:#fff}
.ql{flex:none;display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.ql i{font-style:normal;height:58px;border-radius:11px;display:grid;place-items:center;font-size:33px;background:#fff;color:#a34c12;border:3px solid #c9bba4}.ql i.v{background:transparent;border:3px dashed #aab0c6}.ql.t i{background:#ffe9b8;border:0;box-shadow:0 5px 0 #c9a66b}.ql .be{background:#2f8a3e;color:#fff;border-color:#1d5a29}.ql .f{visibility:hidden}"""
JS="""(m)=>{const H=HISTORIES.L[0],W=['E','B','T','O','S','L'],A=['dl.','dt.','dc.','dj.','dv.','ds.'],n=[1,4,6][m],c=n-1,C=H.caps[c];
const six=A.map((d,i)=>`<div class="${i<n?(i===c?'ar':''):'b0'}">${d}<u>${i<n?H.caps[i].e[0]:'?'}</u></div>`).join('');
const sota=m<2?`<div class="ql">${W.map((l,i)=>i<n?`<i>${l}</i>`:'<i class="v"></i>').join('')}</div>`:`<div class="ql">${['B','O','L','','',''].map(l=>`<i class="${l?'be':''}">${l}</i>`).join('')}</div><div class="ql t">${W.map(l=>`<i class="${'BOL'.includes(l)?'f':''}">${l}</i>`).join('')}</div>`;
document.getElementById('app').innerHTML=`<section class="pan"><div class="cap"><button class="tor">‹</button><span>L’aventura de la setmana</span></div><div id="pos"><div class="d">${C.d}</div><p>${C.e[2]}</p></div><div id="six">${six}</div>${sota}${m<2?`<button class="b">${['Dimarts ➜','Divendres ➜'][m]}</button>`:''}</section>`}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':360,'height':640},device_scale_factor=2,service_workers='block').new_page()
    g.add_init_script("localStorage['quebiroc-porta-lluna']='1';localStorage['quebiroc-tria']='A'");g.goto('http://localhost:8123/historia.html');g.add_style_tag(content=CSS)
    for m in range(3):g.evaluate(JS,m);g.wait_for_timeout(600);g.screenshot(path=f'/tmp/po{m}.png')
