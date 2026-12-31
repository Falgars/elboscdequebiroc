# Esbós: els premis a la barra de baix del bosc (31-12-2026)
from playwright.sync_api import sync_playwright
JS=r"""()=>{
const pet=[0,1,2,3,4,5].map(i=>`<ellipse cy="-7.6" rx="4.8" ry="7.8" transform="rotate(${i*60})" fill="#b48be3" stroke="#7b55b8" stroke-width=".9"/>`).join('');
const P={voc:['6 3 88 92','<path d="M50 7L62 37L94 39L69 59L77 91L50 73L23 91L31 59L6 39L38 37Z" fill="#ffd84a" stroke="#7a4a00" stroke-width="5" stroke-linejoin="round"/>'],
com:['-16.500 -16.500 33 33',pet+'<circle r="4" fill="#f6f2ff"/>'],
gram:['-18.500 -16 37 32','<defs><linearGradient id="pm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecff"/><stop offset=".5" stop-color="#4f93d6"/><stop offset="1" stop-color="#1f4f80"/></linearGradient></defs><ellipse rx="17" ry="11.500" fill="url(#pm)" stroke="#cfe6ff" stroke-width="1.300"/><ellipse cx="-6" cy="-4" rx="6" ry="3" fill="#fff" opacity=".7"/>'],
rep:['-11 -17 22 33','<path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#e0a04a" stroke="#7a4f1c" stroke-width="1.200"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#8a5a34" stroke="#c99a6a" stroke-width=".9"/><path d="M0 -11v-4" stroke="#c99a6a" stroke-width="2" stroke-linecap="round"/>']};
const b0=document.querySelector('.tabbar');b0.querySelectorAll('.cami').forEach(e=>e.classList.remove('cami'));
const col={com:'#b48be3',rep:'#2fbf71'},N={voc:7,com:3,gram:5,rep:9};
const fer=(k)=>{const b=b0.cloneNode(true);b.style.cssText='position:relative;left:auto;right:auto;transform:none;width:390px;bottom:auto';
 if(k)b.querySelectorAll('a:not(.home)').forEach(a=>{const id=a.dataset.k,[vb,d]=P[id],s=c=>`<svg viewBox="${vb}" style="width:36px;height:36px;stroke:none;display:block;${c}">${d}</svg>`;if(k>1&&col[id])a.style.setProperty('--tc',col[id]);
  const ic=k<3?s(''):`<span style="position:relative;display:block;width:36px;height:36px">${s('filter:grayscale(1) brightness(.62) contrast(.8)')}${s(`position:absolute;inset:0;clip-path:inset(${100-N[id]*10}% 0 0 0)`)}</span>`;
  a.querySelector('svg').outerHTML=ic});return b};
const o=document.createElement('div');o.id='full';o.style.cssText='position:fixed;inset:0;z-index:999;background:#fffaf0;color:#2a1a0e;font:800 19px/1.200 Quicksand;padding:12px 0;display:flex;flex-direction:column;justify-content:space-between';
['Ara','1 · Els premis','2 · Els premis, amb el seu color','3 · Els premis, que s’omplen'].forEach((t,k)=>{const d=document.createElement('div');d.innerHTML=`<p style="margin:0 0 8px 14px">${t}</p>`;d.append(fer(k));o.append(d)});document.body.append(o)}"""
with sync_playwright() as p:
    g=p.chromium.launch().new_context(viewport={'width':390,'height':520},device_scale_factor=3,service_workers='block').new_page();g.add_init_script("for(const k of ['porta-lluna','guia-auto','video-vist'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='A'")
    g.goto('http://localhost:8123/paisatge.html');g.wait_for_timeout(1500);g.evaluate(JS);g.wait_for_timeout(300);g.screenshot(path='Barra amb els premis.png')
