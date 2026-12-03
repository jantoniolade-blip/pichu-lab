/* Pruebas de extremo a extremo con Playwright (Chromium).
   Uso: node pruebas/e2e.js   (abre las páginas con file://, sin servidor)
   1. Sin errores de JavaScript en portada, álbum, aventura y los tres juegos.
   2. Cada objetivo de los 13 mapas es alcanzable caminando desde el inicio.
   3. Partida completa de los 13 mundos en modo prueba (?prueba=1, sin guardar
      recompensas), siguiendo los caminos: al empezar solo está abierto Fuentes,
      al vencer a un jefe se abren sus pueblos vecinos. Se responde bien a todo y
      se comprueba que avanzan las aventuras.
   4. Reglas de recompensa: cartas aleatorias, legendaria con excelencia, sin
      cartas extra al repetir, y ninguna recompensa por solo abrir la página.
   6. La medida del silencio: guardado anterior de un alias, Carrera con premio
      real y vuelta a la plaza, repetición, recarga, teclado y móvil táctil. */
const { chromium } = require('playwright');
const path = require('path');
const raiz = 'file://' + path.resolve(__dirname, '..') + '/';
let fallos = 0;
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fallos++; };

(async () => {
  const b = await chromium.launch();
  // 1. errores de carga
  for (const pag of ['index.html', 'coleccion/index.html', 'aventura/index.html', 'juegos/divisibilidad/facil.html', 'juegos/fracciones/index.html', 'juegos/integer-ninja/index.html', 'herramientas/sprites.html']) {
    const p = await b.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + pag); await p.waitForTimeout(700);
    ok(errs.length === 0, 'sin errores JS en ' + pag + (errs.length ? ' → ' + errs.join(' | ') : ''));
    await p.close();
  }
  // 2. alcanzabilidad
  {
    const p = await b.newPage(); await p.goto(raiz + 'aventura/index.html?prueba=1'); await p.waitForTimeout(400);
    const res = await p.evaluate(() => {
      const E = GaloisEscenarios, MW = GaloisMundos, out = [];
      MW.lista.forEach(m => {
        const sol = m.mapa.t.map(r => r.map(c => E.solido(c) && !E.TILES[c].cortable && !E.saltable(c)));  // con el compás y el salto
        m.edificios.forEach(bd => { const d = E.EDIF[bd.t]; for (let j = bd.y; j < bd.y + d[1]; j++) for (let i = bd.x; i < bd.x + d[0]; i++) if (sol[j]) sol[j][i] = !(bd.paso && bd.paso.includes(i - bd.x)); });
        const ocupado = {}; m.vecinos.forEach(v => { ocupado[v.x + ',' + v.y] = 'vecino ' + v.nombre; }); m.cofres.forEach(c => { ocupado[c.x + ',' + c.y] = 'cofre ' + c.id; });
        const problemas = [];
        Object.entries(ocupado).forEach(([k, n]) => { const [x, y] = k.split(',').map(Number); if (sol[y][x]) problemas.push(n + ' sobre casilla sólida'); });
        const vis = {}, cola = [m.inicio]; vis[m.inicio.join()] = 1;
        while (cola.length) { const [x, y] = cola.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= MW.W || ny >= MW.H || vis[k] || sol[ny][nx] || ocupado[k]) return; vis[k] = 1; cola.push([nx, ny]); }); }
        const cerca = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => vis[(x + dx) + ',' + (y + dy)]);
        if (sol[m.inicio[1]][m.inicio[0]]) problemas.push('inicio sólido');
        m.fragmentos.forEach((f, i) => { if (!vis[f.join()]) problemas.push('fragmento ' + i + ' inalcanzable'); });
        m.vecinos.forEach(v => { if (!cerca(v.x, v.y)) problemas.push('vecino ' + v.nombre + ' inalcanzable'); });
        m.cofres.forEach(c => { if (!cerca(c.x, c.y)) problemas.push('cofre ' + c.id + ' inalcanzable'); });
        [['enemigo2', m.enemigo2], ['minijefe', m.minijefe], ['jefe', m.jefe]].forEach(([n, q]) => { if (sol[q[1]][q[0]]) problemas.push(n + ' sobre casilla sólida'); if (!cerca(q[0], q[1])) problemas.push(n + ' inalcanzable'); });
        const ob = m.edificios[m.obra], d = E.EDIF[ob.t]; let fr = false; for (let i = ob.x; i < ob.x + d[0]; i++) if (vis[i + ',' + (ob.y + d[1])]) fr = true; if (!fr) problemas.push('fachada de la obra inalcanzable');
        if (!vis[m.salida.join()] && !cerca(m.salida[0], m.salida[1] - 1)) problemas.push('salida inalcanzable');
        out.push([m.id, problemas]);
      });
      return out;
    });
    res.forEach(([id, pr]) => ok(pr.length === 0, 'mundo ' + id + ': todos los objetivos alcanzables' + (pr.length ? ' → ' + pr.join('; ') : '')));
    await p.close();
  }
  // 2b. atacar y saltar en la exploración
  {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html?prueba=1'); await p.waitForTimeout(300);
    const r = await p.evaluate(async () => {
      const espera = ms => new Promise(f => setTimeout(f, ms)), G = __GL.G, out = {};
      __GL.cargarMundo(2); G.jug.x = 25 * 16 + 4; G.jug.y = 15 * 16 + 14; G.jug.dir = 'right';
      out.antes = __GL.tile(26, 15); __GL.atacar(); out.despues = __GL.tile(26, 15);
      __GL.cargarMundo(3); G.jug.x = 23 * 16 + 8; G.jug.y = 10 * 16 + 14; G.jug.dir = 'up'; const y0 = G.jug.y;
      __GL.saltar(); await espera(700); out.salto = y0 - G.jug.y;
      __GL.cargarMundo(1); await espera(50); G.jug.x = 0; const pend = __GL.pendiente();
      return out;
    });
    ok(r.antes === 'm' && r.despues === '.', 'el compás corta un matorral');
    ok(r.salto >= 28, 'se puede saltar una valla (' + r.salto + ' px)');
    ok(errs.length === 0, 'atacar y saltar sin errores JS');
    await p.close();
  }
  // 3. partida completa (modo prueba)
  {
    const ctx = await b.newContext({ viewport: { width: 1024, height: 768 } }); const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html?prueba=1'); await p.waitForTimeout(400);
    const total = await p.evaluate(() => GALOIS_CAMPINA.mundos.length);
    const abiertos0 = await p.evaluate(() => GALOIS_CAMPINA.mundos.filter(w => __GL.desbloqueado(w.id)).map(w => w.id));
    ok(abiertos0.join() === '1', 'al empezar solo está abierto Fuentes de Andalucía (' + abiertos0.join() + ')');
    const hechos = [];
    for (let paso = 0; paso < total; paso++) {
      // siguiente pueblo abierto y sin completar, el de menor número
      const m = await p.evaluate(h => GALOIS_CAMPINA.mundos.map(w => w.id).find(id => !h.includes(id) && __GL.desbloqueado(id)), hechos);
      if (!m) { ok(false, 'quedan pueblos sin camino abierto tras completar ' + hechos.join(',')); break; }
      if (paso === 1) { const ab = await p.evaluate(() => GALOIS_CAMPINA.mundos.filter(w => __GL.desbloqueado(w.id)).map(w => w.id)); ok([1, 4, 11, 12, 13].every(x => ab.includes(x)) && !ab.includes(2), 'tras Fuentes se abren La Campana, La Luisiana, Marchena y Lantejuela (' + ab.join(',') + ')'); }
      await p.evaluate(mm => __GL.cargarMundo(mm), m);
      for (let e = 1; e <= 5; e++) {
        await p.evaluate(ee => __GL.iniciarAventura(ee), e);
        // escenas interactivas (Fuentes): se resuelven con las mismas acciones de la interfaz
        for (let k = 0; k < 80 && await p.evaluate(() => !!__GL.escena() && !__GL.G.batalla.terminado); k++) { await p.evaluate(() => __GL.pasoEscena()); await p.waitForTimeout(15); }
        for (let k = 0; k < 12; k++) {
          const fin = await p.evaluate(() => !__GL.G.batalla || __GL.G.batalla.terminado);
          if (fin) break;
          await p.evaluate(() => {
            const r = __GL.respuesta(), op = [...document.querySelectorAll('#rOpciones .op')].find(x => GaloisRetos.igual(x.dataset.op, r));
            if (op) op.click(); else { document.getElementById('rEntrada').textContent = r.replace('−', '−'); document.querySelector('[data-k=ok]').click(); }
          });
          await p.waitForTimeout(30);
          await p.evaluate(() => { const s = document.getElementById('rSeguir'); if (s) s.click(); });
        }
        await p.waitForTimeout(1500);
        await p.evaluate(() => { const s = document.getElementById('pSeguir'); if (!document.getElementById('premio').hidden) s.click(); __GL.cerrarDialogos(); });
      }
      const pend = await p.evaluate(() => __GL.pendiente());
      ok(pend === 0, 'mundo ' + m + ': las cinco aventuras se completan respondiendo bien');
      hechos.push(m);
    }
    ok(hechos.length === total, 'se recorren los ' + total + ' pueblos siguiendo los caminos (' + hechos.join(' → ') + ')');
    await p.evaluate(() => __GL.abrirCampina());
    const marcas = await p.evaluate(() => ({ cm: document.querySelectorAll('.cm').length, km: document.querySelectorAll('.gl-km').length, caminos: GALOIS_CAMPINA.caminos.length }));
    ok(marcas.cm === total && marcas.km === marcas.caminos, 'el mapa de la Campiña muestra ' + marcas.cm + ' pueblos y ' + marcas.km + ' caminos con distancia');
    ok(errs.length === 0, 'partida sin errores JS' + (errs.length ? ' → ' + errs.slice(0, 3).join(' | ') : ''));
    const guardado = await p.evaluate(() => GaloisColeccion.rpg.estado());
    ok(guardado.xp === 0 && guardado.cartas.length === 0, 'el modo prueba no guarda recompensas');
    await ctx.close();
  }
  // 4. reglas de recompensa
  {
    const ctx = await b.newContext(); const p = await ctx.newPage();
    await p.goto(raiz + 'aventura/index.html'); await p.waitForTimeout(400);
    const r = await p.evaluate(() => {
      const C = GaloisColeccion, out = {};
      out.inicial = C.rpg.estado().cartas.length;
      const a1 = C.rpg.completarAventura({ mundo: 3, etapa: 1, errores: 0, dificultad: 'aventurero' });
      out.unaCarta = a1.cartas.length === 1 && a1.cartas[0].mundo === 3 && a1.cartas[0].etapa <= 5;
      const rep = C.rpg.completarAventura({ mundo: 3, etapa: 1, errores: 0, dificultad: 'aventurero' });
      out.repetir = rep.cartas.length === 0 && rep.xp < a1.xp;
      [2, 3, 4].forEach(e => C.rpg.completarAventura({ mundo: 3, etapa: e, errores: 0, dificultad: 'aventurero' }));
      const jefe = C.rpg.completarAventura({ mundo: 3, etapa: 5, errores: 1, dificultad: 'maestro' });
      out.legendaria = jefe.cartas.some(c => c.etapa === 6);
      out.insignia = C.rpg.estado().insignias.includes(3);
      out.seis = C.rpg.estado().cartas.filter(id => id.startsWith('campina-3-')).length === 6;
      out.logros = C.rpg.estado().logros;
      // la compatibilidad con los minijuegos: 5 retos distintos → 5 cartas
      ['n1', 'n2', 'n2', 'n3', 'n4', 'n5'].forEach(k => C.registrarResultado({ mundo: 4, reto: k, superado: true, excelencia: false }, true));
      out.mini = C.rpg.estado().cartas.filter(id => id.startsWith('campina-4-')).length === 5;
      return out;
    });
    ok(r.inicial === 0, 'abrir la aventura no concede cartas');
    ok(r.unaCarta, 'superar una aventura concede una carta del mundo (al azar entre las 5 normales)');
    ok(r.repetir, 'repetir una aventura no concede cartas y da menos experiencia');
    ok(r.legendaria && r.seis, 'vencer al jefe con como mucho un error concede la legendaria');
    ok(r.insignia && r.logros.includes('mundo-3') && r.logros.includes('maestro'), 'insignia y logros del mundo');
    ok(r.mini, 'los minijuegos siguen concediendo una carta por reto distinto');
    await ctx.close();
  }
  // 5. música: cada pista suena (render sin conexión) y no rompe la aventura
  {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html?prueba=1'); await p.waitForTimeout(300);
    const niveles = await p.evaluate(async () => { const out = {}; for (const [n, op] of [['campina'], ['mundo', { mundo: 1 }], ['mundo', { mundo: 7 }], ['reto', { mundo: 3 }], ['combate'], ['jefe', { fase: 3 }], ['victoria'], ['derrota']]) out[n + (op && op.mundo || '')] = await GaloisMusica._renderizar(n, op, 3); return out; });
    Object.entries(niveles).forEach(([n, v]) => ok(v.rms > .005 && v.pico < 1.5, 'música «' + n + '» suena (RMS ' + v.rms.toFixed(3) + ')'));
    const distintas = await p.evaluate(() => { const a = GaloisMusica._pista('mundo', { mundo: 1 }).mel.join(), c = GaloisMusica._pista('mundo', { mundo: 2 }).mel.join(); return a !== c; });
    ok(distintas, 'cada mundo tiene su propia melodía');
    ok(errs.length === 0, 'música sin errores JS');
    await p.close();
  }
  // 6. La medida del silencio · capítulo de Fuentes
  {
    const espera = ms => new Promise(f => setTimeout(f, ms));
    // 6a. alias con un guardado anterior (sin registro ni escenas): termina la Carrera de verdad y vuelve a la plaza
    const ctx = await b.newContext({ viewport: { width: 1024, height: 768 } }); const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html'); await p.waitForTimeout(200);
    await p.evaluate(() => {
      const viejo = { perfiles: { Ana: { retos: { 1: { 'aventura-1': true }, 4: { 'aventura-1': true, 'aventura-2': true, 'aventura-3': true, 'aventura-4': true, 'aventura-5': true } }, cartas: ['campina-1-1', 'campina-4-1', 'campina-4-2', 'campina-4-3', 'campina-4-4', 'campina-4-5'],
        rpg: { xp: 400, monedas: 33, insignias: [4], logros: ['primer-paso', 'mundo-4'], aventuras: { '1-1': { hecha: true, mejor: 0, dificultad: 'aventurero' }, '4-1': { hecha: true, mejor: 0 }, '4-2': { hecha: true, mejor: 0 }, '4-3': { hecha: true, mejor: 0 }, '4-4': { hecha: true, mejor: 0 }, '4-5': { hecha: true, mejor: 2 } }, cofres: {}, inv: { pocion: 1 } } } } };
      localStorage.setItem('galoisLegacy.coleccion.v1', JSON.stringify(viejo)); localStorage.setItem('galoisLegacy.coleccion.perfil.v1', 'Ana');
    });
    await p.goto(raiz + 'aventura/index.html?e2e=1&mundo=1'); await p.waitForTimeout(400);
    const e0 = await p.evaluate(() => GaloisColeccion.rpg.estado());
    ok(e0.alias === 'Ana' && e0.xp === 400 && e0.cartas.length === 6 && e0.aventuras['4-5'].hecha && JSON.stringify(e0.registro) === '{}', 'el guardado anterior del alias se lee sin pérdidas');
    const cuad0 = await p.evaluate(() => { __GL.menu('cuaderno'); const t = document.getElementById('mCuerpo').textContent; document.getElementById('mCerrar').click(); return t; });
    ok(/Marchena:/.test(cuad0) && /1 de 13/.test(cuad0) && /1-1 · El nombre entre dos renglones/.test(cuad0), 'el cuaderno recupera la pista troncal de los capítulos ya completados y la escena 1-1');
    ok(await p.evaluate(() => __GL.pendiente()) === 2 && !(await p.evaluate(() => __GL.puntos())).includes('ventana'), 'Fuentes continúa en la Carrera (aventura 2)');
    const jugar = async () => { await p.evaluate(() => __GL.iniciarAventura(2)); for (let k = 0; k < 40 && await p.evaluate(() => !__GL.G.batalla.terminado); k++) { await p.evaluate(() => __GL.pasoEscena()); await espera(15); } await p.waitForTimeout(1600); };
    await jugar();
    const accesible = await p.evaluate(() => document.getElementById('premio').hidden === false);
    await p.evaluate(() => document.getElementById('pSeguir').click());
    const dlg = await p.evaluate(() => ({ modo: __GL.G.modo, quien: document.getElementById('dQuien').textContent }));
    await p.evaluate(() => __GL.cerrarDialogos());
    const e1 = await p.evaluate(() => GaloisColeccion.rpg.estado());
    ok(accesible && e1.aventuras['1-2'] && e1.aventuras['1-2'].hecha && e1.xp > e0.xp && e1.cartas.length === 7, 'superar la Carrera guarda el progreso y concede su primera recompensa');
    ok(dlg.modo === 'dialogo' && /Máscara/.test(dlg.quien), 'tras el premio se ve el diálogo de victoria de la Máscara (primera vez)');
    ok(e1.registro['1-2'] && e1.registro['1-2'].resuelta && e1.registro['1-2'].veces === 1 && typeof e1.registro['1-2'].pistas === 'number', 'el registro para clase anota resolución y pistas por separado');
    ok(await p.evaluate(() => __GL.G.modo === 'mapa' && __GL.G.mundo === 1 && __GL.puntos().includes('ventana')), 'de vuelta en la plaza, el entornao aparece en la ventana');
    // repetir: otros valores, sin cartas nuevas ni diálogo
    await p.evaluate(() => { __GL.iniciarAventura(2); }); const nRep = await p.evaluate(() => __GL.escena() && __GL.escena().datos.n);
    await p.evaluate(() => document.getElementById('rHuir').click());
    await jugar(); await p.evaluate(() => document.getElementById('pSeguir').click());
    const rep = await p.evaluate(() => ({ modo: __GL.G.modo, e: GaloisColeccion.rpg.estado() }));
    ok(nRep !== 4 && rep.modo === 'mapa' && rep.e.cartas.length === 7 && rep.e.registro['1-2'].veces === 2, 'repetir usa otros valores, no repite premio ni diálogo y suma al registro');
    await p.reload(); await p.waitForTimeout(400);
    const e2 = await p.evaluate(() => GaloisColeccion.rpg.estado());
    ok(e2.aventuras['1-2'].hecha && e2.cartas.length === 7 && e2.registro['1-2'].veces === 2, 'el progreso persiste tras recargar');
    // el modo docente no abre el final ni completa nada
    await p.evaluate(() => localStorage.setItem('galoisLegacy.docente', '1')); await p.reload(); await p.waitForTimeout(300);
    ok(await p.evaluate(() => !GaloisColeccion.rpg.estado().aventuras['1-5'] && __GL.desbloqueado(9)), 'el modo docente abre mundos para revisar, sin dar progreso');
    ok(errs.length === 0, 'guardado anterior y Carrera sin errores JS' + (errs.length ? ' → ' + errs.join(' | ') : ''));
    await ctx.close();
  }
  {
    // 6b. teclado: la escena del armario se completa solo con Tab/foco e Intro; todo lo pulsable es un botón con nombre
    const ctx = await b.newContext({ viewport: { width: 1024, height: 768 } }); const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html?prueba=1'); await p.waitForTimeout(300);
    await p.evaluate(() => { __GL.cargarMundo(1); __GL.iniciarAventura(1); });
    const botones = await p.evaluate(() => { const v = document.getElementById('rVisual'); return [...v.querySelectorAll('*')].filter(e => e.onclick).every(e => e.tagName === 'BUTTON' && (e.textContent.trim() || e.getAttribute('aria-label'))); });
    ok(botones, 'en la escena todo lo pulsable es un botón con nombre accesible');
    const orden = ['472053', '472305', '472350'];
    for (let i = 0; i < 3; i++) { await p.focus('[data-n="' + orden[i] + '"]'); await p.keyboard.press('Enter'); await p.focus('[data-hueco="' + i + '"]'); await p.keyboard.press('Enter'); }
    await p.focus('[data-accion=comprobar]'); await p.keyboard.press('Space');
    await p.focus('[data-accion=fin]'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => !document.getElementById('premio').hidden && __GL.pendiente() === 2), 'la escena 1-1 se supera solo con el teclado');
    // error: se marca la primera posición distinta y se conserva lo colocado
    await p.evaluate(() => { document.getElementById('pSeguir').click(); __GL.cerrarDialogos(); __GL.iniciarAventura(1); });
    const err = await p.evaluate(() => { const d = __GL.escena().datos.orden; const pulsa = s => document.querySelector(s).click(); [d[1], d[0], d[2]].forEach((n, i) => { pulsa('[data-n="' + n + '"]'); pulsa('[data-hueco="' + i + '"]'); }); pulsa('[data-accion=comprobar]'); return { marca: document.querySelectorAll('.cifras .d.marca').length, llenos: [...document.querySelectorAll('.cajon')].filter(c => !/vacío/.test(c.textContent)).length, msg: document.querySelector('.esc-msg').textContent }; });
    ok(err.marca === 2 && err.llenos === 3 && /no cierra/.test(err.msg), 'al fallar se resalta la primera cifra distinta y se conserva la colocación');
    ok(errs.length === 0, 'teclado sin errores JS' + (errs.length ? ' → ' + errs.join(' | ') : ''));
    await ctx.close();
  }
  {
    // 6c. móvil táctil: tocar abre la cesta, el panel cabe en pantalla y el capítulo se completa
    const { devices } = require('playwright');
    const ctx = await b.newContext(Object.assign({}, devices['iPhone 12'])); const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(raiz + 'aventura/index.html?prueba=1&mundo=1'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !document.getElementById('controles').hidden), 'en móvil se ven los controles táctiles');
    for (let e = 1; e <= 5; e++) {
      await p.evaluate(ee => __GL.iniciarAventura(ee), e);
      if (e === 2) { for (let k = 0; k < 3 && await p.evaluate(() => !document.querySelector('[data-cesta="0"]')); k++) await p.evaluate(() => __GL.pasoEscena()); await p.tap('[data-cesta="0"]'); ok(await p.evaluate(() => document.querySelector('[data-cesta="0"]').getAttribute('aria-pressed') === 'true'), 'un toque abre la cesta'); }
      const cabe = await p.evaluate(() => { const r = document.getElementById('reto').getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; });
      ok(cabe, 'escena 1-' + e + ': el panel cabe en el ancho del móvil');
      for (let k = 0; k < 80 && await p.evaluate(() => !__GL.G.batalla.terminado); k++) { await p.evaluate(() => __GL.pasoEscena()); await p.waitForTimeout(10); }
      await p.waitForTimeout(1500); await p.evaluate(() => { document.getElementById('pSeguir').click(); __GL.cerrarDialogos(); });
    }
    ok(await p.evaluate(() => __GL.pendiente() === 0 && __GL.puntos().includes('rejilla')), 'en móvil se completa Fuentes y aparece la rejilla de los dos golpes');
    ok(errs.length === 0, 'móvil sin errores JS' + (errs.length ? ' → ' + errs.join(' | ') : ''));
    await ctx.close();
  }
  await b.close();
  console.log(fallos ? `✗ ${fallos} comprobaciones fallidas` : '✓ Todas las comprobaciones superadas');
  process.exit(fallos ? 1 : 0);
})();
