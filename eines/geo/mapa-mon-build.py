import json, math
G='/tmp/ne/geojson/'
reg=json.load(open(G+'ne_110m_geography_regions_polys.geojson'))
mar=json.load(open(G+'ne_110m_geography_marine_polys.geojson'))
# Equal Earth
A1,A2,A3,A4=1.340264,-0.081106,0.000893,0.003796
def ee(lon,lat):
    l=math.radians(lon); p=math.radians(lat)
    th=math.asin(math.sqrt(3)/2*math.sin(p)); t2=th*th; t6=t2**3
    x=2*math.sqrt(3)*l*math.cos(th)/(3*(9*A4*t6*t2+7*A3*t6+3*A2*t2+A1))
    y=th*(A4*t6*t2*th**0+A3*t6+A2*t2+A1)
    # correct formula: y = th*(A1 + A2 t2 + t6*(A3 + A4 t2))
    y=th*(A1+A2*t2+t6*(A3+A4*t2))
    return x,y
XM=ee(180,0)[0]; YM=ee(0,90)[1]
W=1000; S=W/(2*XM); H=YM*2*S
def P(lon,lat):
    x,y=ee(lon,lat); return (x+XM)*S, (YM-y)*S
def rings(g):
    if g['type']=='Polygon': return g['coordinates']
    return [r for poly in g['coordinates'] for r in poly]
def path(g):
    out=[]
    for r in rings(g):
        pts=[P(*c[:2]) for c in r]
        # dedupe close points
        q=[pts[0]]
        for a in pts[1:]:
            if abs(a[0]-q[-1][0])+abs(a[1]-q[-1][1])>1.4: q.append(a)
        if len(q)<3: continue
        out.append('M'+'L'.join('%d %d'%(round(a[0]),round(a[1])) for a in q)+'Z')
    return ''.join(out)
CMAP={'Africa':'af','Europe':'eu','Asia':'as','North America':'am','South America':'am','Oceania':'oc','Antarctica':'an'}
cont={k:'' for k in ['af','eu','as','am','oc','an']}
BROAD={'MELANESIA','MICRONESIA','POLYNESIA','KIRIBATI','LINE ISLANDS','CAROLINE ISLANDS','HAWAIIAN ISLANDS','Hawai‘i'}
used=[]; broad=[]
for f in reg['features']:
    p=f['properties']
    if p['REGION'] not in CMAP: continue
    if p['FEATURECLA'] in ('Continent','Island','Island group'):
        if p['NAME'] in BROAD: broad.append((CMAP[p['REGION']],f['geometry'])); continue
        cont[CMAP[p['REGION']]]+=path(f['geometry']); used.append(f['geometry'])
def pip(x,y,r):
    c=False; n=len(r)
    for i in range(n):
        x1,y1=r[i][:2]; x2,y2=r[i-1][:2]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1+1e-12)+x1: c=not c
    return c
def inside(pt,g): return any(pip(pt[0],pt[1],r) for r in rings(g))
land=json.load(open(G+'ne_110m_land.geojson'))
for f in land['features']:
    for r in rings(f['geometry']):
        cx=sum(c[0] for c in r)/len(r); cy=sum(c[1] for c in r)/len(r)
        if any(inside((cx,cy),g) for g in used): continue
        for k,g in broad:
            if inside((cx,cy),g): cont[k]+=path({'type':'Polygon','coordinates':[r]}); break
OMAP={'North Pacific Ocean':'pa','South Pacific Ocean':'pa','North Atlantic Ocean':'at','South Atlantic Ocean':'at','INDIAN OCEAN':'in','Arctic Ocean':'ar','SOUTHERN OCEAN':'so'}
oce={k:'' for k in ['pa','at','in','ar','so']}
for f in mar['features']:
    n=f['properties'].get('name') or f['properties'].get('NAME')
    if n in OMAP: oce[OMAP[n]]+=path(f['geometry'])
js='// MAPA DEL MÓN (8-12-2026): Natural Earth 1:110m (domini públic), projecció Equal Earth. Continents (6: Amèrica junta) i oceans.\nconst MAPA = '+json.dumps({'w':W,'h':round(H),'c':cont,'o':oce},ensure_ascii=False)+';\n'
open('/home/claude/elboscdequebiroc/mapa-mon.js','w').write(js)
print(len(js), round(H))
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {round(H)}" width="1000"><rect width="{W}" height="{round(H)}" fill="#bfe3f5"/>'
cols=['#7cc36b','#e8b84a','#d77b5c','#8a7fd6','#4fb3a3','#eef3f6']
for (k,o),c in zip(oce.items(),['#9fd3ee','#8cc8e8','#7fbfe4','#b2dcf0','#c9e6f4']): svg+=f'<path d="{o}" fill="{c}" stroke="#fff" stroke-width=".5"/>'
for (k,d),c in zip(cont.items(),cols): svg+=f'<path d="{d}" fill="{c}" stroke="#5a6" stroke-width=".4"/>'
open('/tmp/geo/prev.svg','w').write(svg+'</svg>')
