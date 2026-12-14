// Luz, desenfoque y ambiente (estilo «cine»): se usa dentro de las tomas.
// LZ_DEFS va una vez por cuadro (lo pone lzPost). Todo es suave: nada parpadea.
const LZ_DEFS = '<defs>' + [3, 6, 10, 16].map((d) => `<filter id="lzB${d}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${d}"/></filter>`).join('') +
  [['W', '#ffcf80'], ['C', '#9ab8ff'], ['P', '#e0a0ff'], ['F', '#ff9a40']].map(([k, c]) => `<radialGradient id="lzG${k}"><stop offset="0" stop-color="${c}" stop-opacity="1"/><stop offset=".45" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('') +
  '<radialGradient id="lzVig" cx="50%" cy="46%" r="72%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient>' +
  '<linearGradient id="lzCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd890" stop-opacity=".55"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></linearGradient></defs>';
// desenfoque (fondo lejano o cosas muy cerca de la cámara)
const blurG = (s, d = 6) => `<g filter="url(#lzB${d})">${s}</g>`;
// lglow: brillo de luz (velas, faroles, sol, reflectores): se suma a lo de abajo
const lglow = (x, y, r, c = 'W', k = 0.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#lzG${c})" opacity="${k.toFixed(2)}" style="mix-blend-mode:screen"/>`;
// cono de luz de lámpara (de arriba hacia abajo)
const cone = (x, y, w0, w1, hgt, k = 0.7) => `<path d="M ${x - w0} ${y} L ${x + w0} ${y} L ${x + w1} ${y + hgt} L ${x - w1} ${y + hgt} Z" fill="url(#lzCone)" opacity="${k.toFixed(2)}" style="mix-blend-mode:screen"/>`;
// filtro de color de toda la escena (multiplica: oscurece y tiñe) y esquinas oscuras
const grade = (col, k) => `<rect x="-200" y="-200" width="1480" height="2320" fill="${col}" opacity="${k.toFixed(2)}" style="mix-blend-mode:multiply"/>`;
const warmth = (col, k) => `<rect x="-200" y="-200" width="1480" height="2320" fill="${col}" opacity="${k.toFixed(2)}" style="mix-blend-mode:soft-light"/>`;
const vignette = (k = 0.5) => `<rect x="0" y="0" width="1080" height="1920" fill="url(#lzVig)" opacity="${k.toFixed(2)}"/>`;
// capa final de la toma (fuera de la cámara): tono de color + esquinas oscuras
const lzPost = (op = {}) => LZ_DEFS + (op.grade ? grade(op.grade[0], op.grade[1]) : '') + (op.warm ? warmth(op.warm[0], op.warm[1]) : '') + vignette(op.vig ?? 0.45);
