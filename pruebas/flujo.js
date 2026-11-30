/* Pruebas del aprendizaje en flujo (Playwright, Chromium).
   Uso: node pruebas/flujo.js
   - Reto adaptativo: 2 fallos seguidos bajan el nivel y dan pista; 3 aciertos lo suben.
   - Retroalimentación: «Tu respuesta» frente a la correcta, racha y combo.
   - Atajos de teclado (1-4, Intro) y avance automático tras acertar.
   - Cuaderno de errores, repaso, progreso por tema y reto diario con guardado real.
   - Mapa: mensajes de la Sombra del Olvido, km solo del pueblo elegido, Archivo de Galois.
   - Jefe final: se abre con 13 piezas, 4 fases, epílogo, premio una sola vez. */
const { chromium } = require('playwright');
const path = require('path');
const raiz = 'file://' + path.resolve(__dirname, '..') + '/';
let fallos = 0;
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fallos++; };

(async () => {
  const b = await chromium.launch(); const errs = [];
  // 1. Combate en modo prueba (no guarda): reto adaptativo y teclado
  {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html?prueba=1'); await p.waitForTimeout(400);
    await p.evaluate(() => { __GL.cargarMundo(1); __GL.iniciarAventura(4); }); await p.waitForTimeout(200);
    const elegir = async (bien) => {
      const i = await p.evaluate((bien) => { const r = __GL.respuesta(); return [...document.querySelectorAll('#rOpciones .op')].findIndex(o => GaloisRetos.igual(o.dataset.op, r) === bien); }, bien);
      await p.keyboard.press('Digit' + (i + 1)); await p.waitForTimeout(150);
    };
    const nivel = () => p.evaluate(() => __GL.G.batalla.nivel);
    ok(/Reto (suave|medio|intenso)/.test(await p.textContent('#rRitmo')), 'indicador de ritmo visible');
    const n0 = await nivel();
    await elegir(false); ok(/Tu respuesta/.test(await p.textContent('#rExpl')), 'tras fallar se ve «Tu respuesta» y la correcta');
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    await elegir(false); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    const n1 = await nivel();
    ok(n1 === Math.max(0, n0 - 1), 'dos fallos seguidos bajan el reto (' + n0 + '→' + n1 + ')');
    ok(/apoyo/.test(await p.textContent('#rPista')), 'aparece una pista de apoyo automática');
    for (let k = 0; k < 3; k++) { await elegir(true); if (k < 2) { await p.keyboard.press('Enter'); await p.waitForTimeout(150); } }
    ok(await nivel() === n1 + 1, 'tres aciertos seguidos suben el reto');
    ok(/Racha de 3/.test(await p.textContent('#rExpl')), 'racha de 3 anunciada');
    ok(await p.isVisible('#rExpl .auto'), 'barra de avance automático visible');
    await p.waitForTimeout(5600);
    ok(await p.evaluate(() => !__GL.G.batalla || __GL.G.batalla.terminado || document.querySelector('#rExpl').hidden), 'avanza solo tras acertar');
    // salir justo después de responder no rompe las animaciones pendientes
    await p.evaluate(() => { __GL.iniciarAventura(2); }); await p.waitForTimeout(100);
    await elegir(false); await p.evaluate(() => document.querySelector('#rHuir').click()); await p.waitForTimeout(800);
    await p.close();
  }
  // 1b. Música que reacciona a los enemigos
  {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html?prueba=1&mundo=1'); await p.waitForTimeout(500);
    const lejos = await p.evaluate(() => __GL.G.peligro || 0);
    await p.evaluate(() => { const j = __GL.enemigos().concat([]); const G = __GL.G; const jf = __GL.jefe(); G.jug.x = jf.x - 30; G.jug.y = jf.y + 20; });
    await p.waitForTimeout(300);
    const cerca = await p.evaluate(() => __GL.G.peligro || 0);
    ok(cerca > lejos && cerca > .2, 'la tensión musical sube al acercarse a un enemigo (' + lejos.toFixed(2) + ' → ' + cerca.toFixed(2) + ')');
    const rms = await p.evaluate(async () => [await GaloisMusica._renderizar('combate', { mundo: 3 }, 2), await GaloisMusica._renderizar('combate', { mundo: 1 }, 2)]);
    ok(rms.every(r => (r.rms || r) > .01), 'cada pueblo tiene su música de combate');
    await p.close();
  }
  // 2. Guardado real: estadísticas, cuaderno, progreso, repaso y reto diario
  {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html'); await p.waitForTimeout(900);
    ok(await p.isVisible('#voz'), 'la Sombra del Olvido habla al abrir el mapa por primera vez');
    await p.click('#vSeguir'); await p.click('#vSeguir'); await p.waitForTimeout(200);
    ok(await p.isHidden('#voz'), 'el mensaje de la Sombra se cierra');
    ok(await p.evaluate(() => !document.querySelector('.cm-final').classList.contains('abierto')), 'el Archivo de Galois empieza cerrado');
    ok(await p.evaluate(() => document.querySelectorAll('.gl-km.ver').length > 0 && document.querySelectorAll('.gl-km.ver').length < GALOIS_CAMPINA.caminos.length), 'solo se ven los km de los caminos del pueblo seleccionado');
    ok(/Reto diario/.test(await p.textContent('#cDiario')), 'botón de reto diario en la Campiña');
    await p.click('#cDiario'); await p.waitForTimeout(300);
    ok(/Reto diario/.test(await p.textContent('#rTitulo')), 'el reto diario abre un combate');
    await p.evaluate(() => document.querySelectorAll('#rOpciones .op')[0].click()); await p.waitForTimeout(200);
    const fl = await p.evaluate(() => GaloisColeccion.rpg.flujo());
    ok(fl.stats && fl.stats['1'] && fl.stats['1'].i === 1, 'la respuesta queda registrada en las estadísticas del mundo');
    await p.evaluate(() => GaloisFlujo.registrar({ origen: { m: 1, e: 2 }, texto: 'Prueba', respuesta: '8', explicacion: 'x' }, false, '6'));
    await p.evaluate(() => { document.querySelector('#rHuir').click(); document.querySelector('#bMenu').click(); document.querySelector('[data-pest=cuaderno]').click(); }); await p.waitForTimeout(200);
    ok(/Dijiste/.test(await p.textContent('#mCuerpo')), 'el cuaderno muestra el error con «Dijiste» y la correcta');
    await p.evaluate(() => document.querySelector('[data-pest=progreso]').click()); await p.waitForTimeout(200);
    ok(/Dominio de cada tema/.test(await p.textContent('#mCuerpo')), 'pestaña de progreso con dominio por tema');
    await p.evaluate(() => document.querySelector('[data-pest=cuaderno]').click()); await p.click('#mRepasar'); await p.waitForTimeout(300);
    ok(/Repaso/.test(await p.textContent('#rTitulo')), 'el botón Repasar abre el repaso del cuaderno');
    // Leitner: tres repasos acertados sacan el error del cuaderno
    const salio = await p.evaluate(() => { const id = GaloisFlujo.cuaderno().find(c => c.texto === 'Prueba').id; GaloisFlujo.repasado(id, true); GaloisFlujo.repasado(id, true); return GaloisFlujo.repasado(id, true) && !GaloisFlujo.cuaderno().some(c => c.id === id); });
    ok(salio, 'tres repasos acertados sacan el error del cuaderno');
    const d1 = await p.evaluate(() => GaloisFlujo.completarDiario()), d2 = await p.evaluate(() => GaloisFlujo.completarDiario());
    ok(d1.nuevo && d1.racha === 1 && !d2.nuevo, 'el reto diario cuenta una vez al día y empieza la racha');
    await p.close();
  }
  // 3. Jefe final: se abre con las 13 piezas, 4 fases, epílogo y premio una sola vez
  {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html'); await p.waitForTimeout(300);
    await p.evaluate(() => { for (let m = 1; m <= 13; m++) for (let e = 1; e <= 5; e++) GaloisColeccion.rpg.completarAventura({ mundo: m, etapa: e, errores: 0, dificultad: 'aventurero' }); });
    await p.reload(); await p.waitForTimeout(900);
    ok(await p.evaluate(() => /13 \/ 13/.test(document.querySelector('#vPiezas').textContent)), 'con 13 piezas la Sombra anuncia que el Archivo se abre');
    await p.click('#vSeguir'); await p.click('#vSeguir'); await p.waitForTimeout(200);
    ok(await p.evaluate(() => document.querySelector('.cm-final').classList.contains('abierto')), 'el Archivo se abre con las 13 piezas');
    await p.click('#cFinal'); await p.waitForTimeout(300);
    ok(/Fase 1 de 4/.test(await p.textContent('#rFase')) && await p.isVisible('#rVoz'), 'combate final en 4 fases con la voz de la Sombra');
    await p.close();
    const q = await b.newPage({ viewport: { width: 1280, height: 800 } }); q.on('pageerror', e => errs.push(e.message));
    await q.goto(raiz + 'aventura/index.html?prueba=1&mundo=1'); await q.waitForTimeout(400);
    await q.evaluate(() => localStorage.setItem('galoisLegacy.docente', '1'));
    await q.evaluate(() => __GL.iniciarFinal()); await q.waitForTimeout(200);
    const plan = await q.evaluate(() => __GL.G.batalla.preguntas.map(x => x.fase));
    ok([1, 2, 3, 4].every(f => plan.includes(f)) && plan.length === 12, 'el plan del jefe final tiene 12 retos repartidos en 4 fases');
    const vistas = new Set();
    for (let k = 0; k < 40; k++) {
      const st = await q.evaluate(() => { const B = __GL.G.batalla; return B && !B.terminado ? B.fase : 0; }); if (!st) break; vistas.add(st);
      await q.evaluate(() => { const r = __GL.respuesta(); const o = [...document.querySelectorAll('#rOpciones .op')].find(o => GaloisRetos.igual(o.dataset.op, r)); if (o) o.click(); else { document.querySelector('#rEntrada').textContent = r; document.querySelector('[data-k=ok]').click(); } });
      await q.waitForTimeout(60);
      await q.evaluate(() => { const s = document.querySelector('#rSeguir'); if (s) { s.click(); s.click(); } });   // doble clic: no debe repetir la victoria
      await q.waitForTimeout(40);
    }
    ok(vistas.size === 4, 'se recorren las cuatro fases del jefe final');
    await q.waitForTimeout(2200);
    ok(await q.isVisible('#epilogo') && /Final/.test(await q.textContent('#eTitulo')), 'al vencer aparece el epílogo con su final');
    await q.click('#epilogo'); await q.click('#eSeguir'); await q.waitForTimeout(300);
    ok(await q.isVisible('#campina'), 'del epílogo se vuelve a la Campiña');
    // premio real una sola vez
    const r = await q.evaluate(() => { const a = GaloisColeccion.rpg.finalCompletado({ verdadero: false, errores: 0 }), b2 = GaloisColeccion.rpg.finalCompletado({ verdadero: true, errores: 0 }), c = GaloisColeccion.rpg.finalCompletado({ verdadero: true, errores: 0 }); return [a.xp, b2.xp, c.xp, c.final.verdadero]; });
    ok(r[0] === 300 && r[1] === 150 && r[2] === 25 && r[3], 'el jefe final premia una vez, el final verdadero otra, y repetir da poco');
    await q.close();
  }
  ok(errs.length === 0, 'sin errores JS' + (errs.length ? ' → ' + errs.join(' | ') : ''));
  await b.close();
  console.log(fallos ? '✗ ' + fallos + ' fallos' : '✓ Todas las comprobaciones de flujo superadas');
  process.exit(fallos ? 1 : 0);
})();
