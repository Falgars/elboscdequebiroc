# Dibuixos de formes i geometria (provisionals, meus).
G = lambda d, w=10: f'<path d="{d}" fill="none" stroke="#ffe066" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>'
S = lambda body, bg='#fff8e6': f'<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="{bg}"/>' + body + '</svg>'
CUB = '<path d="M24 38L54 30L80 40L50 48Z" fill="#7fb3d5"/><path d="M24 38V74L50 84V48Z" fill="#4f86a8"/><path d="M50 48V84L80 76V40Z" fill="#a8d0ea"/>'
CERC = '<circle cx="50" cy="50" r="34" fill="#cde8f7" stroke="#2c6e99" stroke-width="3"/><circle cx="50" cy="50" r="2.5" fill="#2c6e99"/>'
D = {
 'costat': S(G('M22 78H78', 12) + '<rect x="22" y="22" width="56" height="56" fill="#7fb3d5" stroke="#2c6e99" stroke-width="3"/><path d="M22 78H78" stroke="#d9363e" stroke-width="4"/>'),
 'cub': S(CUB),
 'cara': S(CUB + '<path d="M50 48V84L80 76V40Z" fill="#ffe066" opacity=".9"/>'),
 'aresta': S(CUB + G('M50 48V84', 8) + '<path d="M50 48V84" stroke="#d9363e" stroke-width="3"/>'),
 'cilindre': S('<path d="M28 26V74C28 82 72 82 72 74V26Z" fill="#7fb3d5"/><ellipse cx="50" cy="26" rx="22" ry="8" fill="#a8d0ea" stroke="#2c6e99" stroke-width="2"/><path d="M28 26V74C28 82 72 82 72 74V26" fill="none" stroke="#2c6e99" stroke-width="2"/>'),
 'con': S('<path d="M50 14L74 76C74 84 26 84 26 76Z" fill="#7fb3d5" stroke="#2c6e99" stroke-width="2"/><ellipse cx="50" cy="76" rx="24" ry="8" fill="#a8d0ea" stroke="#2c6e99" stroke-width="2"/>'),
 'esfera': S('<circle cx="50" cy="50" r="34" fill="#7fb3d5" stroke="#2c6e99" stroke-width="2"/><ellipse cx="50" cy="50" rx="34" ry="10" fill="none" stroke="#2c6e99" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="38" cy="36" r="8" fill="#fff" opacity=".5"/>'),
 'angle': S('<path d="M24 76H84M24 76V16" stroke="#2c6e99" stroke-width="4"/>' + G('M24 56H44V76', 6) + '<path d="M24 60H40V76" stroke="#d9363e" stroke-width="2.5" fill="none"/>'),
 'diametre': S(CERC + G('M16 50H84', 8) + '<path d="M16 50H84" stroke="#d9363e" stroke-width="3"/>'),
 'radi': S(CERC + G('M50 50H84', 8) + '<path d="M50 50H84" stroke="#d9363e" stroke-width="3"/>'),
 'perimetre': S(G('M22 22H78V78H22Z', 10) + '<rect x="22" y="22" width="56" height="56" fill="#cde8f7" stroke="#d9363e" stroke-width="4"/>'),
 'area': S('<rect x="22" y="22" width="56" height="56" fill="#ffe066" stroke="#2c6e99" stroke-width="3"/>' + ''.join(f'<path d="M{22+k*14} 22V78M22 {22+k*14}H78" stroke="#c9a400" stroke-width="1"/>' for k in (1, 2, 3))),
}
