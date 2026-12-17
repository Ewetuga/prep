// Inline SVG diagrams used as sample question images (data URIs, no external assets).
const wrap = (body, w = 320, h = 200) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="Arial,sans-serif" font-size="14"><rect width="${w}" height="${h}" fill="#F5F8FF"/>${body}</svg>`
  )}`;

export const triangleDiagram = wrap(`
  <polygon points="50,160 250,160 50,40" fill="#EAF1FF" stroke="#101D3A" stroke-width="2"/>
  <rect x="50" y="144" width="16" height="16" fill="none" stroke="#101D3A"/>
  <text x="28" y="105" fill="#172033">3 cm</text>
  <text x="130" y="182" fill="#172033">4 cm</text>
  <text x="165" y="92" fill="#2563EB" font-weight="bold">x cm</text>`);

export const velocityGraph = wrap(`
  <line x1="50" y1="170" x2="50" y2="20" stroke="#172033" stroke-width="2"/>
  <line x1="50" y1="170" x2="300" y2="170" stroke="#172033" stroke-width="2"/>
  <polyline points="50,170 130,70 250,70" fill="none" stroke="#2563EB" stroke-width="3"/>
  <line x1="130" y1="70" x2="130" y2="170" stroke="#64748B" stroke-dasharray="4"/>
  <text x="8" y="75" fill="#172033">20</text><text x="124" y="188" fill="#172033">4</text>
  <text x="8" y="30" fill="#172033">v (m/s)</text><text x="262" y="188" fill="#172033">t (s)</text>`);

export const diagrams = { triangle: triangleDiagram, velocity: velocityGraph };
