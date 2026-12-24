# Converteix els fitxers de text de preguntes en dades JS per a reptes-quiz.html
# Format:  ## id|Nom de la ronda|icona   ·   # 0 / # 1 / # 2 (nivell)   ·   Pregunta | resposta bona | altra | altra | altra
# Als nivells 0 i 1 cada resposta comença amb el dibuix (emoji) i un espai.
import json, re, sys
ART=r"^(l'|l’)|^(els|les|el|la|unes|uns|una|un)\s+"
def nw(t): return len(re.sub(ART,'',t.strip(),flags=re.I).split())
def parse(path):
    R=[]; cur=None; lv=None
    for raw in open(path, encoding='utf8'):
        l=raw.strip()
        if not l or l.startswith('//'): continue
        if l.startswith('## '):
            i,n,ic=[x.strip() for x in l[3:].split('|')]; cur={'id':i,'nom':n,'ico':ic,'q':[[],[],[]]}; R.append(cur); continue
        if l.startswith('# '): lv=int(l[2:]); continue
        parts=[x.strip() for x in l.split('|')]; q=parts[0]; ops=[]
        for o in parts[1:]:
            o=o.replace("'", '’')
            if lv<2:
                e,t=o.split(' ',1); ops.append([e,t.strip()])
            else: ops.append(['',o])
        for e,t in ops:
            if nw(t)>2: print('LLARGA',path,cur['id'],lv,q,t)
        cur['q'][lv].append([q.replace("'", '’'),0,ops])
    for r in R:
        for lv,qs in enumerate(r['q']):
            if len(qs)!=10: print('NO SÓN 10',path,r['id'],lv,len(qs))
    return R
if __name__=='__main__':
    for p in sys.argv[1:]:
        R=parse(p); print(p,[ (r['id'],[len(x) for x in r['q']]) for r in R])
