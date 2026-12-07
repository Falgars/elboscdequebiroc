#!/usr/bin/env python3
"""Registre d'hores de Quebiroc: calcula les hores de feina a partir dels canvis guardats (git)
i reescriu registre-hores.md. Sessió = canvis separats menys de 45 min; +15 min per sessió.
És una estimació a la baixa (no compta el temps de pensar, provar o conversar sense guardar)."""
import subprocess, datetime as d, collections, pathlib
tz = d.timezone(d.timedelta(hours=1))
t = sorted(int(x) for x in subprocess.check_output(['git', 'log', '--format=%ct'], text=True).split())
ses, s, p = [], t[0], t[0]
for x in t[1:]:
    if x - p > 45 * 60: ses.append((s, p)); s = x
    p = x
ses.append((s, p))
dies = collections.OrderedDict()
for a, b in ses:
    k = d.datetime.fromtimestamp(a, tz).date()
    h, n = dies.get(k, (0, 0)); dies[k] = (h + (b - a + 900) / 3600, n)
for x in t:
    k = d.datetime.fromtimestamp(x, tz).date(); h, n = dies.get(k, (0, 0)); dies[k] = (h, n + 1)   # sessions que passen de mitjanit
DS = ['dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte', 'diumenge']
fmt = lambda h: (lambda m: f"{m // 60} h {m % 60:02d} min")(round(h * 60))
rows = '\n'.join(f"| {DS[k.weekday()]} {k.day}-{k.month}-{k.year} | {fmt(h)} | {n} |" for k, (h, n) in dies.items())
tot = sum(h for h, _ in dies.values())
pathlib.Path('registre-hores.md').write_text(f"""# Registre d'hores · Quebiroc

Estimació a la baixa feta a partir dels canvis guardats: compta les estones de feina seguida
(+15 min per sessió). No inclou el temps de pensar, mirar captures, provar al mòbil o conversar.

| Dia | Hores | Canvis |
|---|---|---|
{rows}
| **Total** | **{fmt(tot)}** | **{len(t)}** |

Última actualització: {d.datetime.now(tz).strftime('%d-%m-%Y %H:%M')}
""", encoding='utf-8')
print(fmt(tot))
