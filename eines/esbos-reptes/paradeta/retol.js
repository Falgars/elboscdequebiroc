/* ESBOSSOS: el rètol «Pau, detectiu» al carretó de la portada (2-1-2027). RETOL(n): 1 a la barana · 2 clavat a la teulada · 3 penjat sota la teulada · 4 dret a terra */
window.RETOL = n => { const svg = document.querySelector('#ent svg'), b = +svg.viewBox.baseVal.height - 564, g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('transform', `translate(0 ${b})`); g.setAttribute('pointer-events', 'none');
  const F = 'font-family="Quicksand" font-weight="700" text-anchor="middle" fill="#3d1a00"', post = (x, y, w, h) => `<path d="M${x - w / 2 + 3} ${y - h / 2}L${x - 8} ${y - h / 2 - 1}L${x + w / 2 - 2} ${y - h / 2 + 1}L${x + w / 2} ${y + h / 2 - 3}L${x + 12} ${y + h / 2}L${x - w / 2} ${y + h / 2 - 1}z" fill="#5c3510" transform="translate(0 3)"/><path d="M${x - w / 2 + 3} ${y - h / 2}L${x - 8} ${y - h / 2 - 1}L${x + w / 2 - 2} ${y - h / 2 + 1}L${x + w / 2} ${y + h / 2 - 3}L${x + 12} ${y + h / 2}L${x - w / 2} ${y + h / 2 - 1}z" fill="#f6cf8f" stroke="#7a4b23" stroke-width="2" stroke-linejoin="round"/>`, c = (x, y, y2) => `<path d="M${x} ${y}V${y2}" stroke="#c99a5e" stroke-width="2.6"/>`;
  const V = {
    1: () => post(290, 450, 124, 25) + `<text x="290" y="456" font-size="17.5" ${F}>Pau, detectiu</text>`,
    2: () => post(291, 341, 132, 27) + `<text x="291" y="347.5" font-size="18.5" ${F}>Pau, detectiu</text>`,
    3: () => c(246, 362, 376) + c(336, 362, 376) + post(291, 384, 116, 22) + `<text x="291" y="389.5" font-size="16.5" ${F}>Pau, detectiu</text>`,
    4: () => `<path d="M224 496V540" stroke="#7a4b23" stroke-width="7"/>` + post(270, 520, 138, 30) + `<text x="270" y="527" font-size="20" ${F}>Pau, detectiu</text>`};
  g.innerHTML = V[n](); svg.insertBefore(g, n === 4 ? null : svg.querySelector('.rt')); };
