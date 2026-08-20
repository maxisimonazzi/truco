/*! card-art.js - Naipes espanoles (baraja de 40 cartas) dibujados como SVG inline.
 *  Autocontenido, sin dependencias ni recursos externos; solo construye strings.
 *  API: CardArt.face(num, palo) | CardArt.back(variant) | CardArt.pip(palo, size) | CardArt.matches(points, opts)
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------- paleta
  const K = '#2a2118', CREAM = '#fbf6ea', RED = '#c0392b', GOLD = '#f0b43a', BLUE = '#2f5d9e',
    GREEN = '#3f7d35', SKIN = '#f3d3b3', WHITE = '#f8f3e6', DARK = '#3a2a1e';
  const INK = { espada: '#1f4e8c', basto: '#2d6a2f', oro: '#b5650f', copa: '#b3261e' };
  const BREAKS = { oro: 0, copa: 1, espada: 2, basto: 3 };
  const NUMS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];
  const PALOS = ['espada', 'basto', 'oro', 'copa'];
  const FIT = 'width="100%" height="100%" preserveAspectRatio="xMidYMid meet"';

  // ids unicos por string SVG (muchas cartas inline en el mismo documento)
  let seq = 0;
  const salt = Math.floor(Math.random() * 1296).toString(36);
  const uid = () => 'ca' + salt + '_' + (++seq).toString(36) + '-';
  const f = v => Math.round(v * 10) / 10;
  const svg = (vb, attrs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${attrs}>${body}</svg>`;

  function norm(palo) {
    let s = String(palo == null ? '' : palo).trim().toLowerCase();
    if (s.endsWith('s')) s = s.slice(0, -1);
    if (!INK[s]) throw new Error('CardArt: palo desconocido "' + palo + '"');
    return s;
  }

  // ---------------------------------------------------------------- utilidades geometricas
  function star(n, ro, ri, rot) {
    let d = '';
    for (let i = 0; i < 2 * n; i++) {
      const a = Math.PI * i / n + (rot || 0) - Math.PI / 2, r = i % 2 ? ri : ro;
      d += (i ? 'L' : 'M') + f(Math.cos(a) * r) + ',' + f(Math.sin(a) * r);
    }
    return d + 'Z';
  }
  function ring(n, rx, ry, rad) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n;
      s += `<circle cx="${f(Math.cos(a) * rx)}" cy="${f(Math.sin(a) * ry)}" r="${rad}"/>`;
    }
    return s;
  }
  function rays(n, r0, rA, rB, sy) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, c = Math.cos(a), s = Math.sin(a) * sy, r = i % 2 ? rB : rA;
      d += `M${f(100 + c * r0)},${f(150 + s * r0)}L${f(100 + c * r)},${f(150 + s * r)}`;
    }
    return d;
  }

  // ---------------------------------------------------------------- simbolos de palo (centrados en 0,0)
  const SYM = {
    // moneda de oro: canto rojo, anillo y roseta central (radio 45)
    oro: () => `<circle r="45" fill="${RED}" stroke="${K}" stroke-width="2"/><g fill="#f7d67e">${ring(16, 41.6, 41.6, 1.6)}</g>` +
      `<circle r="38" fill="#f5c542" stroke="#8a4b08" stroke-width="1.4"/><circle r="30.5" fill="none" stroke="#d9891c" stroke-width="3"/>` +
      `<path d="${star(8, 27, 12)}" fill="#e8892a" stroke="#8a3b08" stroke-width="1.3" stroke-linejoin="round"/>` +
      `<path d="${star(8, 15, 7, Math.PI / 8)}" fill="#f7d67e" stroke="#8a3b08" stroke-width="1" stroke-linejoin="round"/>` +
      `<circle r="6.5" fill="${RED}" stroke="#6d1a14" stroke-width="1.2"/><circle r="2.5" fill="#f9dc7a"/>` +
      `<path d="M-32.4,-11.8A34.5,34.5 0 0 1 -17.3,-29.9" fill="none" stroke="#fff4c9" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`,

    // copa / caliz dorado con banda roja (alto ~100)
    copa: () => `<g stroke="${K}" stroke-width="1.6" stroke-linejoin="round">` +
      `<path d="M-26,47C-24,37 -10,33 -5,28H5C10,33 24,37 26,47Z" fill="${GOLD}"/>` +
      `<ellipse cy="47" rx="27" ry="5" fill="${RED}"/>` +
      `<path d="M-5,2H5V29H-5Z" fill="${GOLD}"/><ellipse cy="15" rx="11" ry="5.5" fill="${RED}"/>` +
      `<path d="M-31,-40C-31,-14 -18,1 -6,4H6C18,1 31,-14 31,-40Z" fill="${GOLD}"/>` +
      `<path d="M-30.2,-29C-12,-23 12,-23 30.2,-29L27.8,-19.5C12,-13.5 -12,-13.5 -27.8,-19.5Z" fill="${RED}"/>` +
      `<ellipse cy="-40" rx="31" ry="7.5" fill="${GOLD}"/><ellipse cy="-40.5" rx="25" ry="4.6" fill="#6e1a12"/>` +
      `<circle cy="-6" r="4" fill="${BLUE}"/></g>` +
      `<path d="M-24,-32C-24,-20 -18,-10 -11,-4" fill="none" stroke="#fff3c4" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,

    // espada recta: hoja acerada azul, gavilanes dorados, empunadura roja (y -100..97)
    espada: () => `<path d="M0,-100L-7,-84V42H0Z" fill="#bdd1ea"/><path d="M0,-100L7,-84V42H0Z" fill="#4f78b0"/>` +
      `<path d="M0,-100L7,-84V42H-7V-84Z" fill="none" stroke="#1b2c48" stroke-width="1.6" stroke-linejoin="round"/>` +
      `<path d="M0,-80V36" stroke="#2e4c7a" stroke-width="1.2"/>` +
      `<g stroke="${K}" stroke-width="1.5"><path d="M-5,50H5V82H-5Z" fill="${RED}"/>` +
      `<path d="M-5,57L5,61M-5,65L5,69M-5,73L5,77" stroke="${GOLD}" stroke-width="1.8"/>` +
      `<rect x="-22" y="41" width="44" height="9" rx="4.5" fill="${GOLD}"/>` +
      `<circle cx="-23" cy="45.5" r="5" fill="${RED}"/><circle cx="23" cy="45.5" r="5" fill="${RED}"/><circle cy="45.5" r="4" fill="${RED}"/>` +
      `<circle cy="89" r="8" fill="${GOLD}"/><circle cy="89" r="3" fill="${RED}"/></g>`,

    // basto: garrote de madera nudoso con brotes verdes, grueso arriba (y -99..100)
    basto: () => {
      let st = '', en = '';
      for (const [m, y, w] of [[-1, -58, 16], [1, -22, 13.5], [-1, 16, 10.5], [1, 52, 9]]) {
        const ex = f(m * (w + 11)), ey = y - 12;
        st += `<path d="M${f(m * (w - 3))},${y - 6}L${f(m * (w + 8))},${y - 15.5}L${f(m * (w + 14))},${y - 8.5}L${f(m * (w - 3))},${y + 6}Z"/>`;
        en += `<ellipse cx="${ex}" cy="${ey}" rx="3" ry="4.6" transform="rotate(${m * -40} ${ex} ${ey})"/>`;
      }
      const leaf = (x, y, r) => `<path d="M0,0Q5,-8 0,-17Q-5,-8 0,0Z" transform="translate(${x} ${y}) rotate(${r})"/>`;
      return `<g stroke="${K}" stroke-width="1.5" stroke-linejoin="round">` +
        `<g fill="#4f8a35" stroke-width="1.1">${leaf(2, -97, 14)}${leaf(5, -95, 58)}${leaf(-3, -97, -40)}</g>` +
        `<g fill="#9a6734">${st}</g><g fill="#ecd39c">${en}</g>` +
        `<path d="M-7,97C-8,72 -9,44 -10.5,16C-11.5,-2 -14,-12 -13.5,-26C-13,-42 -16.5,-54 -16.5,-70C-16.5,-88 -10,-99 0,-99C10,-99 16.5,-88 16.5,-70C16.5,-56 13.5,-46 13.5,-32C13.5,-14 11.5,-2 10.5,16C9,44 8,72 7,97Z" fill="#9a6734"/>` +
        `<ellipse cy="97" rx="7" ry="2.8" fill="#ecd39c"/></g>` +
        `<path d="M-3.5,90C-5,60 -6.5,30 -7.5,0C-8.5,-24 -11,-40 -11,-64C-11,-80 -8,-90 -3,-94" fill="none" stroke="#cf9f62" stroke-width="3" stroke-linecap="round"/>` +
        `<path d="M6,-82q4,10 2,22M-3,-40q-3,10 0,20M5,6q3,12 1,24M-3,50q-2,10 0,18M3,74q2,8 0,14" fill="none" stroke="#5e3a17" stroke-width="1.3" stroke-linecap="round"/>`;
    }
  };

  // ---------------------------------------------------------------- disposicion de pintas (2..7)
  // oros y copas: columnas [x, y] + escala
  const ROUND = {
    2: [.86, [[100, 88], [100, 212]]],
    3: [.72, [[100, 70], [100, 150], [100, 230]]],
    4: [.72, [[62, 90], [138, 90], [62, 210], [138, 210]]],
    5: [.66, [[60, 86], [140, 86], [100, 150], [60, 214], [140, 214]]],
    6: [.6, [[65, 80], [135, 80], [65, 150], [135, 150], [65, 220], [135, 220]]],
    7: [.54, [[60, 74], [140, 74], [100, 112], [60, 150], [140, 150], [60, 226], [140, 226]]]
  };
  // espadas y bastos: enrejado cruzado [x, y, rot, escala]; +180 = empunadura arriba
  const lat = (xs, a, s, fS, fB) => xs.map((d, i) => [100 + d, 150, a + 180 * fS[i], s])
    .concat(xs.map((d, i) => [100 + d, 150, -a + 180 * fB[i], s]));
  const X3 = s => lat([-45, 0, 45], 14, s, [0, 0, 0], [1, 1, 1]);
  const LONG = {
    2: [[88, 150, 22, .95], [112, 150, -22, .95]],
    3: [[84, 154, 22, .9], [116, 154, -22, .9], [100, 134, 0, .9]],
    4: lat([-26, 26], 24, .9, [0, 1], [1, 0]),
    5: lat([-28, 28], 24, .86, [0, 1], [1, 0]).concat([[100, 142, 0, .86]]),
    6: X3(.78),
    7: X3(.76).concat([[100, 166, 0, .76]])
  };

  function pips(P, n, palo) {
    const u = (x, y, r, s) => `<use href="#${P}s" transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"/>`;
    if (palo === 'oro' || palo === 'copa') {
      const L = ROUND[n];
      return L[1].map(p => u(p[0], p[1] + (palo === 'copa' ? -2 : 0), 0, L[0])).join('');
    }
    return LONG[n].map(p => u(p[0], p[1], p[2], p[3])).join('');
  }

  // ---------------------------------------------------------------- ases
  function laurel(ax, ay, cx, cy, ex, ey) {
    let leaves = '';
    for (let i = 1; i <= 8; i++) {
      const t = i / 9, u = 1 - t;
      const x = u * u * ax + 2 * u * t * cx + t * t * ex, y = u * u * ay + 2 * u * t * cy + t * t * ey;
      const dx = 2 * u * (cx - ax) + 2 * t * (ex - cx), dy = 2 * u * (cy - ay) + 2 * t * (ey - cy);
      const L = Math.hypot(dx, dy), s = i % 2 ? 1 : -1;
      const lx = f(x - dy / L * s * 4.5), ly = f(y + dx / L * s * 4.5);
      leaves += `<ellipse cx="${lx}" cy="${ly}" rx="7" ry="2.8" transform="rotate(${f(Math.atan2(dy, dx) * 180 / Math.PI + s * 32)} ${lx} ${ly})"/>`;
    }
    return `<path d="M${ax},${ay}Q${cx},${cy} ${ex},${ey}" fill="none" stroke="#6b4a22" stroke-width="1.6"/>` +
      `<g fill="#4f8a35" stroke="${K}" stroke-width=".8">${leaves}</g>`;
  }
  function banner(y) {
    const Y = v => f(y + v);
    return `<g stroke="${K}" stroke-width="1.3" stroke-linejoin="round">` +
      `<path d="M60,${Y(3)}L36,${Y(5)}L45,${Y(12)}L36,${Y(20)}L62,${Y(19)}Z" fill="#8e1f17"/>` +
      `<path d="M140,${Y(3)}L164,${Y(5)}L155,${Y(12)}L164,${Y(20)}L138,${Y(19)}Z" fill="#8e1f17"/>` +
      `<path d="M52,${Y(0)}C78,${Y(-10)} 122,${Y(-10)} 148,${Y(0)}V${Y(16)}C122,${Y(6)} 78,${Y(6)} 52,${Y(16)}Z" fill="${RED}"/></g>` +
      `<path d="M55,${Y(3.5)}C80,${Y(-6)} 120,${Y(-6)} 145,${Y(3.5)}M55,${Y(12.5)}C80,${Y(3)} 120,${Y(3)} 145,${Y(12.5)}" fill="none" stroke="${GOLD}" stroke-width="1.1"/>`;
  }
  function ace(P, palo) {
    const u = t => `<use href="#${P}s" transform="${t}"/>`;
    if (palo === 'oro') {
      return `<g transform="translate(100 150)" fill="none" stroke="#d6a246"><circle r="65" stroke-width="1.3"/><circle r="77" stroke-width=".7"/>` +
        `<g fill="#d6a246" stroke="none">${ring(36, 71, 71, 1.7)}</g></g>` + u('translate(100 150) scale(1.3)');
    }
    if (palo === 'copa') return u('translate(100 147) scale(1.55)');
    const glow = `<ellipse cx="100" cy="150" rx="80" ry="126" fill="url(#${P}h)"/>` +
      `<path d="${rays(40, 34, 84, 64, 1.42)}" stroke="#d9b25a" stroke-width="1.1" opacity=".55"/>`;
    const wreath = laurel(96, 238, 34, 216, 56, 128) + laurel(104, 238, 166, 216, 144, 128);
    if (palo === 'espada') return glow + wreath + u('translate(100 146) scale(1.24 1.12)') + banner(86);
    return glow + wreath + u('translate(100 150) scale(1.15)') + banner(98);
  }

  // ---------------------------------------------------------------- figuras (sota, caballo, rey)
  const FIG = {
    oro: { a: '#b8322a', b: GOLD, c: BLUE, hair: '#6b3f1f', horse: '#efe8d8', shade: '#cdc2ac', mane: '#a2937a' },
    copa: { a: BLUE, b: RED, c: GOLD, hair: '#3b2616', horse: '#9a6a3f', shade: '#76502f', mane: '#33210f' },
    espada: { a: '#e3a92f', b: BLUE, c: RED, hair: '#8a5a2b', horse: '#6a5140', shade: '#4d3a2d', mane: '#1f1712' },
    basto: { a: GREEN, b: GOLD, c: RED, hair: '#4a2f1a', horse: '#e6dcc6', shade: '#c2b69c', mane: '#8a7a60' }
  };
  // como sostiene cada figura su palo: [transform del simbolo, mano x, mano y, brazo]
  const HOLD = {
    sota: {
      espada: ['translate(138 150) rotate(8) scale(.62) translate(0 -66)', 138, 150, 'M119,102C130,116 134,132 137,147'],
      basto: ['translate(138 154) rotate(10) scale(.6) translate(0 -80)', 138, 154, 'M119,102C130,118 134,134 137,151'],
      copa: ['translate(141 104) scale(.5)', 141, 112, 'M119,102Q126,126 139,114'],
      oro: ['translate(142 108) scale(.52)', 131, 124, 'M119,102Q122,126 130,124']
    },
    caballo: {
      espada: ['translate(136 122) rotate(15) scale(.5) translate(0 -66)', 136, 122, 'M117,124Q128,134 135,124'],
      basto: ['translate(137 126) rotate(18) scale(.5) translate(0 -80)', 137, 126, 'M117,124Q128,136 136,128'],
      copa: ['translate(140 96) scale(.46)', 140, 103, 'M117,124Q134,128 139,106'],
      oro: ['translate(142 100) scale(.48)', 133, 114, 'M117,124Q127,126 132,116']
    },
    rey: {
      espada: ['translate(138 152) scale(.62) translate(0 -66)', 138, 152, 'M120,104Q132,128 137,149'],
      basto: ['translate(138 156) rotate(-4) scale(.6) translate(0 -80)', 138, 156, 'M120,104Q132,130 137,153'],
      copa: ['translate(140 108) scale(.52)', 140, 116, 'M120,104Q128,130 139,118'],
      oro: ['translate(141 114) scale(.54)', 131, 130, 'M120,104Q123,130 130,130']
    }
  };
  const limb = (d, col, w) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 2.8}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="4.8" fill="${SKIN}" stroke="${K}" stroke-width="1.2"/>`;
  const shadow = rx => `<ellipse cx="100" cy="251" rx="${rx}" ry="4.5" fill="#000" opacity=".13"/>`;
  function features(x, y, mouth) {
    return `<g fill="${K}"><circle cx="${f(x - 4.2)}" cy="${y}" r="1.3"/><circle cx="${f(x + 4.2)}" cy="${y}" r="1.3"/></g>` +
      `<path d="M${x - 7},${y - 4}Q${f(x - 4.5)},${f(y - 5.5)} ${x - 2},${f(y - 4.2)}M${x + 2},${f(y - 4.2)}Q${f(x + 4.5)},${f(y - 5.5)} ${x + 7},${y - 4}" fill="none" stroke="${K}" stroke-width=".8"/>` +
      `<path d="M${x},${y + 1}L${f(x - 1.6)},${f(y + 5.5)}H${x + 1}" fill="none" stroke="#a0694c" stroke-width="1" stroke-linejoin="round"/>` +
      `<g fill="#e0806c" opacity=".4"><circle cx="${f(x - 6.5)}" cy="${y + 5}" r="2.6"/><circle cx="${f(x + 6.5)}" cy="${y + 5}" r="2.6"/></g>` +
      (mouth ? `<path d="M${f(x - 2.5)},${f(y + 8.5)}Q${x},${f(y + 10.2)} ${f(x + 2.5)},${f(y + 8.5)}" fill="none" stroke="#8a3b2e" stroke-width="1.1" stroke-linecap="round"/>` : '');
  }
  function held(P, kind, palo, c) {
    const h = HOLD[kind][palo];
    return limb(h[3], c.b, kind === 'rey' ? 11 : 9.5) + `<use href="#${P}s" transform="${h[0]}"/>` + hand(h[1], h[2]);
  }
  const G = `<g stroke="${K}" stroke-width="1.4" stroke-linejoin="round">`;

  function sota(P, palo) {
    const c = FIG[palo];
    return shadow(34) + G +
      `<path d="M83,97C64,122 56,168 58,212L97,204L99,106Z" fill="${c.c}"/>` +
      `<path d="M88,176L87,239H97L99,176ZM101,176L103,239H113L112,176Z" fill="${c.b}"/>` +
      `<path d="M79,247C79,240 86,238 97,239V247ZM103,239C114,238 121,240 121,247H103Z" fill="${DARK}"/>` +
      `<path d="M86,76C83,57 117,57 114,76L116,91L106,87H94L84,91Z" fill="${c.hair}"/>` +
      `<path d="M95,84H105V97H95Z" fill="${SKIN}"/>` +
      `<path d="M81,97H119L128,179C110,185 90,185 72,179Z" fill="${c.a}"/>` +
      `<path d="M72,179C90,185 110,185 128,179L129,187C110,193 90,193 71,187Z" fill="${c.b}"/>` +
      `<path d="M77,134H123L124,142H76Z" fill="${DARK}"/><rect x="96" y="132" width="8" height="12" rx="1.5" fill="${c.b}"/>` +
      `<ellipse cx="100" cy="97" rx="16" ry="5" fill="${WHITE}"/>` +
      `<ellipse cx="100" cy="74" rx="11.5" ry="13.5" fill="${SKIN}"/>` +
      `<path d="M86,58C74,46 66,42 60,42C68,50 76,57 85,63Z" fill="${WHITE}"/>` +
      `<path d="M84,63C84,50 116,50 116,63Z" fill="${c.c}"/><ellipse cx="100" cy="63" rx="19" ry="4.5" fill="${c.c}"/></g>` +
      `<g fill="${c.b}" stroke="${K}" stroke-width=".8"><circle cx="100" cy="110" r="2.2"/><circle cx="100" cy="122" r="2.2"/></g>` +
      features(100, 75, true) + limb('M81,102Q70,122 80,137', c.b, 9.5) + hand(81, 139) + held(P, 'sota', palo, c);
  }

  function caballo(P, palo) {
    const c = FIG[palo];
    const hoof = (x, y) => `<path d="M${x - 5},${y - 3}H${x + 5}L${x + 6},${y + 3}H${x - 6}Z"/>`;
    return shadow(58) +
      `<path d="M147,174C168,180 172,214 160,240C155,222 151,204 141,190Z" fill="${c.mane}" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/>` +
      limb('M86,204L90,228L88,245', c.shade, 8) + limb('M138,202L147,225L143,245', c.shade, 8) +
      limb('M72,200L57,217L64,232', c.horse, 9) + limb('M122,206L127,228L123,245', c.horse, 9) +
      `<g fill="${DARK}" stroke="${K}" stroke-width="1">${hoof(88, 247)}${hoof(143, 247)}${hoof(123, 247)}` +
      `<ellipse cx="65" cy="235" rx="5.5" ry="4" transform="rotate(-30 65 235)"/></g>` + G +
      `<path d="M60,116C72,110 86,122 92,136C97,150 102,160 112,162C128,158 144,160 150,172C158,186 154,204 140,208C118,213 94,213 76,207C62,202 56,188 60,176C64,162 64,150 62,140Z" fill="${c.horse}"/>` +
      `<path d="M56,112C70,104 88,116 95,132C99,144 104,154 114,160L107,165C100,158 94,148 90,138C84,124 72,114 60,118Z" fill="${c.mane}"/>` +
      `<path d="M56,116L57,103L65,113Z" fill="${c.horse}"/>` +
      `<path d="M56,113C66,115 72,125 70,134C64,146 54,156 46,162C40,166 32,162 33,155C35,146 44,128 54,114Z" fill="${c.horse}"/>` +
      `<path d="M84,160H132C134,178 132,194 128,206H90C86,192 83,176 84,160Z" fill="${c.c}"/>` +
      `<path d="M87,196H130L128,206H90Z" fill="${c.b}"/></g>` +
      `<circle cx="57" cy="127" r="1.8" fill="${K}"/><circle cx="37.5" cy="156" r="1.3" fill="${K}"/>` +
      `<path d="M38,152L52,140L60,120M46,152Q70,160 92,146" fill="none" stroke="${DARK}" stroke-width="1.4"/>` +
      limb('M108,160L98,184L103,203', c.b, 11) + G +
      `<path d="M95,199H110L112,211H92Z" fill="${DARK}"/>` +
      `<path d="M94,116H118L122,164H90Z" fill="${c.a}"/><path d="M91.5,146H120.5L121,152H91Z" fill="${DARK}"/>` +
      `<path d="M94,97C92,80 120,80 118,97L120,110H92Z" fill="${c.hair}"/>` +
      `<path d="M101,104H111V117H101Z" fill="${SKIN}"/><ellipse cx="106" cy="117" rx="13" ry="4" fill="${WHITE}"/>` +
      `<ellipse cx="106" cy="97" rx="10.5" ry="12.5" fill="${SKIN}"/>` +
      `<path d="M94,82C82,70 76,66 70,66C78,74 86,80 92,86Z" fill="${WHITE}"/>` +
      `<path d="M92,86C92,73 120,73 120,86Z" fill="${c.c}"/><ellipse cx="106" cy="86" rx="18" ry="4" fill="${c.c}"/></g>` +
      features(106, 98, true) + limb('M96,122Q86,138 92,146', c.b, 9) + hand(92, 147) + held(P, 'caballo', palo, c);
  }

  function rey(P, palo) {
    const c = FIG[palo];
    const spots = [[100, 114], [100, 136], [100, 160], [100, 184], [100, 208], [100, 228], [78, 240], [90, 240], [110, 240], [122, 240], [88, 99], [112, 99]];
    return shadow(52) + G +
      `<path d="M78,96C60,140 50,200 46,248H154C150,200 140,140 122,96Z" fill="${c.c}"/>` +
      `<ellipse cx="88" cy="250" rx="8" ry="4" fill="${DARK}"/><ellipse cx="112" cy="250" rx="8" ry="4" fill="${DARK}"/>` +
      `<path d="M84,98H116C122,150 128,200 132,246H68C72,200 78,150 84,98Z" fill="${c.a}"/>` +
      `<path d="M96,100H104L106,246H94Z" fill="${WHITE}"/><path d="M68,237H132L133,247H67Z" fill="${WHITE}"/>` +
      `<path d="M80,140H120L121,148H79Z" fill="${c.b}"/>` +
      `<path d="M86,72C83,52 117,52 114,72L118,100H82Z" fill="${c.hair}"/>` +
      `<path d="M95,84H105V98H95Z" fill="${SKIN}"/>` +
      `<path d="M74,100C86,112 114,112 126,100L120,91C110,97 90,97 80,91Z" fill="${WHITE}"/>` +
      `<ellipse cx="100" cy="72" rx="12" ry="14" fill="${SKIN}"/>` +
      `<path d="M88,78C88,95 95,104 100,104C105,104 112,95 112,78C108,86 92,86 88,78Z" fill="${c.hair}"/>` +
      `<path d="M85,60L84,42L92,51L100,38L108,51L116,42L115,60Z" fill="${GOLD}"/>` +
      `<path d="M84.5,55H115.5V61H84.5Z" fill="#d9962a"/></g>` +
      `<g fill="${K}">${spots.map(p => `<path d="M${p[0]},${p[1]}l-1.6,3.4h3.2Z"/>`).join('')}</g>` +
      `<g stroke="${K}" stroke-width="1"><circle cx="100" cy="58" r="2.2" fill="${RED}"/><circle cx="91" cy="58" r="1.7" fill="${BLUE}"/><circle cx="109" cy="58" r="1.7" fill="${BLUE}"/>` +
      `<circle cx="84" cy="41" r="2.3" fill="${GOLD}"/><circle cx="100" cy="37" r="2.3" fill="${GOLD}"/><circle cx="116" cy="41" r="2.3" fill="${GOLD}"/></g>` +
      features(100, 72, false) +
      `<path d="M93,85C96,82 99,83 100,84.5C101,83 104,82 107,85C104,86.5 101,86.5 100,85.8C99,86.5 96,86.5 93,85Z" fill="${c.hair}" stroke="${K}" stroke-width=".6"/>` +
      limb('M81,104Q70,128 84,146', c.b, 11) + hand(86, 147) + held(P, 'rey', palo, c);
  }

  // ---------------------------------------------------------------- carta
  function frame(palo) {
    const n = BREAKS[palo];
    let gaps = '';
    for (let i = 0; i < n; i++) {
      const x = f(100 + (i - (n - 1) / 2) * 24 - 6);
      gaps += `<rect x="${x}" y="7" width="12" height="6"/><rect x="${x}" y="287" width="12" height="6"/>`;
    }
    return `<rect x="1" y="1" width="198" height="298" rx="14" fill="${CREAM}" stroke="#7d6b52" stroke-width="1.6"/>` +
      `<rect x="10" y="10" width="180" height="280" rx="7" fill="none" stroke="${INK[palo]}" stroke-width="2"/>` +
      (gaps ? `<g fill="${CREAM}">${gaps}</g>` : '');
  }
  function indices(num, palo) {
    const two = num > 9;
    return `<g font-family="Georgia,'Times New Roman',serif" font-size="${two ? 30 : 35}" font-weight="700" text-anchor="middle" fill="${INK[palo]}" style="font-variant-numeric:lining-nums"${two ? ' letter-spacing="-1.5"' : ''}>` +
      `<text x="${two ? 31 : 30}" y="46">${num}</text><text x="${two ? 31 : 30}" y="46" transform="rotate(180 100 150)">${num}</text></g>`;
  }

  function face(num, palo, deluxe=false) {
    const n = parseInt(num, 10);
    if (NUMS.indexOf(n) < 0) throw new Error('CardArt: numero invalido "' + num + '"');
    palo = norm(palo);
    const P = uid();
    let defs = `<g id="${P}s">${SYM[palo]()}</g>`, body;
    if (n === 1) {
      if (palo === 'espada' || palo === 'basto') {
        defs += `<radialGradient id="${P}h"><stop offset="0" stop-color="#fff3c8"/><stop offset=".55" stop-color="#f6df9c" stop-opacity=".6"/><stop offset="1" stop-color="#f6df9c" stop-opacity="0"/></radialGradient>`;
      }
      body = ace(P, palo);
    } else if (n <= 7) body = pips(P, n, palo);
    else body = (n === 10 ? sota : n === 11 ? caballo : rey)(P, palo);
    const relief=deluxe?'<rect x="3" y="3" width="194" height="294" rx="12" fill="none" stroke="#bd8129" stroke-width="4"/><path d="M16 50V16H48M184 250v34h-32M184 50V16h-32M16 250v34h32" fill="none" stroke="#cc9035" stroke-width="2"/>':'';
    const picture=svg('0 0 200 300', `${FIT} role="img" aria-label="${n} de ${palo}s"`,
      `<defs>${defs}</defs>${frame(palo)}${relief}${body}${indices(n, palo)}`);
    return deluxe?picture.replaceAll(CREAM,'#fff0cf').replaceAll(RED,'#aa2441').replaceAll(BLUE,'#224574'):picture;
  }

  // ---------------------------------------------------------------- dorso
  const BACK = {
    red: { bg: '#8c1c1c', ln: '#b9443c', dot: '#f1d9b0', gold: '#e2b85c' },
    blue: { bg: '#1c3668', ln: '#3d64a8', dot: '#dfe7f5', gold: '#e2b85c' },
    cerro: { bg: '#52305f', ln:'#956090',dot:'#ffcf76',gold:'#ffe6a1' },
    litoral: { bg:'#164654',ln:'#288889',dot:'#ffe7a2',gold:'#fff0bf' }
  };
  function back(variant) {
    const v = Object.hasOwn(BACK,variant)?BACK[variant]:BACK.red, P = uid();
    const dia = (x, y, r) => `<path d="M${x},${y - r}L${x + r},${y}L${x},${y + r}L${x - r},${y}Z"/>`;
    return svg('0 0 200 300', `${FIT} role="img" aria-label="Dorso"`,
      `<defs><pattern id="${P}l" width="12" height="12" patternUnits="userSpaceOnUse" x="4" y="0">` +
      `<rect width="12" height="12" fill="${v.bg}"/><path d="M0,0L12,12M12,0L0,12" stroke="${v.ln}" stroke-width="1.2"/>` +
      `<g fill="${v.dot}"><circle cx="6" r="1.3"/><circle cy="6" r="1.3"/><circle cx="12" cy="6" r="1.3"/><circle cx="6" cy="12" r="1.3"/></g></pattern></defs>` +
      `<rect x="1" y="1" width="198" height="298" rx="14" fill="${CREAM}" stroke="#7d6b52" stroke-width="1.6"/>` +
      `<rect x="8" y="8" width="184" height="284" rx="9" fill="${v.bg}"/>` +
      `<rect x="14" y="14" width="172" height="272" rx="4" fill="url(#${P}l)" stroke="${v.gold}" stroke-width="1.6"/>` +
      `<rect x="18.5" y="18.5" width="163" height="263" rx="2" fill="none" stroke="${v.gold}" stroke-width=".7"/>` +
      `<g fill="${v.gold}" stroke="${v.bg}" stroke-width="1">${dia(18.5, 18.5, 6)}${dia(181.5, 18.5, 6)}${dia(18.5, 281.5, 6)}${dia(181.5, 281.5, 6)}` +
      `${dia(100, 18.5, 5)}${dia(100, 281.5, 5)}${dia(18.5, 150, 5)}${dia(181.5, 150, 5)}</g>` +
      `<g transform="translate(100 150)"><ellipse rx="46" ry="64" fill="${v.bg}" stroke="${v.gold}" stroke-width="2.4"/>` +
      `<ellipse rx="40" ry="58" fill="none" stroke="${v.gold}" stroke-width=".8"/><g fill="${v.gold}">${ring(28, 43, 61, 1.3)}</g>` +
      `<g transform="scale(1 1.35)"><path d="${star(8, 29, 11)}" fill="${v.gold}" stroke="${v.bg}" stroke-width="1"/>` +
      `<path d="${star(8, 15, 6.5, Math.PI / 8)}" fill="${v.bg}" stroke="${v.gold}" stroke-width=".8"/><circle r="4.5" fill="${v.gold}"/></g>` +
      `<g fill="${v.gold}" stroke="${v.bg}" stroke-width="1">${dia(0, -64, 6)}${dia(0, 64, 6)}${dia(-46, 0, 5)}${dia(46, 0, 5)}</g></g>`);
  }

  // ---------------------------------------------------------------- pinta suelta
  function pip(palo, size) {
    palo = norm(palo);
    const s = size == null ? 16 : size;
    const t = palo === 'oro' ? 'scale(1.18)' : palo === 'copa' ? 'translate(0 -2.4) scale(1.04)' : 'rotate(45) scale(.7)';
    return svg('-55 -55 110 110', `width="${s}" height="${s}" role="img" aria-label="${palo}s"`, `<g transform="${t}">${SYM[palo]()}</g>`);
  }

  // ---------------------------------------------------------------- fosforos (tanteador)
  function matches(points, opts) {
    const o = opts || {}, p = Math.max(0, Math.min(15, Math.floor(Number(points) || 0)));
    const size = o.width ? `width="${o.width}" height="${f(o.width * 190 / 60)}"` : 'width="100%" height="100%"';
    let out = '';
    for (let g = 0; g < 3; g++) {
      const n = Math.min(5, p - g * 5);
      if (n <= 0) break;
      const y0 = 13 + g * 62, y1 = y0 + 40, x0 = 10, x1 = 50;
      // orden: arriba, derecha, abajo, izquierda, diagonal (cabeza al final de cada segmento)
      const M = [[x0 - 3, y0, x1 + 3, y0], [x1, y0 - 3, x1, y1 + 3], [x1 + 3, y1, x0 - 3, y1], [x0, y1 + 3, x0, y0 - 3], [x0 + 5, y1 - 5, x1 - 5, y0 + 5]];
      for (let k = 0; k < n; k++) {
        const [ax, ay, bx, by] = M[k], L = Math.hypot(bx - ax, by - ay);
        const hx = f(bx - (bx - ax) / L * 2), hy = f(by - (by - ay) / L * 2), d = `M${ax},${ay}L${bx},${by}`;
        out += `<path d="${d}" stroke="#a57d45" stroke-width="4.6" stroke-linecap="round"/>` +
          `<path d="${d}" stroke="#f1dfb2" stroke-width="3" stroke-linecap="round"/>` +
          `<ellipse cx="${hx}" cy="${hy}" rx="4.6" ry="3.4" transform="rotate(${f(Math.atan2(by - ay, bx - ax) * 180 / Math.PI)} ${hx} ${hy})" fill="#a8322a" stroke="#5e1712" stroke-width=".9"/>`;
      }
    }
    return svg('0 0 60 190', `${size} preserveAspectRatio="xMidYMid meet" role="img" aria-label="${p} puntos"`, out);
  }

  const api = { face, back, pip, matches, NUMS: NUMS.slice(), PALOS: PALOS.slice() };
  const root = typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : {};
  root.CardArt = api;
})();
