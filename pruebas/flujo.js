/* Pruebas del aprendizaje en flujo (Playwright, Chromium).
   Uso: node pruebas/flujo.js
   - Reto adaptativo: 2 fallos seguidos bajan el nivel y dan pista; 3 aciertos lo suben.
   - Retroalimentación: «Tu respuesta» frente a la correcta, racha y combo.
   - Atajos de teclado (1-4, Intro) y avance automático tras acertar.
   - Cuaderno de errores, repaso, progreso por tema y reto diario con guardado real. */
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
  // 2. Guardado real: estadísticas, cuaderno, progreso, repaso y reto diario
  {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html'); await p.waitForTimeout(400);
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
  ok(errs.length === 0, 'sin errores JS' + (errs.length ? ' → ' + errs.join(' | ') : ''));
  await b.close();
  console.log(fallos ? '✗ ' + fallos + ' fallos' : '✓ Todas las comprobaciones de flujo superadas');
  process.exit(fallos ? 1 : 0);
})();
