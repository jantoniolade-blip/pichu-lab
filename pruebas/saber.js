/* Cartas que enseñan: cada carta genera preguntas válidas.
   node pruebas/saber.js */
global.window = global; global.document = undefined;
require('../coleccion/datos.js');
require('../coleccion/saber.js');
const D = window.GALOIS_CAMPINA, S = window.GaloisSaber;
let fallos = 0, n = 0;
function mal(m) { fallos++; if (fallos < 15) console.log('✗ ' + m); }
for (const c of D.cartas) {
  for (const tipo of ['cual', 'donde']) {
    if (tipo === 'donde' && !['patrimonio', 'campina', 'tradicion', 'devocion'].includes(c.categoria)) continue;
    for (let k = 0; k < 40; k++) {
      const q = S.pregunta(c, tipo); n++;
      if (q.opciones.length !== 3) mal(c.id + ' ' + tipo + ': ' + q.opciones.length + ' opciones');
      if (new Set(q.opciones).size !== q.opciones.length) mal(c.id + ' ' + tipo + ': opciones repetidas');
      if (q.opciones.filter(o => o === q.correcta).length !== 1) mal(c.id + ' ' + tipo + ': la correcta no está una vez');
      if (tipo === 'cual') {
        const pal = c.nombre.split(/[\s,.;:()«»"']+/).filter(w => w.length > 3 && !/^(de|del|la|las|los|el|en|y|con|por|para|una|uno|san|santa|nuestra|señora)$/i.test(w));
        for (const w of pal) if (q.texto.toLowerCase().includes(w.toLowerCase())) { mal(c.id + ': la descripción deja ver «' + w + '»'); break; }
      }
    }
  }
}
console.log((fallos ? '✗ ' + fallos + ' fallos' : '✓ ' + n + ' preguntas de cartas comprobadas sin fallos') + ' (' + D.cartas.length + ' cartas)');
process.exit(fallos ? 1 : 0);
