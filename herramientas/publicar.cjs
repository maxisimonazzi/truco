'use strict';
// El HTML se genera desde la plantilla, el código y los recursos finales de assets/.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { DECK } = require('../src/motor');
const root = path.resolve(__dirname, '..');
const file = name => path.join(root, name);
const source = name => fs.readFileSync(file(name), 'utf8').replace(/\r\n?/g, '\n');
const start = '<script type="application/json" id="recursos">';
const types = { '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };

function leerBanco() {
  const html = fs.readFileSync(file('index.html'), 'utf8');
  const index = html.indexOf(start);
  const end = html.indexOf('</script>', index);
  assert(index >= 0 && end > index, 'Falta el banco integrado de index.html');
  return JSON.parse(html.slice(index + start.length, end));
}

// Solo se incluyen las rutas declaradas por los catálogos activos.
function inventario() {
  const ctx = vm.createContext({});
  ctx.window = ctx;
  for (const script of ['assets/mazos/mazos.js', 'assets/dorsos/dorsos.js',
    'assets/audio/sonidos.js', 'assets/audio/voces/voces.js', 'assets/audio/mesa/banco.js',
    'assets/audio/cadencia/clips.js', 'src/sonido.js']) {
    vm.runInContext(source(script), ctx, { filename: script });
  }
  const paths = new Set();
  for (const d of ctx.TRUCO_MAZOS.mazos) {
    for (const c of DECK) paths.add(d.dir + c.id + d.ext);
  }
  for (const d of ctx.TRUCO_DORSOS) paths.add(d.f);
  for (const [, name] of source('src/estilos.css').matchAll(/url\(\.\.\/(assets\/arte\/[\w-]+\.webp)\)/g)) {
    paths.add(name);
  }
  const fx = ctx.TRUCO_SONIDOS;
  for (const clip of [...fx.ambiente, ...fx.musica]) paths.add(fx.base + clip.f);
  for (const clip of Object.values(fx.sfx).flat()) paths.add(fx.base + clip);
  for (const voices of [ctx.TRUCO_VOCES.clips, ctx.TOMAS_NUEVAS]) {
    for (const person of Object.values(voices)) {
      for (const clip of Object.values(person).flat()) paths.add(clip.src || ctx.TRUCO_VOCES.base + clip.f);
    }
  }
  for (const clip of Object.keys(ctx.CADENCIA)) paths.add('assets/audio/cadencia/' + clip.replace('/', '-'));
  return [...paths].sort();
}

function prepararBanco() {
  const result = {};
  for (const name of inventario()) {
    const type = types[path.extname(name)];
    assert(type && /^assets\/(audio|dorsos|arte|mazos)\/(?:[\w-]+\/)*[\w-]+\.\w+$/.test(name), name);
    const data = fs.readFileSync(file(name));
    assert(data.length > 0, 'Recurso vacío en ' + name);
    result[name] = [type, data.toString('base64')];
  }
  return result;
}

function compilar({ estatico = true } = {}) {
  let html = source('src/plantilla.html');
  if (!estatico) html = html.replace('<html lang="es-AR">', '<html lang="es-AR" data-servidor>');
  const notices = ['LICENSE', 'LICENCIA-ARTE.md'].map(source).join('\n');
  html = html.replace('</head>', () => '<!--\n' + notices + '\n-->\n</head>');
  html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, name) => {
    const css = source(name).replace(/url\(\.\.\/assets\/arte\/([\w-]+)\.webp\)/g, 'var(--imagen-$1)');
    return '<style>\n' + css + '</style>';
  });
  html = html.replace(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>/g, (_, name) => {
    const js = source(name);
    new vm.Script(js, { filename: name });
    assert(!/<\/script/i.test(js), name);
    return '<script>\n' + js + '</script>';
  });
  assert(!/<script\s+src=|<link rel="stylesheet"|url\(\.\.\//.test(html), 'Referencia externa');
  assert.equal(/<html\b[^>]*\bdata-servidor\b/.test(html), !estatico);
  const banco = prepararBanco();
  return html.replace('<body>', () => '<body>\n' + start + JSON.stringify(banco, null, 1) + '</script>');
}

if (require.main === module) {
  const html = compilar();
  // Si falla la escritura, el HTML anterior queda intacto.
  const temporal = file('index.html.' + process.pid + '.tmp');
  const fd = fs.openSync(temporal, 'wx');
  try {
    try {
      fs.writeFileSync(fd, html);
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(temporal, file('index.html'));
  } catch (error) {
    fs.rmSync(temporal, { force: true });
    throw error;
  }
  console.log('index.html · %d recursos · %s MiB', inventario().length, (Buffer.byteLength(html) / 1048576).toFixed(1));
}
module.exports = { compilar, inventario, leerBanco };
