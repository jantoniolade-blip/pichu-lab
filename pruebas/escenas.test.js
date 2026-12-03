/* Pruebas de las escenas de La medida del silencio (node pruebas/escenas.test.js).
   1. Casos de aceptación de docs/la-medida-del-silencio/RETOS_Y_COMBATES.md
      para el capítulo de Fuentes, con los valores fijos de la primera partida.
   2. Variantes de repetición: miles de escenas generadas con otros valores
      mantienen datos coherentes (mismo efecto narrativo, cuentas correctas).
   3. Datos narrativos: rivales, diálogos de victoria y pistas de los 13 mapas.
   La interacción en el navegador se comprueba en pruebas/e2e.js. */
const ESC = require('../aventura/escenas.js');
const SIL = require('../aventura/silencio.js');
const L = ESC.L;
let fallos = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fallos++; console.log('✗ ' + m); } };

// ---------- 1. Casos de aceptación (valores fijos) ----------
const ctx = dif => ({ dif, variante: false, raiz: null, acierto() {}, error() {}, fase() {}, fin() {}, sonido() {} });
{
  const e = ESC.crear(1, 1, ctx('aventurero'));
  ok(e.datos.orden.join() === '472053,472305,472350', '1-1: 472 053 < 472 305 < 472 350');
  ok(L.primerDesorden([472305, 472053, 472350]).join() === '0,1', '1-1: detecta el par intercambiado');
  ok(L.primeraDiferencia(472305, 472053) === 3, '1-1: la primera cifra distinta es la de las centenas');
  ok(L.primerDesorden(e.datos.orden) === null, '1-1: el orden correcto no tiene pares desordenados');
}
{
  const e = ESC.crear(1, 2, ctx('aventurero'));
  ok(e.datos.n === 4 && e.datos.total === 64 && L.potencia(4, 3) === 64, '1-2: 4³ = 64');
  ok(L.potencia(4, 2) === 16, '1-2: 4² = 16 es el contenido de una cesta');
  ok(e.pasos === 3 && ESC.crear(1, 2, ctx('maestro')).pasos === 4, '1-2: Maestro añade la justificación');
}
{
  const e = ESC.crear(1, 3, ctx('aventurero'));
  ok(e.datos.porLote === 16 && e.datos.maxLotes === 8 && e.datos.total === 128, '1-3: 2³ lotes de 2⁴ = 2⁷ = 128 tejas');
  ok(L.tejas(8, 16) === L.potencia(2, 7), '1-3: 2³ · 2⁴ = 2⁷');
}
{
  const e = ESC.crear(1, 4, ctx('aventurero'));
  ok(e.datos.plats.join() === '144,81', '1-4: plataformas de 144 y 81 losas');
  ok(L.raizExacta(144) === 12 && L.raizExacta(81) === 9, '1-4: √144 = 12 y √81 = 9');
  ok(L.comparar(11, 144) < 0 && L.comparar(12, 144) === 0 && L.comparar(13, 144) > 0, '1-4: 11² < 144 = 12² < 13²');
}
{
  const e = ESC.crear(1, 5, ctx('aventurero'));
  ok(e.datos.traza === 36 && L.trazaCorrecta(3, 3, 81) === 36, '1-5: 3³ + √81 = 36');
  ok(e.pasos === 3 && ESC.crear(1, 5, ctx('maestro')).pasos === 4, '1-5: tres fases; Maestro añade la transferencia');
}
ok([1, 2, 3, 4, 5].every(k => ESC.tiene(1, k)), 'las cinco aventuras de Fuentes tienen escena propia');

// ---------- 2. Variantes de repetición ----------
for (let i = 0; i < 3000; i++) for (const dif of ['explorador', 'aventurero', 'maestro']) {
  const c = Object.assign(ctx(dif), { variante: true });
  const a = ESC.crear(1, 1, c).datos;
  ok(new Set(a.nums).size === 3 && a.nums.every(n => String(n).length === 6) && a.orden.every((x, k) => k === 0 || a.orden[k - 1] < x), '1-1 variante coherente ' + a.nums);
  ok(L.primeraDiferencia(a.orden[0], a.orden[1]) >= 3, '1-1 variante: comparten las tres primeras cifras ' + a.nums);
  const b = ESC.crear(1, 2, c).datos; ok(b.total === b.n ** 3 && b.n !== 4, '1-2 variante ' + b.n);
  const t = ESC.crear(1, 3, c).datos; ok(t.total === t.porLote * t.maxLotes && t.total % 16 === 0 && t.total <= 128, '1-3 variante ' + JSON.stringify(t));
  const p = ESC.crear(1, 4, c).datos; ok(p.plats.length === 2 && p.plats[0] !== p.plats[1] && p.plats.every(n => L.raizExacta(n)), '1-4 variante ' + p.plats);
  const j = ESC.crear(1, 5, c).datos; ok(j.traza === 15 && j.transferencia === 31, '1-5 variante ' + JSON.stringify(j));
}

// ---------- 3. Datos narrativos ----------
ok(SIL.TITULO === 'La medida del silencio', 'título nuevo');
ok(Object.keys(SIL.pistas).length === 13, 'una pista troncal por cada uno de los 13 mapas');
ok([2, 4, 5].every(k => SIL.rival(1, k)), 'Fuentes presenta a sus tres rivales del guion');
ok([1, 2, 3, 4, 5].every(k => SIL.victoria['1-' + k] && SIL.victoria['1-' + k].length), 'cada escena de Fuentes tiene diálogo de victoria');
ok(SIL.victoria['1-5'].some(l => l.sonido === 'golpes') && /dentro/.test(SIL.victoria['1-5'].map(l => l.txt).join()), '1-5 acaba con los dos golpes tras la rejilla');
// las líneas previas no adelantan las revelaciones del diálogo de victoria
const rev = /\bL grabada|hilo rojo|dos golpes|Leonor/;
ok(Object.values(SIL.antes).every(ls => ls.every(l => !rev.test(l.txt))), 'los textos previos al encuentro no revelan las pistas');

console.log(fallos ? `✗ ${fallos} fallos en ${total} comprobaciones` : `✓ ${total} comprobaciones de escenas sin fallos`);
process.exit(fallos ? 1 : 0);
