from playwright.sync_api import sync_playwright
import base64
C=['#f2b84b','#ec9a5a','#9cc47c','#8fbfe0','#f2b84b','#ec9a5a','#9cc47c']
def sob(x,y,r,c,s=1):return f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><rect x="-13" y="-19" width="26" height="19" rx="2" fill="#fff3d6" stroke="#7a5524" stroke-width="1.500"/><path d="M-12.500 -18.500H12.500L0 -8z" fill="{c}" stroke="#7a5524" stroke-width="1.500" stroke-linejoin="round"/></g>'
# A: un prestatge a dalt del forat, amb els sobres drets
A='<ellipse cx="0" cy="-16" rx="40" ry="26" fill="#ffcf6b" opacity=".28"/>'+''.join(sob(x,-13,r,c,.8) for x,r,c in zip((-23,-14,-5,4,13,22),(-7,5,-4,6,-5,7),C))+'<path d="M-36 -13H36V-8H-36z" fill="#a8703a" stroke="#4d2c12" stroke-width="1.500"/>'
# B: una capsa de fusta al costat del forat
B='<g transform="translate(166 486)"><ellipse cx="0" cy="3" rx="44" ry="7" fill="#1f4a35" opacity=".5"/><path d="M-35 -30H35V-20H-35z" fill="#4d2c12"/>'+''.join(sob(x,y,r,c,1.02) for x,y,r,c in ((-22,-17,-9,C[0]),(-11,-22,5,C[1]),(1,-19,-4,C[2]),(12,-23,6,C[3]),(23,-17,9,C[5])))+'<path d="M-38 -25H38L34 2H-34z" fill="#c08a4c" stroke="#4d2c12" stroke-width="2.500" stroke-linejoin="round"/><path d="M-36 -12H36" stroke="#8a5a2b" stroke-width="2"/></g>'
W=[]
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':640},device_scale_factor=2,service_workers='block')
    c.add_init_script("for(const k of ['porta-lluna','guia-auto','video-vist','guia-voc','guia-com','guia-gram','guia-rep','guia-vista'])localStorage['quebiroc-'+k]='1';localStorage['quebiroc-tria']='A'")
    for v in 'AB':
        g=c.new_page();g.goto('http://localhost:8123/reptes.html');g.wait_for_timeout(1300)
        g.evaluate("""([v,x])=>{const q=document.querySelector('.rq0');if(v=='A'){q.insertAdjacentHTML('beforebegin',x);q.firstElementChild.setAttribute('transform','translate(0 58) scale(.66) translate(-50 -92)')}else document.querySelector('.rbus>g').insertAdjacentHTML('beforeend',x)}""",[v,A if v=='A' else B])
        g.wait_for_timeout(300);full=base64.b64encode(g.screenshot()).decode();W.append(full)
    g=b.new_page(viewport={'width':800,'height':720},device_scale_factor=2)
    g.set_content('<style>body{margin:0;background:#fff;font:700 21px Quicksand,Nunito,sans-serif;color:#2a1a0e}.t{display:flex;gap:22px;padding:14px;width:max-content}p{margin:0 0 9px;text-align:center}img{width:360px;border-radius:26px;display:block}</style><link rel=stylesheet href="http://localhost:8123/lletres/lletres.css"><div class=t>'+''.join(f'<div><p>{t}</p><img src="data:image/png;base64,{x}"></div>' for t,x in zip(('A · Un prestatge dins del forat','B · Una capsa al costat'),W))+'</div>')
    g.wait_for_timeout(600);g.locator('.t').screenshot(path='Forat amb els sobres.png')
