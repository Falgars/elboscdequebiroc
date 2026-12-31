# Bustia d'aqui (no la de tunel americana): 3 models
exec(open('gen6.py').read().split("P={'1':lambda")[0])
pal=lambda h:f'<rect x="-6" y="30" width="12" height="{h}" fill="#7a4b23" stroke="#4a2a10" stroke-width="2"/>'
carta='<g transform="translate(2 -16) rotate(-7)"><rect x="-24" y="-18" width="48" height="34" rx="3" fill="#fff8e6" stroke="#8a5a2b" stroke-width="2.5"/><path d="M-23 -16L0 2L23 -16" fill="none" stroke="#8a5a2b" stroke-width="2.5"/></g>'
band='<rect x="42" y="-40" width="5" height="40" fill="#4a2a10"/><path d="M47 -40h26v17h-26z" fill="#ff8f22" stroke="#7a3a08" stroke-width="2"/>'
def fusta(x,y,k):  # caseta de fusta amb teulada
    return f'<g transform="translate({x} {y}) scale({k})">{pal(56)}{band}<rect x="-40" y="-22" width="80" height="58" rx="4" fill="#c98f4e" stroke="#4a2a10" stroke-width="3.5"/><path d="M-38 -3H38M-38 16H38" stroke="#9a6632" stroke-width="2"/><path d="M-50 -20L0 -52L50 -20z" fill="#b5532f" stroke="#4a2a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-32 -24q8 5 16 0q8 5 16 0q8 5 16 0q8 5 16 0" fill="none" stroke="#7d3319" stroke-width="2"/><g transform="translate(0 8)"><clipPath id="cc"><rect x="-40" y="-40" width="80" height="39"/></clipPath></g><rect x="-26" y="-10" width="52" height="8" rx="3" fill="#2f1a08"/><g transform="translate(0 3)"><path d="M-20 -8H20V10H-20z" fill="#fff8e6" stroke="#8a5a2b" stroke-width="2.5" stroke-linejoin="round"/><path d="M-20 -8L0 5L20 -8" fill="none" stroke="#8a5a2b" stroke-width="2.5"/></g></g>'
def ferro(x,y,k):  # caixa de ferro de casa, tapa inclinada
    return f'<g transform="translate({x} {y}) scale({k})">{pal(56)}{carta.replace("translate(2 -16)","translate(0 -30)")}{band}<path d="M-38 -20H38V34a5 5 0 0 1-5 5H-33a5 5 0 0 1-5-5z" fill="#c8402c" stroke="#661418" stroke-width="3.5"/><path d="M-44 -14L-36 -30H36L44 -14z" fill="#a52c1e" stroke="#661418" stroke-width="3.5" stroke-linejoin="round"/><rect x="-24" y="-4" width="48" height="7" rx="3.5" fill="#4a0e10"/><circle cx="0" cy="22" r="4" fill="#ffd166" stroke="#661418" stroke-width="1.5"/></g>'
def tronc(x,y,k):  # un tronc buit
    return f'<g transform="translate({x} {y}) scale({k})">{carta.replace("translate(2 -16)","translate(0 -34)")}<path d="M-34 -30V70Q-40 84 -48 88Q-20 82 0 90Q20 82 48 88Q40 84 34 70V-30z" fill="url(#tr)" stroke="#4a2a10" stroke-width="3.5"/><path d="M-39 -28Q0 -42 39 -28L36 -18Q0 -31 -36 -18z" fill="#c98f4e" stroke="#4a2a10" stroke-width="3"/><rect x="-22" y="-4" width="44" height="9" rx="4" fill="#24130a"/><path d="M-20 22q3 18 0 34M12 30q-3 16 1 34M24 14q-2 10 0 20" stroke="#4d2c12" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>{band.replace("M47","M47")}</g>'
_p=pant
def amb(f,x,y,k):
    s=_p('#d63c2c','#ad2a20','#661418','#ff9a2e','#661418');b=bus(288,392,1.32,58,'#d63c2c','#ad2a20','#661418','#ff9a2e','#661418')
    assert b in s;return s.replace(b,f(x,y,k))
P={'1':lambda:amb(fusta,286,396,1.22),'2':lambda:amb(ferro,286,394,1.2),'3':lambda:amb(tronc,284,392,1.12)}
HC={k:'#222c60' for k in P}
t=open('gen4.py').read().split("for k in P}\n")[1].replace('Reptes tres variacions de nit',"Reptes busties d aqui")
exec(t)
