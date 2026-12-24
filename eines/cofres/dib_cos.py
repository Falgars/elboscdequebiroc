# Dibuixos del cos humà (provisionals, meus). La part, marcada amb llum groga.
import math
G = lambda d, w=10: f'<path d="{d}" fill="none" stroke="#ffe066" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>'
S = lambda body, bg='#fff6ee': f'<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="{bg}"/>' + body + '</svg>'
RING = lambda x, y, r=8: f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffe066" opacity=".75"/><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#f0a500" stroke-width="2.5"/>'
PELL = '#f1c7a0'; LIN = '#b5835a'
COS = (f'<circle cx="50" cy="14" r="9" fill="{PELL}" stroke="{LIN}" stroke-width="1.5"/>'
       f'<path d="M46 22H54V27H46Z" fill="{PELL}"/>'
       f'<path d="M36 28H64L62 58H38Z" fill="#7fb3d5" stroke="#4f86a8" stroke-width="1.5"/>'
       f'<path d="M36 29L26 44L22 58M64 29L74 44L78 58" stroke="{PELL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
       f'<path d="M42 58L41 76L40 94M58 58L59 76L60 94" stroke="#5a6b8a" stroke-width="8" fill="none" stroke-linecap="round"/>')
def hum(extra): return S(COS + extra)
D = {
 'h_cap': hum(RING(50, 14, 12)), 'h_coll': hum(RING(50, 24, 6)), 'h_colze': hum(RING(26, 44, 7) + RING(74, 44, 7)),
 'h_canell': hum(RING(22, 58, 6) + RING(78, 58, 6)), 'h_genoll': hum(RING(41, 76, 7) + RING(59, 76, 7)),
 'h_bras': hum(G('M36 29L26 44L22 58', 11) + f'<path d="M36 29L26 44L22 58" stroke="{PELL}" stroke-width="7" fill="none" stroke-linecap="round"/>'),
 'h_pit': hum(RING(50, 38, 11)),
 'h_femur': hum(G('M42 58L41 76M58 58L59 76', 12) + '<path d="M42 59L41 75M58 59L59 75" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
 'h_columna': S(f'<circle cx="50" cy="14" r="9" fill="{PELL}" stroke="{LIN}" stroke-width="1.5"/><path d="M38 26H62L60 60H40Z" fill="{PELL}" stroke="{LIN}" stroke-width="1.5"/>' + G('M50 26V60', 10) + ''.join(f'<rect x="46" y="{y}" width="8" height="4" rx="1.5" fill="#fff" stroke="#c9a27a" stroke-width="1"/>' for y in range(27, 59, 5)) + ''),
 'h_costelles': S(f'<path d="M30 20H70L68 76H32Z" fill="{PELL}" opacity=".5"/><path d="M50 20V72" stroke="#ddd" stroke-width="5"/>' + G('M50 30C36 30 30 36 32 42M50 30C64 30 70 36 68 42', 6) + ''.join(f'<path d="M50 {y}C{36-k} {y} {30} {y+6} {32+k} {y+12}M50 {y}C{64+k} {y} {70} {y+6} {68-k} {y+12}" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M50 {y}C{36-k} {y} {30} {y+6} {32+k} {y+12}M50 {y}C{64+k} {y} {70} {y+6} {68-k} {y+12}" stroke="#c9b9a0" stroke-width="1" fill="none"/>' for k, y in enumerate(range(26, 64, 8)))),
 'h_mandibula': S(f'<path d="M30 40C30 18 70 18 70 40V54C70 72 58 82 50 82C42 82 30 72 30 54Z" fill="{PELL}" stroke="{LIN}" stroke-width="2"/><circle cx="41" cy="42" r="3" fill="#333"/><circle cx="59" cy="42" r="3" fill="#333"/>' + G('M32 58C36 74 44 82 50 82C56 82 64 74 68 58', 9) + '<path d="M42 66Q50 72 58 66" stroke="#a0524a" stroke-width="3" fill="none"/>'),
 'moll': S('<path d="M20 50C10 40 14 26 26 30C30 22 40 24 40 34H60C60 24 70 22 74 30C86 26 90 40 80 50C90 60 86 74 74 70C70 78 60 76 60 66H40C40 76 30 78 26 70C14 74 10 60 20 50Z" fill="#f5f0e0" stroke="#c9bfa0" stroke-width="2"/>' + G('M36 50H64', 12) + '<path d="M34 50H66" stroke="#d9363e" stroke-width="7" stroke-linecap="round"/>'),
 'estrep': S(f'<path d="M14 80C6 60 10 30 30 20C44 14 52 30 46 42C42 50 50 60 44 72C40 82 24 92 14 80Z" fill="{PELL}" stroke="{LIN}" stroke-width="2"/>' + RING(72, 44, 16) + '<path d="M64 52L68 36H76L80 52M62 52H82" stroke="#fff" stroke-width="3" fill="none"/><path d="M64 52L68 36H76L80 52M62 52H82" stroke="#a89a80" stroke-width="1.2" fill="none"/><text x="72" y="74" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#8a6440">3 mm</text>'),
 'vertebra': S(G('M34 36H66V52H34Z', 8) + ''.join(f'<rect x="34" y="{y}" width="32" height="14" rx="5" fill="#f5f0e0" stroke="#c9bfa0" stroke-width="2"/><path d="M66 {y+7}H80" stroke="#c9bfa0" stroke-width="4" stroke-linecap="round"/>' for y in (18, 37, 56, 75)) + '<rect x="34" y="37" width="32" height="14" rx="5" fill="#fff4c2" stroke="#e0a500" stroke-width="2"/>'),
 'diafragma': S('<path d="M22 20C14 34 16 56 24 66H46V20C38 16 28 14 22 20ZM78 20C86 34 84 56 76 66H54V20C62 16 72 14 78 20Z" fill="#f4a6a6" stroke="#c46a6a" stroke-width="2"/><path d="M50 10V44" stroke="#ccc" stroke-width="5"/>' + G('M14 72C30 60 70 60 86 72', 10) + '<path d="M14 72C30 60 70 60 86 72" stroke="#c0392b" stroke-width="4" fill="none"/>'),
 'vasos': S(f'<path d="M10 60C30 54 60 54 90 58V74C60 70 30 70 10 76Z" fill="{PELL}" stroke="{LIN}" stroke-width="1.5"/><path d="M10 64C40 60 60 60 90 62" stroke="#d9363e" stroke-width="3" fill="none"/><path d="M10 70C40 66 60 68 90 68" stroke="#3a6fd9" stroke-width="3" fill="none"/><path d="M40 62L48 54M60 63L66 56" stroke="#d9363e" stroke-width="2"/><path d="M50 67L56 76" stroke="#3a6fd9" stroke-width="2"/>'),
 'cor4': S('<path d="M50 86C20 66 10 46 18 30C26 16 44 18 50 30C56 18 74 16 82 30C90 46 80 66 50 86Z" fill="#e05a5a" stroke="#a83232" stroke-width="2"/>' + G('M50 30V80M22 48H78', 6) + '<path d="M50 30V80M22 48H78" stroke="#fff" stroke-width="3"/>'),
 'arteria': S('<path d="M50 86C20 66 10 46 18 30C26 16 44 18 50 30C56 18 74 16 82 30C90 46 80 66 50 86Z" fill="#e8a0a0" opacity=".6"/>' + G('M56 30C60 14 74 10 92 12', 12) + '<path d="M56 30C60 14 74 10 92 12" stroke="#d9363e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M84 6L94 12L84 18" stroke="#d9363e" stroke-width="3" fill="none"/>'),
 'vena': S('<path d="M50 86C20 66 10 46 18 30C26 16 44 18 50 30C56 18 74 16 82 30C90 46 80 66 50 86Z" fill="#e8a0a0" opacity=".6"/>' + G('M8 14C26 12 40 16 44 30', 12) + '<path d="M8 14C26 12 40 16 44 30" stroke="#3a6fd9" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M36 24L44 32L48 22" stroke="#3a6fd9" stroke-width="3" fill="none"/>'),
 'globulv': S(''.join(f'<ellipse cx="{x}" cy="{y}" rx="16" ry="14" fill="#d9363e"/><ellipse cx="{x}" cy="{y}" rx="8" ry="6" fill="#b02028"/>' for x, y in [(32, 36), (66, 44), (44, 70)]), '#fde8e8'),
 'globulb': S('<circle cx="50" cy="50" r="26" fill="#f4f1fb" stroke="#b9a8e0" stroke-width="2"/><path d="M40 42C44 34 54 36 52 44C60 44 62 54 54 56C52 64 42 62 44 54C36 54 34 46 40 42Z" fill="#9b7fd0"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="#d9363e" opacity=".5"/>' for x, y in [(16, 20), (84, 24), (18, 82), (84, 80)]), '#fde8e8'),
 'litre': S('<path d="M38 10H62V22C74 28 76 38 76 46V90H24V46C24 38 26 28 38 22Z" fill="#fff" stroke="#999" stroke-width="2"/><path d="M26 50H74V88H26Z" fill="#d9363e" opacity=".75"/><text x="50" y="76" font-size="20" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">1 L</text>'),
 'maneguet': S(f'<path d="M30 0H62L60 100H32Z" fill="{PELL}"/>' + G('M26 34H66V58H26Z', 6) + '<rect x="26" y="34" width="40" height="24" rx="5" fill="#3a6fd9"/><path d="M66 46C78 46 80 60 86 70" stroke="#333" stroke-width="2.5" fill="none"/><circle cx="86" cy="78" r="8" fill="#333"/><circle cx="82" cy="20" r="12" fill="#fff" stroke="#333" stroke-width="2"/><path d="M82 20L88 14" stroke="#d9363e" stroke-width="2"/>'),
 'retina': S('<circle cx="50" cy="50" r="34" fill="#fff" stroke="#999" stroke-width="2"/>' + G('M74 26A34 34 0 0 1 74 74', 10) + '<path d="M74 26A34 34 0 0 1 74 74" stroke="#d9534f" stroke-width="5" fill="none"/><path d="M16 38C10 44 10 56 16 62" stroke="#7fb3d5" stroke-width="5" fill="none"/><path d="M18 44L80 40M18 56L80 60" stroke="#ffd400" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M84 50H98" stroke="#d9a400" stroke-width="3"/>'),
 'caries': S('<path d="M26 28C26 14 74 14 74 28C74 44 70 56 66 80C64 90 58 90 56 80L52 62H48L44 80C42 90 36 90 34 80C30 56 26 44 26 28Z" fill="#fff" stroke="#bbb" stroke-width="2"/>' + RING(56, 30, 9) + '<path d="M52 26C56 22 62 26 60 32C58 36 52 36 52 32Z" fill="#4a3018"/>'),
 'esmalt': S(G('M26 28C26 14 74 14 74 28C74 44 70 56 66 80C64 90 58 90 56 80L52 62H48L44 80C42 90 36 90 34 80C30 56 26 44 26 28Z', 8) + '<path d="M26 28C26 14 74 14 74 28C74 44 70 56 66 80C64 90 58 90 56 80L52 62H48L44 80C42 90 36 90 34 80C30 56 26 44 26 28Z" fill="#fff" stroke="#bbb" stroke-width="2"/><path d="M34 24C40 18 60 18 66 24" stroke="#e0f0ff" stroke-width="3" fill="none"/>'),
 'virus': S('<circle cx="50" cy="50" r="20" fill="#7cb342"/>' + ''.join(f'<path d="M{50+20*math.cos(a):.0f} {50+20*math.sin(a):.0f}L{50+30*math.cos(a):.0f} {50+30*math.sin(a):.0f}" stroke="#558b2f" stroke-width="3"/><circle cx="{50+31*math.cos(a):.0f}" cy="{50+31*math.sin(a):.0f}" r="4" fill="#d9363e"/>' for a in [k * math.pi / 5 for k in range(10)]), '#eef6e8'),
 'bacteri': S(''.join(f'<rect x="{x}" y="{y}" width="34" height="14" rx="7" fill="#9b7fd0" transform="rotate({r} {x+17} {y+7})"/><path d="M{x+34} {y+7}q8 4 12 -2" stroke="#9b7fd0" stroke-width="1.5" fill="none" transform="rotate({r} {x+17} {y+7})"/>' for x, y, r in [(16, 26, -15), (46, 52, 20), (20, 66, 5)]), '#f2eefb'),
 'intesti': S(f'<path d="M28 20H72C78 20 80 26 80 30V74C80 80 74 82 70 82H30C24 82 20 78 20 72V30C20 24 22 20 28 20Z" fill="none" stroke="#d98a8a" stroke-width="9"/>' + G('M34 36H66M34 46C44 50 56 50 66 46M34 58C44 62 56 62 66 58M34 68H66', 6) + '<path d="M34 36H66C70 36 70 46 66 46H34C30 46 30 58 34 58H66C70 58 70 68 66 68H34" stroke="#f0a0a0" stroke-width="5" fill="none"/>'),
 'rony': S(''.join(f'<path d="M{x} 30C{x+d*18} 26 {x+d*24} 46 {x+d*20} 60C{x+d*16} 76 {x} 80 {x-d*2} 68C{x-d*4} 60 {x+d*8} 56 {x+d*4} 48C{x} 40 {x-d*4} 32 {x} 30Z" fill="#a0413c" stroke="#6b2622" stroke-width="2"/>' for x, d in [(34, -1), (66, 1)]) + G('M30 50H40M60 50H70', 6)),
}
# l'ull: iris, pupil·la, parpella, pestanyes
def ull(part):
    b = ''
    if part == 'parpella': b += G('M12 50C30 22 70 22 88 50', 10)
    if part == 'pestanya': b += G('M24 34L18 24M36 28L32 18M50 26V16M64 28L68 18M76 34L82 24', 7)
    b += '<path d="M12 50C30 22 70 22 88 50C70 78 30 78 12 50Z" fill="#fff" stroke="#6b4423" stroke-width="3"/><path d="M24 34L18 24M36 28L32 18M50 26V16M64 28L68 18M76 34L82 24" stroke="#3a2a1a" stroke-width="2.5" stroke-linecap="round"/>'
    if part == 'iris': b += '<circle cx="50" cy="50" r="19" fill="#ffe066"/>'
    b += '<circle cx="50" cy="50" r="15" fill="#3a8fd0"/>'
    if part == 'pupil·la': b += '<circle cx="50" cy="50" r="9" fill="#ffe066"/>'
    b += '<circle cx="50" cy="50" r="6.5" fill="#111"/><circle cx="46" cy="46" r="2" fill="#fff"/>'
    return S(b)
D.update({'u_iris': ull('iris'), 'u_pupilla': ull('pupil·la'), 'u_parpella': ull('parpella'), 'u_pestanya': ull('pestanya')})
# les dents: incisiva, canina, molar
def dents(part):
    xs = [('molar', 14, 16), ('molar', 30, 16), ('canina', 46, 12), ('incisiva', 58, 10), ('incisiva', 68, 10), ('canina', 78, 12)]
    b = '<path d="M6 36C30 24 70 24 94 36V48H6Z" fill="#e88a8a"/>'
    for t, x, w in xs:
        hl = t == part
        if t == 'molar': d = f'M{x} 44H{x+w}V64C{x+w} 70 {x+w-4} 72 {x+w/2} 68C{x+4} 72 {x} 70 {x} 64Z'
        elif t == 'canina': d = f'M{x} 44H{x+w}V62L{x+w/2} 74L{x} 62Z'
        else: d = f'M{x} 44H{x+w}V70H{x}Z'
        if hl: b += G(d, 7)
        b += f'<path d="{d}" fill="#fff" stroke="#bbb" stroke-width="1.5"/>'
    return S(b)
D.update({'d_incisiva': dents('incisiva'), 'd_molar': dents('molar'), 'd_canina': dents('canina')})
