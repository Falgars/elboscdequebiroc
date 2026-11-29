// Barra de seccions fixa a baix (Presentació, Vocabulari, Comunicació, Gramàtica, Professional)
{
  const tabs = [
    ['pres', '#ff7a45', 'presentacio.html', 'Presentació', `<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/><path d="M10.5 8v4.5l4-2.25z" fill="currentColor"/>`],
    ['voc', '#f4b400', 'vocabulari.html', 'Vocabulari', `<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>`],
    ['com', '#2fbf71', 'comunicacio.html', 'Comunicació', `<path d="M4 4h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M19 8h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2v3l-4-3h-4"/>`],
    ['gram', '#1fa9d6', 'gramatica.html', 'Gramàtica', `<path d="M3 6h9M3 11h6M3 16h4"/><path d="M12 19l.8-3.2 6-6 2.4 2.4-6 6z"/>`],
    ['prof', '#8a63ff', 'professional.html', 'Professional', `<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>`]
  ];
  const css = `
.tabbar{position:fixed;z-index:50;left:0;right:0;bottom:0;top:auto;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(3px,1.2vw,6px);
  padding:8px clamp(3px,1.2vw,6px) max(8px,env(safe-area-inset-bottom));background:#0b2219;border-top:2px solid #f2c14e;box-shadow:0 -8px 24px rgba(0,0,0,.25);font-family:Quicksand,system-ui,sans-serif}
.tabbar a{display:grid;justify-items:center;align-content:center;gap:4px;min-height:60px;padding:7px 1px 6px;border-radius:14px;
  background:color-mix(in srgb,var(--tc) 30%,#0b2219);border:2px solid var(--tc);color:#fff;text-decoration:none;
  font-size:clamp(8.5px,2.7vw,11px);font-weight:700;line-height:1.1;text-align:center;letter-spacing:-.02em;transition:transform .15s,background .15s}
.tabbar svg{width:25px;height:25px;fill:none;stroke:var(--tc);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tabbar a[aria-current=page]{background:var(--tc);border-color:#f2c14e;box-shadow:0 0 0 2px rgba(242,193,78,.35),0 4px 0 rgba(0,0,0,.35);transform:translateY(-3px)}
.tabbar a[aria-current=page] svg{stroke:#fff}
.tabbar a:active{transform:scale(.95)}
.tabbar a:focus-visible{outline:3px solid #fff;outline-offset:1px}
body.has-tabbar{padding-bottom:calc(86px + env(safe-area-inset-bottom))}
body.has-tabbar .install{bottom:calc(92px + env(safe-area-inset-bottom))}
@media(min-width:700px){.tabbar{left:50%;right:auto;transform:translateX(-50%);width:min(640px,100%);bottom:12px;border:2px solid #f2c14e;border-radius:22px;padding:6px}
  .tabbar a{font-size:13px}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const here = document.body.dataset.tab;
  const nav = document.createElement('div');
  nav.className = 'tabbar'; nav.setAttribute('role', 'navigation'); nav.setAttribute('aria-label', 'Seccions');
  nav.innerHTML = tabs.map(([id, col, href, label, ico]) =>
    `<a href="${href}" style="--tc:${col}"${id === here ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ico}</svg>${label}</a>`).join('');
  document.body.appendChild(nav);
  document.body.classList.add('has-tabbar');
}
