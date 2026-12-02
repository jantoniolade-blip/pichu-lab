/* =====================================================================
   GALOIS LEGACY · motor de aventuras
   ---------------------------------------------------------------------
   Tablero del pueblo (tocar paradas) o exploración libre (teclado y
   controles táctiles, se activa en Ajustes), diálogos, cofres del
   saber, combates matemáticos animados, construcción de monumentos y
   jefes en tres fases. Las recompensas solo se conceden cuando el motor
   ha validado todas las respuestas de una aventura.
   Depende de: galois-sprites, galois-escenarios, coleccion/datos.js,
   coleccion/bridge.js, coleccion/arte.js, aventura/retos.js y mundos.js.
   ===================================================================== */
(function () {
  'use strict';
  var S = window.GaloisSprites, E = window.GaloisEscenarios, D = window.GALOIS_CAMPINA, C = window.GaloisColeccion, RT = window.GaloisRetos, MW = window.GaloisMundos, GD = window.GALOIS;
  var T = 16, $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search), PRUEBA = params.get('prueba') === '1';
  var REDUCIDO = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var NOMBRE_ENEMIGO = { potenciator: 'Potenciator', radicosmico: 'Radicósmico', multiplax: 'Múltiplax', primox: 'Prímox', negatron: 'Negatrón', parentesis_maldito: 'Paréntesis Maldito', denominadoron: 'Denominadorón', simplifract: 'Simplifract', senor_escala: 'Señor Escala', porcentajin: 'Porcentajín', incognita_x: 'Incógnita X', polinomio_mutante: 'Polinomio Mutante', equilibrius: 'Equilibrius', despejador_oscuro: 'Despejador Oscuro', pendientor: 'Pendientor', parabola_vortice: 'Parábola Vórtice', mediana_traviesa: 'Mediana Traviesa', grafico_tramposo: 'Gráfico Tramposo', dado_caotico: 'Dado Caótico', ruleta_imposible: 'Ruleta Imposible', cuadradon: 'Cuadradón', perimetrax: 'Perímetrax', centimetrin: 'Centimetrín', unidad_perdida: 'Unidad Perdida', decimalin: 'Decimalín', coma_flotante: 'Coma Flotante' };
  // Qué saber olvidado es cada criatura de la Sombra (lo dice al aparecer)
  var OLVIDO = {potenciator: 'Soy lo que se olvidó de las potencias: multiplico sin control.', radicosmico: 'Nací de las raíces que nadie volvió a calcular.', multiplax: 'Soy las tablas de multiplicar que se dejaron de repasar.', primox: 'Soy los números primos que todos confunden con los demás.', negatron: 'Soy los signos menos que se escaparon de las cuentas.', parentesis_maldito: 'Soy los paréntesis que alguien se saltó al operar.', denominadoron: 'Soy los denominadores que se sumaron sin pensar.', simplifract: 'Soy las fracciones que nadie quiso simplificar.', senor_escala: 'Soy las escalas de los planos que nadie supo leer.', porcentajin: 'Soy los porcentajes de las rebajas mal calculadas.', incognita_x: 'Soy la x que se quedó sin buscar.', polinomio_mutante: 'Soy los términos que se mezclaron sin orden.', equilibrius: 'Soy la balanza que se desequilibró al despejar.', despejador_oscuro: 'Soy cada ecuación que se dejó a medias.', pendientor: 'Soy las gráficas que se miraron sin entender.', parabola_vortice: 'Soy las funciones que nadie volvió a dibujar.', mediana_traviesa: 'Soy la mediana que siempre confunden con la media.', grafico_tramposo: 'Soy los gráficos engañosos que todos se creyeron.', dado_caotico: 'Soy el azar que nadie se paró a contar.', ruleta_imposible: 'Soy las probabilidades que nunca se calcularon.', cuadradon: 'Soy las áreas que se midieron a ojo.', perimetrax: 'Soy los perímetros que nadie quiso recorrer.', centimetrin: 'Soy las unidades que se pasaron sin convertir.', unidad_perdida: 'Soy las medidas que alguien escribió sin unidad.', decimalin: 'Soy los decimales que se ordenaron mal.', coma_flotante: 'Soy cada coma decimal fuera de su sitio.'};
  var HABILIDAD = { galois: 'eliminar', sophie_germain: 'eliminar', al_juarismi: 'eliminar', gauss: 'doble', fibonacci: 'doble', hipatia: 'escudo', euler: 'pista', emmy_noether: 'pista', ada_lovelace: 'pista', ramanujan: 'pista', fermat: 'pista' };
  var DESC_HAB = { eliminar: 'descarta una respuesta incorrecta', doble: 'tu próximo acierto vale doble', escudo: 'el próximo fallo no te quita vida', pista: 'muestra una pista del reto', cura: 'recuperas 1 corazón' };
  // Vibración en móviles (ajustes → «Vibración»)
  var MOVIL = matchMedia('(max-width: 760px)');
  function retrasoExpl() { return REDUCIDO ? 0 : MOVIL.matches ? 700 : 350; }
  function vibrar(p) { try { if (opcion('vibracion', true) && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  // Número de daño grande que salta sobre el enemigo (crit: más grande y dorado)
  function golpe(txt, crit) { var B = G.batalla; if (!B) return; B.golpes = B.golpes || []; B.golpes.push({ txt: txt, t: G.t, crit: !!crit }); B.golpeT = G.t; }
  // Contraataque: en los jefes, acertar antes de que se llene la barra de carga da monedas extra
  function cargaActiva(B) { return B && B.jefe && B.tipo !== 'final' && G.dif !== 'explorador' && opcion('carga', true); }
  // Poder de cada familia de cartas en el mazo (se usa tantas veces por combate como el nivel de la carta)
  var EFECTO = { patrimonio: { t: 'escudo', ico: '🛡' }, historia: { t: 'pista', ico: '📜' }, tradicion: { t: 'cura', ico: '❤' }, devocion: { t: 'eliminar', ico: '✦' }, campina: { t: 'doble', ico: '🌾' } };
  var MUS = window.GaloisMusica || { peligro: function () {}, aviso: function () {}, tocar: function () {}, fase: function () {}, parar: function () {}, activar: function () {}, activa: function () { return false; }, volumen: function () { return 0; } };
  var DIF = { explorador: 0, aventurero: 1, maestro: 2 };
  var F = window.GaloisFlujo;
  // Opciones de flujo: dificultad adaptativa y avance automático tras acertar (activadas por defecto)
  function opcion(k, def) { try { var v = localStorage.getItem('galoisLegacy.' + k); return v == null ? def : v === '1'; } catch (e) { return def; } }
  function fijarOpcion(k, v) { try { localStorage.setItem('galoisLegacy.' + k, v ? '1' : '0'); } catch (e) {} }
  // Genera una pregunta de un mundo y etapa concretos (para adaptar la dificultad, sustituir fallos y repasar)
  function regenerar(q, nivel, conCuaderno) {
    var o = q.origen; if (!o) return null;
    var nq = generar(o.m, o.e, nivel, q.gfase || (o.e === 5 ? Math.min(3, q.fase || 1) : 0)); if (!nq) return null;
    nq.fase = q.fase; nq.gfase = q.gfase; nq.tuyo = q.tuyo; if (conCuaderno) nq.cuaderno = q.cuaderno;
    return nq;
  }
  function generar(m, e, dif, fase) {
    var g = RT.generadores[m + '-' + e]; if (!g) return null;
    var x = e === 5 ? g(dif, fase || 1) : g(dif, 0);
    x.origen = { m: m, e: e }; x.dif = dif; if (e === 5) x.fase = fase || 1;
    return x;
  }
  var FASES = ['', 'Descubrir la regla', 'Resolver el desafío', 'Explicar y transferir'];

  /* ---------- Estado global ---------- */
  var G = {
    heroeId: 'galois', dif: 'aventurero', mundo: null, modo: 'campina', t: 0,
    jug: { x: 0, y: 0, dir: 'down', anim: 'idle', t0: 0 }, cam: { x: 0, y: 0 },
    teclas: {}, tactil: { dx: 0, dy: 0 }, correr: false, sonido: true,
    recogidos: {}, hablado: {}, batalla: null, dialogo: null,
    base: 'mapa', tab: null   // base: 'tablero' (tocar paradas) o 'mapa' (exploración libre)
  };
  function heroesTodos() { return GD.heroes.concat(GD.aliados); }
  function estado() { return C.rpg.estado(); }
  var pruebaHechas = {};
  function hecha(m, e) { if (PRUEBA && pruebaHechas[m + '-' + e]) return true; var a = estado().aventuras[m + '-' + e]; return !!(a && a.hecha); }
  function docente() { try { return localStorage.getItem('galoisLegacy.docente') === '1'; } catch (e) { return false; } }
  var CAM = window.GaloisCaminos || { vecinos: function (m) { return m > 1 ? [{ id: m - 1, km: 0 }] : []; }, pintar: function () {} };
  // Camino no lineal: Fuentes (1) está abierto; cada pueblo se abre al vencer al jefe de un pueblo vecino.
  function desbloqueado(m) { return m === 1 || docente() || CAM.vecinos(m).some(function (v) { return hecha(v.id, 5); }); }
  function lugar(id) { var w = D.mundos[id - 1]; return w ? w.lugar : ''; }
  function todosHechos() { return D.mundos.every(function (w) { return hecha(w.id, 5); }); }
  function pendiente(m) { for (var e = 1; e <= 5; e++) if (!hecha(m, e)) return e; return 0; }

  /* ---------- Sonido (sintetizado, sin archivos) ---------- */
  var AC = null;
  function tono(f, d, tipo, v, cuando) {
    if (!G.sonido) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (cuando || 0);
    o.type = tipo || 'square'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(v || .06, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d);
  }
  var SFX = {
    ok: function () { tono(660, .1); tono(880, .12, 'square', .06, .09); tono(1320, .15, 'square', .05, .18); },
    mal: function () { tono(220, .18, 'sawtooth', .05); tono(160, .25, 'sawtooth', .05, .12); },
    golpe: function () { tono(120, .12, 'triangle', .1); },
    cofre: function () { [523, 659, 784, 1046].forEach(function (f, i) { tono(f, .14, 'square', .05, i * .09); }); },
    paso: function () { tono(90, .03, 'triangle', .02); },
    habla: function () { tono(440 + Math.random() * 80, .03, 'square', .02); },
    victoria: function () { [523, 659, 784, 659, 784, 1046].forEach(function (f, i) { tono(f, .16, 'square', .05, i * .12); }); }
  };

  /* ---------- Lienzo ---------- */
  var cv = $('lienzo'), ctx = cv.getContext('2d'), ESC = 3, VW = 320, VH = 200;
  function ajustar() {
    var w = innerWidth, h = innerHeight;
    ESC = Math.max(2, Math.floor(Math.min(w, h) / 210));
    VW = Math.ceil(w / ESC); VH = Math.ceil(h / ESC);
    cv.width = VW; cv.height = VH; cv.style.width = VW * ESC + 'px'; cv.style.height = VH * ESC + 'px';
    ctx.imageSmoothingEnabled = false;
  }
  addEventListener('resize', ajustar);

  /* ---------- Mundo cargado ---------- */
  var W = null, capas = [], solidos = null, edificios = [], vecinos = [], cofres = [], enemigos = [], fragmentos = [], jefe = null;
  function cargarMundo(id) {
    var def = MW.lista.find(function (m) { return m.id === id; }), wd = D.mundos[id - 1];
    W = { def: def, datos: wd, id: id };
    var uf = window.GaloisArte && GaloisArte.fondo && GaloisArte.fondo(id);
    if (uf) { var im = new Image(), Wc = W; im.onload = function () { Wc.fondoImg = im; }; im.src = uf; W.fondoFoco = GaloisArte.foco ? GaloisArte.foco(id) : 0.5; }
    G.mundo = id; G.recogidos = {}; G.hablado = {};
    // capas de tiles (dos fotogramas para agua y trigo)
    capas = [0, 1].map(function (f) {
      var c = document.createElement('canvas'); c.width = MW.W * T; c.height = MW.H * T; var x = c.getContext('2d');
      for (var j = 0; j < MW.H; j++) for (var i = 0; i < MW.W; i++) x.drawImage(E.tile(def.mapa.t[j][i], i, j, f), i * T, j * T);
      return c;
    });
    solidos = []; for (var j = 0; j < MW.H; j++) { solidos.push([]); for (var i = 0; i < MW.W; i++) solidos[j].push(E.solido(def.mapa.t[j][i])); }
    edificios = def.edificios.map(function (b, k) {
      var ed = E.edificio(b.t, b.o); for (var j2 = b.y; j2 < b.y + ed.h; j2++) for (var i2 = b.x; i2 < b.x + ed.w; i2++) if (solidos[j2]) solidos[j2][i2] = !(b.paso && b.paso.indexOf(i2 - b.x) >= 0);
      return Object.assign({ k: k, w: ed.w, h: ed.h }, b);
    });
    var fsal = def.salida; solidos[fsal[1]][fsal[0]] = false;
    vecinos = def.vecinos.map(function (v) { return Object.assign({ hoja: E.hojaVecino(v.v), px: v.x * T + 8, py: v.y * T + 14, dirA: v.dir || 'down' }, v); });
    cofres = def.cofres.map(function (c) { return Object.assign({ abierto: estado().cofres.indexOf(c.id) >= 0, anim: 0 }, c); });
    fragmentos = def.fragmentos.map(function (p, i) { return { i: i, x: p[0] * T + 8, y: p[1] * T + 10 }; });
    G.jug.x = def.inicio[0] * T + 8; G.jug.y = def.inicio[1] * T + 14; G.jug.dir = 'up'; G.jug.salto = null; G.jug.golpe = 0; G.jug.alto = 0; particulas = [];
    prepararEnemigos(); enVista = {};
    G.base = modoLibre() ? 'mapa' : 'tablero'; G.tab = null; G.tabEncuadre = 0; G.modo = G.base; MUS.tocar('mundo', { mundo: id });
    $('campina').hidden = true; $('hud').hidden = false; $('controles').hidden = enTablero() || !tactilVisible(); $('pueblo').hidden = !enTablero();
    if (enTablero()) prepararEnemigos();
    actualizarHUD(); pintarTablero();
    var e = pendiente(id);
    mostrarAviso(wd.lugar, e ? wd.aventuras[e - 1].nombre : '★');
  }
  function prepararEnemigos() {
    var def = W.def, wd = W.datos, p = pendiente(W.id), todo = p === 0;
    enemigos = [];
    var ver = function (e) { return p === e || todo || (G.base === 'tablero' && !hecha(W.id, e)); };
    if (ver(2)) enemigos.push(nuevoEnemigo(wd.enemigos[0], def.enemigo2, 2, false));
    if (ver(4)) enemigos.push(nuevoEnemigo(wd.enemigos[1], def.minijefe, 4, false));
    jefe = nuevoEnemigo(wd.jefe, def.jefe, 5, true);
  }
  function nuevoEnemigo(id, pos, etapa, esJefe) {
    return { id: id, etapa: etapa, jefe: esJefe, hoja: S.hojaEnemigo(id, esJefe ? { jefe: true, fase: 1 } : null), x0: pos[0] * T + 8, y0: pos[1] * T + 14, x: pos[0] * T + 8, y: pos[1] * T + 14, vx: 0, vy: 0, cambio: 0 };
  }

  /* ---------- Colisiones ---------- */
  function libre(x, y) {
    var pts = [[x - 5, y - 4], [x + 5, y - 4], [x - 5, y], [x + 5, y]];
    for (var k = 0; k < 4; k++) { var i = Math.floor(pts[k][0] / T), j = Math.floor(pts[k][1] / T); if (i < 0 || j < 0 || i >= MW.W || j >= MW.H) return false; if (solidos[j][i]) return false; }
    for (var v = 0; v < vecinos.length; v++) if (Math.abs(vecinos[v].px - x) < 10 && Math.abs(vecinos[v].py - y) < 7) return false;
    for (var c = 0; c < cofres.length; c++) if (Math.abs(cofres[c].x * T + 8 - x) < 11 && Math.abs(cofres[c].y * T + 12 - y) < 8) return false;
    if (jefe && Math.abs(jefe.x - x) < 18 && Math.abs(jefe.y - y) < 9) return false;
    return true;
  }

  /* ---------- Entrada ---------- */
  var MAPA_TECLAS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
  addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (MAPA_TECLAS[e.code]) { G.teclas[MAPA_TECLAS[e.code]] = true; if (G.modo === 'mapa') e.preventDefault(); }
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') G.correr = true;
    if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') && !e.repeat) { if (G.modo === 'mapa') { e.preventDefault(); accion(); } else if (G.modo === 'dialogo') { e.preventDefault(); avanzarDialogo(); } }
    if ((e.code === 'KeyX' || e.code === 'KeyJ') && !e.repeat && G.modo === 'mapa') atacar();
    if ((e.code === 'KeyC' || e.code === 'KeyK') && !e.repeat && G.modo === 'mapa') saltar();
    if (e.code === 'Escape' && (G.modo === 'mapa' || G.modo === 'tablero')) abrirMenu('misiones');
    if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat && G.modo === 'tablero' && !(e.target && e.target.tagName === 'BUTTON')) { e.preventDefault(); var bv = $('puVamos'); if (bv) bv.click(); }
    if (G.modo === 'batalla' && G.batalla && !e.repeat) tecladoBatalla(e);
  });
  // Atajos en combate: 1-4 eligen respuesta, Intro/Espacio continúan; en Maestro se escribe con el teclado
  var TECLA_NUM = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3 };
  function tecladoBatalla(e) {
    var B = G.batalla, enBoton = e.target && e.target.tagName === 'BUTTON';
    if (!$('rExpl').hidden) { if ((e.code === 'Enter' || e.code === 'Space') && !enBoton && $('rSeguir')) { e.preventDefault(); $('rSeguir').click(); } return; }
    if (B.respondida || B.terminado) return;
    if (escribir()) {
      var out = $('rEntrada'); if (!out) return;
      if (/^[0-9]$/.test(e.key) && out.textContent.length < 8) out.textContent += e.key;
      else if (e.key === '-' || e.key === '−') out.textContent += '−';
      else if ((e.key === ',' || e.key === '.' || e.key === '/') && out.textContent.length < 8) out.textContent += e.key === '/' ? '/' : ',';
      else if (e.key === 'Backspace') out.textContent = out.textContent.slice(0, -1);
      else if (e.code === 'Enter' && !enBoton) { e.preventDefault(); responder(out.textContent); }
      return;
    }
    var n = TECLA_NUM[e.code]; if (n == null) return;
    var ops = $('rOpciones').querySelectorAll('.op'); if (ops[n] && !ops[n].disabled) { e.preventDefault(); ops[n].click(); }
  }
  addEventListener('keyup', function (e) { if (MAPA_TECLAS[e.code]) G.teclas[MAPA_TECLAS[e.code]] = false; if (/Shift/.test(e.code)) G.correr = false; });
  function tactilVisible() { try { var v = localStorage.getItem('galoisLegacy.tactil'); if (v) return v === '1'; } catch (e) {} return matchMedia('(pointer: coarse)').matches; }
  // cruceta táctil
  (function () {
    var pad = $('cruceta'), activo = null;
    function mover(ev) {
      var r = pad.getBoundingClientRect(), t = ev.touches ? ev.touches[0] : ev, dx = t.clientX - (r.left + r.width / 2), dy = t.clientY - (r.top + r.height / 2), n = Math.hypot(dx, dy);
      if (n < 8) { G.tactil.dx = G.tactil.dy = 0; return; }
      G.tactil.dx = dx / n; G.tactil.dy = dy / n; G.correr = n > r.width * .42;
    }
    function fin() { G.tactil.dx = G.tactil.dy = 0; G.correr = false; activo = null; }
    pad.addEventListener('pointerdown', function (e) { activo = e.pointerId; pad.setPointerCapture(e.pointerId); mover(e); e.preventDefault(); });
    pad.addEventListener('pointermove', function (e) { if (activo === e.pointerId) mover(e); });
    pad.addEventListener('pointerup', fin); pad.addEventListener('pointercancel', fin);
    $('botonB').addEventListener('pointerdown', function (e) { e.preventDefault(); if (G.modo === 'mapa') atacar(); });
    $('botonS').addEventListener('pointerdown', function (e) { e.preventDefault(); if (G.modo === 'mapa') saltar(); });
    $('botonA').addEventListener('pointerdown', function (e) { e.preventDefault(); if (G.modo === 'mapa') accion(); else if (G.modo === 'dialogo') avanzarDialogo(); });
  })();
  cv.addEventListener('pointerdown', function () { if (G.modo === 'dialogo') avanzarDialogo(); });

  /* ---------- Bucle ---------- */
  var ultimo = performance.now();
  function bucle(ahora) {
    var dt = Math.min(.05, (ahora - ultimo) / 1000); ultimo = ahora; G.t += dt;
    if (G.modo === 'tablero' || (G.modo === 'dialogo' && enTablero())) { actualizarTablero(); dibujarTablero(); ctx.fillStyle = '#0c1424'; ctx.fillRect(0, 0, VW, VH); }
    else if (G.modo === 'mapa' || G.modo === 'dialogo') { if (G.modo === 'mapa') actualizarMapa(dt); actualizarEnemigos(dt); dibujarMapa(); }
    else if (G.modo === 'batalla') { actualizarBatalla(dt); dibujarBatalla(); }
    else if (G.modo === 'campina') { ctx.fillStyle = '#0c1424'; ctx.fillRect(0, 0, VW, VH); }
    requestAnimationFrame(bucle);
  }

  var pasoT = 0;
  function actualizarMapa(dt) {
    var dx = (G.teclas.right ? 1 : 0) - (G.teclas.left ? 1 : 0) + G.tactil.dx, dy = (G.teclas.down ? 1 : 0) - (G.teclas.up ? 1 : 0) + G.tactil.dy;
    var n = Math.hypot(dx, dy), J = G.jug, anim = 'idle';
    if (J.salto) { var u = Math.min(1, (G.t - J.salto.t) / .5); J.x = J.salto.x0 + (J.salto.x1 - J.salto.x0) * u; J.y = J.salto.y0 + (J.salto.y1 - J.salto.y0) * u; J.alto = Math.sin(u * Math.PI) * (J.salto.x1 === J.salto.x0 && J.salto.y1 === J.salto.y0 ? 5 : 12); if (u >= 1) { J.salto = null; J.alto = 0; J.anim = 'idle'; } }
    else if (J.golpe && G.t - J.golpe < .5) { /* atacando: quieto */ }
    else if (n > .2) {
      dx /= Math.max(1, n); dy /= Math.max(1, n);
      var v = (G.correr ? 105 : 62) * dt;
      if (Math.abs(dx) > Math.abs(dy)) J.dir = dx > 0 ? 'right' : 'left'; else J.dir = dy > 0 ? 'down' : 'up';
      var nx = J.x + dx * v, ny = J.y + dy * v;
      if (libre(nx, J.y)) J.x = nx; if (libre(J.x, ny)) J.y = ny;
      anim = G.correr ? 'run' : 'walk';
      pasoT += dt; if (pasoT > (G.correr ? .18 : .28)) { pasoT = 0; SFX.paso(); }
    }
    if (!J.salto && !(J.golpe && G.t - J.golpe < .5) && anim !== J.anim) { J.anim = anim; J.t0 = G.t; }
    particulas = particulas.filter(function (q) { return G.t - q.t < .5; });
    // recoger fragmentos (solo si la aventura 1 está activa y ya se habló con el vecino)
    if (pendiente(W.id) === 1 && G.hablado.mision1) fragmentos.forEach(function (f) { var cerca = Math.abs(f.x - J.x) < 10 && Math.abs(f.y - J.y) < 12; if (G.tragaUlt === f.i && !cerca) G.tragaUlt = null; if (!G.recogidos[f.i] && cerca && !G.tragaAbierta && G.tragaUlt !== f.i) { G.teclas = {}; abrirTragaperras(f.i); } });
    // salida
    var s = W.def.salida; if (Math.abs(J.x - (s[0] * T + 8)) < 12 && J.y > s[1] * T + 6) { abrirCampina(); return; }
    // enemigos
    if (!J.salto) enemigos.forEach(function (e) { if (Math.abs(e.x - J.x) < 13 && Math.abs(e.y - J.y) < 10) iniciarAventura(e.etapa, e); });
    // cámara
    G.cam.x = Math.max(0, Math.min(MW.W * T - VW, J.x - VW / 2)); G.cam.y = Math.max(0, Math.min(MW.H * T - VH, J.y - VH / 2));
    if (MW.W * T < VW) G.cam.x = (MW.W * T - VW) / 2; if (MW.H * T < VH) G.cam.y = (MW.H * T - VH) / 2;
    vigilarPeligro();
  }
  /* La música reacciona a los enemigos: acorde al aparecer en pantalla y tensión según la distancia. */
  var enVista = {};
  function vigilarPeligro() {
    var J = G.jug, max = 0, jefeV = false, ahora = {};
    enemigos.concat(jefe ? [jefe] : []).forEach(function (e) {
      var vis = e.x > G.cam.x - 8 && e.x < G.cam.x + VW + 8 && e.y > G.cam.y - 8 && e.y < G.cam.y + VH + 24;
      if (!vis) return;
      var k = e.etapa + (e.jefe ? 'j' : ''); ahora[k] = true;
      if (!enVista[k]) MUS.aviso && MUS.aviso(e.jefe);
      var d = Math.hypot(e.x - J.x, e.y - J.y), n = Math.max(.25, Math.min(1, 1 - (d - 24) / 180));
      if (e.jefe && pendiente(W.id) < 5 && pendiente(W.id) > 0) n = Math.min(n, .4);   // jefe aún no disponible: solo inquieta
      if (e.aturdido > G.t) n *= .5;
      if (n > max) max = n; if (e.jefe) jefeV = true;
    });
    enVista = ahora;
    MUS.peligro && MUS.peligro(max, jefeV);
    MUS.misterio && MUS.misterio(Object.keys(ahora).length > 0 && max < .6, jefeV);
    G.peligro = max;
  }
  function actualizarEnemigos(dt) {
    enemigos.forEach(function (e) {
      if (e.aturdido > G.t) return;
      e.cambio -= dt;
      if (e.cambio <= 0) { e.cambio = 1 + Math.random() * 1.5; var a = Math.random() * Math.PI * 2; e.vx = Math.random() < .3 ? 0 : Math.cos(a) * 22; e.vy = Math.random() < .3 ? 0 : Math.sin(a) * 22; }
      var nx = e.x + e.vx * dt, ny = e.y + e.vy * dt;
      if (Math.hypot(nx - e.x0, ny - e.y0) < 34 && libre(nx, ny)) { e.x = nx; e.y = ny; } else e.cambio = 0;
    });
  }

  /* ---------- Atacar y saltar en la exploración ---------- */
  var particulas = [];
  function atacar() {
    var J = G.jug; if (J.salto || (J.golpe && G.t - J.golpe < .5)) return;
    J.golpe = G.t; J.anim = 'attack'; J.t0 = G.t; SFX.golpe();
    var p = delante();
    enemigos.forEach(function (e) { if (Math.abs(e.x - p.x) < 18 && Math.abs(e.y - 6 - p.y) < 18 && !(e.aturdido > G.t)) { e.aturdido = G.t + 3; e.sorpresa = true; e.vx = e.vy = 0; mostrarAviso('¡Enemigo aturdido!', 'Tócalo ahora: empezarás el combate con un escudo.'); SFX.ok(); } });
    var i = Math.floor(p.x / T), j = Math.floor((p.y + 2) / T), ch = W.def.mapa.t[j] && W.def.mapa.t[j][i];
    if (ch && E.TILES[ch] && E.TILES[ch].cortable) {
      W.def.mapa.t[j][i] = '.'; solidos[j][i] = false;
      capas.forEach(function (c, f) { c.getContext('2d').drawImage(E.tile('.', i, j, f), i * T, j * T); });
      for (var k = 0; k < 10; k++) particulas.push({ x: i * T + 8, y: j * T + 8, vx: (Math.random() - .5) * 30, vy: -Math.random() * 25, t: G.t, c: k % 2 ? '#3f7a2a' : '#87c45a' });
      SFX.paso();
    }
  }
  function saltar() {
    var J = G.jug; if (J.salto || (J.golpe && G.t - J.golpe < .5)) return;
    var d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[J.dir], x1 = J.x + d[0] * 32, y1 = J.y + d[1] * 32;
    // se puede saltar por encima de obstáculos bajos (vallas, rocas, macetas) si se cae en sitio libre
    var ok = libre(x1, y1);
    for (var s = 4; ok && s < 32; s += 4) { var x = J.x + d[0] * s, y = J.y + d[1] * s - 2, i = Math.floor(x / T), j = Math.floor(y / T), ch = W.def.mapa.t[j] && W.def.mapa.t[j][i]; if (solidos[j] && solidos[j][i] && !E.saltable(ch)) ok = false; }
    if (!ok) { x1 = J.x; y1 = J.y; }
    J.salto = { t: G.t, x0: J.x, y0: J.y, x1: x1, y1: y1 }; J.anim = 'jump'; J.t0 = G.t; tono(330, .08, 'square', .04); tono(495, .1, 'square', .04, .06);
  }

  /* ---------- Interacción ---------- */
  function delante() { var J = G.jug, d = { up: [0, -12], down: [0, 12], left: [-12, 0], right: [12, 0] }[J.dir]; return { x: J.x + d[0], y: J.y - 4 + d[1] }; }
  function vecinoMision() { return vecinos.find(function (v) { return v.aventura === 1; }); }
  function accion() {
    var p = delante(), J = G.jug;
    var v = vecinos.find(function (v) { return Math.abs(v.px - p.x) < 12 && Math.abs(v.py - 6 - p.y) < 14; });
    if (v) { v.dirA = { up: 'down', down: 'up', left: 'right', right: 'left' }[J.dir]; return hablar(v); }
    var c = cofres.find(function (c) { return Math.abs(c.x * T + 8 - p.x) < 12 && Math.abs(c.y * T + 8 - p.y) < 12; });
    if (c) return abrirCofre(c);
    if (jefe && Math.abs(jefe.x - p.x) < 22 && Math.abs(jefe.y - 10 - p.y) < 22) return hablarJefe();
    var i = Math.floor(p.x / T), j = Math.floor((p.y + 2) / T);
    var b = edificios.find(function (b) { return i >= b.x && i < b.x + b.w && j >= b.y && j < b.y + b.h; });
    if (b) {
      if (b.obra && pendiente(W.id) === 3) return dialogo([{ quien: b.nombre, txt: W.datos.aventuras[2].historia + ' Resuelve los retos para reconstruirlo.' }], function () { iniciarAventura(3); });
      if (b.obra && pendiente(W.id) < 3) return dialogo([{ quien: b.nombre, txt: 'Está en obras: hay andamios y piezas por colocar. Vuelve cuando hayas avanzado en las aventuras anteriores.' }]);
      return dialogo([{ quien: b.nombre || 'Edificio', txt: b.texto || 'Una casa encalada con rejas de forja y macetas.' }]);
    }
  }
  function hablar(v) {
    var wd = W.datos, p = pendiente(W.id);
    if (v.tienda) return dialogo(v.dialogo.map(function (t) { return { quien: v.nombre, txt: t, v: v }; }), function () { abrirMenu('tienda'); });
    if (v.aventura === 1 && p === 1) {
      var n = Object.keys(G.recogidos).length;
      if (!G.hablado.mision1) { G.hablado.mision1 = true; return dialogo(v.dialogo.map(function (t) { return { quien: v.nombre, txt: t, v: v }; }), function () { actualizarHUD(); }); }
      if (n < 3) return dialogo([{ quien: v.nombre, txt: v.pedido + ' (' + n + '/3)', v: v }]);
      return dialogo([{ quien: v.nombre, txt: v.listo, v: v }], function () { iniciarAventura(1, null, v); });
    }
    if (v.aventura === 1 && p > 1) return dialogo([{ quien: v.nombre, txt: p === 0 ? '¡Has restaurado la pieza del Compás de este mundo! Gracias, ' + heroe().corto + '.' : 'Sigue adelante: ' + wd.aventuras[p - 1].historia, v: v }]);
    dialogo(v.dialogo.map(function (t) { return { quien: v.nombre, txt: t, v: v }; }));
  }
  function hablarJefe() {
    var p = pendiente(W.id);
    if (p > 0 && p < 5) return dialogo([{ quien: NOMBRE_ENEMIGO[W.datos.jefe], txt: '¡Ja! Aún no puedes desafiarme. Completa antes las aventuras de este mundo (te quedan ' + (5 - p) + ').' }]);
    dialogo([{ quien: NOMBRE_ENEMIGO[W.datos.jefe], txt: OLVIDO[W.datos.jefe] || '' }, { quien: NOMBRE_ENEMIGO[W.datos.jefe], txt: W.datos.aventuras[4].historia + ' ¡Prepárate para un combate en tres fases!' }], function () { iniciarAventura(5, jefe); });
  }
  function abrirCofre(c) {
    if (c.abierto) return dialogo([{ quien: 'Cofre', txt: 'Este cofre ya está vacío.' }]);
    dialogo([{ quien: 'Cofre del saber', txt: 'Un cofre cerrado con un candado numérico. Resuelve un reto para abrirlo.' }], function () { iniciarAventura(0, null, null, c); });
  }

  /* ---------- Diálogos ---------- */
  function dialogo(lineas, alFinal) { G.dialogo = { l: lineas, i: 0, fin: alFinal, letras: 0 }; G.modo = 'dialogo'; pintarDialogo(); }
  function pintarDialogo() {
    var d = G.dialogo, l = d.l[d.i];
    $('dialogo').hidden = false; $('dQuien').textContent = l.quien; $('dTexto').textContent = '';
    var txt = l.txt, k = 0; clearInterval(d.int);
    if (REDUCIDO) { $('dTexto').textContent = txt; return; }
    d.int = setInterval(function () { k += 2; $('dTexto').textContent = txt.slice(0, k); if (k % 6 === 0) SFX.habla(); if (k >= txt.length) clearInterval(d.int); }, 22);
  }
  function avanzarDialogo() {
    var d = G.dialogo; if (!d) return;
    var l = d.l[d.i]; if ($('dTexto').textContent.length < l.txt.length) { clearInterval(d.int); $('dTexto').textContent = l.txt; return; }
    d.i++; if (d.i < d.l.length) return pintarDialogo();
    $('dialogo').hidden = true; G.dialogo = null; G.modo = G.base; pintarTablero(); if (d.fin) d.fin();
  }
  $('dialogo').addEventListener('click', avanzarDialogo);

  /* ---------- Avisos ---------- */
  var avisoT = null;
  function mostrarAviso(t, sub) { var a = $('aviso'); a.innerHTML = '<b>' + esc(t) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : ''); a.hidden = false; a.classList.remove('sale'); void a.offsetWidth; a.classList.add('sale'); clearTimeout(avisoT); avisoT = setTimeout(function () { a.hidden = true; }, 3800); }

  /* =====================================================================
     AVENTURAS Y COMBATES
     ===================================================================== */
  function heroe() { return heroesTodos().find(function (h) { return h.id === G.heroeId; }) || GD.heroes[0]; }
  function vidasMax() { return Math.min(6, 3 + Math.floor((estado().nivel - 1) / 3)); }
  function iniciarAventura(etapa, enem, vecino, cofre) {
    var wd = W.datos, dif = DIF[G.dif], qs;
    var ec = cofre ? 1 + Math.floor(Math.random() * 3) : etapa;
    if (cofre) qs = RT.preguntas(W.id, ec, dif).slice(0, 1);
    else qs = RT.preguntas(W.id, etapa, dif);
    qs.forEach(function (x) { x.origen = { m: W.id, e: ec }; x.dif = dif; });
    var tipo = cofre ? 'cofre' : etapa === 1 ? 'exploracion' : etapa === 3 ? 'construccion' : 'combate';
    var enemigoId = etapa === 2 ? wd.enemigos[0] : etapa === 4 ? wd.enemigos[1] : etapa === 5 ? wd.jefe : null;
    var B = G.batalla = {
      etapa: etapa, tipo: tipo, cofre: cofre, preguntas: qs, i: 0, errores: 0, aciertos: 0, necesarios: qs.length,
      vidas: vidasMax(), vidasMax: vidasMax(), fase: etapa === 5 ? 1 : 0, enemigoId: enemigoId, jefe: etapa === 5,
      hojaE: enemigoId ? S.hojaEnemigo(enemigoId, etapa === 5 ? { jefe: true, fase: 1 } : null) : null,
      hojaV: vecino ? vecino.hoja : (tipo === 'construccion' || tipo === 'cofre') ? null : null,
      hA: 'idle', hT: 0, eA: 'idle', eT: 0, proy: [], textos: [], sacudir: 0,
      escudo: false, doble: false, habUsada: false, pistasUsadas: 0, ent: enem, terminado: false,
      racha: 0, mejorRacha: 0, seguidos: 0, nivel: dif, base: dif, buenas: 0, flash: 0
    };
    if (enemigoId) B.introT = G.t;
    if (enem && enem.sorpresa && !enem.jefe) { B.escudo = true; B.textos.push({ txt: '¡SORPRESA! 🛡', t: G.t, lado: 'c' }); enem.sorpresa = false; }
    G.modo = 'batalla'; G.teclas = {}; MUS.tocar(etapa === 5 ? 'jefe' : tipo === 'combate' ? 'combate' : 'reto', { mundo: W.id }); enVista = {}; G.tactil.dx = G.tactil.dy = 0;
    $('controles').hidden = true; $('hud').hidden = true; $('aviso').hidden = true; $('pueblo').hidden = true; $('reto').hidden = false;
    var titulo = cofre ? 'Cofre del saber' : 'Aventura ' + etapa + ' · ' + wd.aventuras[etapa - 1].nombre;
    $('rTitulo').textContent = titulo;
    $('rTipo').textContent = cofre ? 'Reto del candado' : wd.aventuras[etapa - 1].tipo + (enemigoId ? ' contra ' + NOMBRE_ENEMIGO[enemigoId] : '');
    siguientePregunta();
  }

  /* Reto diario y repaso del cuaderno: preguntas de varios mundos en un combate contra la Sombra del Olvido. */
  function iniciarPractica(plan, modo, enemigo) {
    if (!plan || !plan.length) return mostrarAviso('No hay nada que repasar', 'Tu cuaderno de errores está vacío. ¡Buen trabajo!');
    if (!W) cargarMundo(G.mundo && desbloqueado(G.mundo) ? G.mundo : 1);
    $('menu').hidden = true; $('campina').hidden = true;
    var dif = DIF[G.dif], qs = plan.map(function (p) { var x = generar(p.m, p.e, dif, p.fase); if (x) x.cuaderno = p.cuaderno; return x; }).filter(Boolean);
    var B = G.batalla = {
      etapa: 0, tipo: 'practica', modo: modo, plan: plan, preguntas: qs, i: 0, errores: 0, aciertos: 0, necesarios: qs.length,
      vidas: vidasMax(), vidasMax: vidasMax(), fase: 0, enemigoId: enemigo || 'despejador_oscuro', jefe: false,
      hojaE: S.hojaEnemigo(enemigo || 'despejador_oscuro', null), hA: 'idle', hT: 0, eA: 'idle', eT: 0, proy: [], textos: [], sacudir: 0,
      escudo: false, doble: false, habUsada: false, pistasUsadas: 0, terminado: false,
      racha: 0, mejorRacha: 0, seguidos: 0, nivel: dif, base: dif, buenas: 0, corregidos: 0, flash: 0, introT: G.t
    };
    G.modo = 'batalla'; G.teclas = {}; G.tactil.dx = G.tactil.dy = 0; MUS.tocar('combate', { mundo: W.id });
    $('controles').hidden = true; $('hud').hidden = true; $('aviso').hidden = true; $('pueblo').hidden = true; $('reto').hidden = false;
    $('rTitulo').textContent = modo === 'diario' ? '🔥 Reto diario' : modo === 'eco' ? '👻 Eco del olvido' : '📓 Repaso del cuaderno';
    $('rTipo').textContent = modo === 'diario' ? '5 retos mezclados' : modo === 'eco' ? 'Retos que se te resistieron en ' + W.datos.lugar : 'Tus errores';
    siguientePregunta();
  }
  /* ---------- Jefe final: la Sombra del Olvido en el Archivo de Galois ---------- */
  var FINAL = { x: 33, y: 31, nombre: 'El Archivo de Galois',
    fases: ['', 'Lo que se cuenta', 'Lo que se reparte', 'Lo que se busca', 'Lo que olvidaste'],
    grupos: [[1, 2, 3, 13], [4, 5, 11, 12], [6, 7, 8, 9, 10]],
    voces: ['', 'Lo primero que se olvida: contar.', '¿Cuánto de esto recordarás en un año?', 'Los patrones son lo último que se pierde.', 'Tus errores. Los guardé para ti.'] };
  function finalAbierto() { return todosHechos() || docente(); }
  function piezas() { return D.mundos.filter(function (w) { return hecha(w.id, 5); }).length; }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function planFinal() {
    var dif = DIF[G.dif], qs = [];
    FINAL.grupos.forEach(function (ws, k) { barajar(ws).slice(0, 3).forEach(function (m) { var x = generar(m, 2 + Math.floor(Math.random() * 3), dif); if (x) { x.fase = k + 1; qs.push(x); } }); });
    var vistos = {}, cu = F.pendientes().concat(F.cuaderno()).filter(function (c) { if (vistos[c.id]) return false; vistos[c.id] = 1; return true; }).slice(0, 3);
    cu.forEach(function (c) { var x = generar(c.m, c.e, dif, c.e === 5 ? Math.min(3, c.fase || 1) : 0); if (x) { x.gfase = x.fase; x.fase = 4; x.cuaderno = c.id; x.tuyo = true; qs.push(x); } });
    var n4 = qs.filter(function (x) { return x.fase === 4; }).length;
    barajar(D.mundos.map(function (w) { return w.id; })).slice(0, 3 - n4).forEach(function (m) { var x = generar(m, 5, dif, 3); if (x) { x.gfase = 3; x.fase = 4; qs.push(x); } });
    return qs;
  }
  function iniciarFinal() {
    if (!finalAbierto()) return;
    if (!W) cargarMundo(G.mundo && desbloqueado(G.mundo) ? G.mundo : 1);
    $('menu').hidden = true; $('campina').hidden = true;
    var qs = planFinal(), dif = DIF[G.dif], vm = Math.min(8, vidasMax() + 2);
    G.batalla = {
      etapa: 0, tipo: 'final', preguntas: qs, i: 0, errores: 0, aciertos: 0, necesarios: qs.length,
      vidas: vm, vidasMax: vm, fase: 1, totalFases: 4, nombresFase: FINAL.fases, voces: FINAL.voces, enemigoId: 'despejador_oscuro', jefe: true,
      hojaE: S.hojaEnemigo('despejador_oscuro', { jefe: true, fase: 1 }), hA: 'idle', hT: 0, eA: 'idle', eT: 0, proy: [], textos: [], sacudir: 0,
      escudo: false, doble: false, habUsada: false, pistasUsadas: 0, terminado: false,
      racha: 0, mejorRacha: 0, seguidos: 0, nivel: dif, base: dif, buenas: 0, corregidos: 0, flash: 0, introT: G.t
    };
    G.modo = 'batalla'; G.teclas = {}; G.tactil.dx = G.tactil.dy = 0; MUS.tocar('jefe', { mundo: W.id }); MUS.fase(1);
    $('controles').hidden = true; $('hud').hidden = true; $('aviso').hidden = true; $('pueblo').hidden = true; $('reto').hidden = false;
    $('rTitulo').textContent = '✦ ' + FINAL.nombre;
    $('rTipo').textContent = 'La Sombra del Olvido';
    siguientePregunta();
  }
  function siguientePregunta() {
    var B = G.batalla; if (!B || B.terminado) return;
    var q = B.preguntas[B.i];
    if (!q) return victoria();
    clearTimeout(B.autoT);
    // Equilibrio reto-habilidad: si el nivel de la batalla ha cambiado, la pregunta se genera de nuevo a ese nivel
    if (opcion('adaptativa', true) && B.tipo !== 'cofre' && q.origen && q.dif !== B.nivel) {
      var nq = regenerar(q, B.nivel, true); if (nq) B.preguntas[B.i] = q = nq;
    }
    if (B.jefe && q.fase !== B.fase) cambiarFase(q.fase);
    B.q = q; B.opciones = construirOpciones(q); B.respondida = false;
    if (cargaActiva(B)) { var largo = String(q.texto || '').length + B.opciones.join('').length; B.cargaIni = G.t; B.cargaDur = Math.max(9, Math.min(22, 7 + largo * .06)); B.cargaLanzada = false; if (!B.cargaAvisada) { B.cargaAvisada = true; B.textos.push({ txt: '⚡ ¡Acierta antes de que cargue!', t: G.t + .3, lado: 'c' }); } }
    pintarPregunta();
  }
  function construirOpciones(q) {
    var n = G.dif === 'explorador' ? 3 : 4, ds = q.distractores.slice();
    for (var i = ds.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = ds[i]; ds[i] = ds[j]; ds[j] = t; }
    var ops = [q.respuesta].concat(ds.slice(0, n - 1));
    for (var k = ops.length - 1; k > 0; k--) { var m = Math.floor(Math.random() * (k + 1)); var u = ops[k]; ops[k] = ops[m]; ops[m] = u; }
    return ops;
  }
  function escribir() { return G.dif === 'maestro' && G.batalla.q.numerica; }
  function pintarPregunta() {
    var B = G.batalla, q = B.q;
    $('rFase').textContent = B.jefe ? 'Fase ' + B.fase + ' de ' + (B.totalFases || 3) + ' · ' + (B.nombresFase || FASES)[B.fase] : '';
    $('rVoz').hidden = !B.voces; if (B.voces) $('rVoz').textContent = '«' + B.voces[B.fase] + '»' + (q.tuyo ? '  📓' : '');
    $('rProgreso').textContent = (B.tipo === 'combate' || B.tipo === 'practica' ? 'Vida del enemigo: ' : 'Progreso: ') + (B.necesarios - B.aciertos) + ' / ' + B.necesarios;
    pintarRitmo();
    $('rTexto').textContent = q.texto;
    $('rVisual').innerHTML = q.visual ? visual(q.visual) : '';
    $('rExpl').hidden = true; $('rPista').hidden = true;
    if (B.pistaAuto && q.pista) { $('rPista').hidden = false; $('rPista').textContent = '💡 Pista de apoyo: ' + q.pista; B.pistaAuto = false; }
    var o = $('rOpciones'); o.innerHTML = '';
    if (escribir()) {
      o.innerHTML = '<div class="teclado"><output id="rEntrada" aria-live="polite"></output><div class="teclas">' + ['7', '8', '9', '4', '5', '6', '1', '2', '3', '−', '0', /,/.test(q.respuesta) ? ',' : '/'].map(function (k) { return '<button type="button" data-k="' + k + '">' + k + '</button>'; }).join('') + '<button type="button" data-k="⌫" aria-label="Borrar">⌫</button><button type="button" class="ok" data-k="ok">Comprobar ✔</button></div></div>';
      o.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { var k = b.dataset.k, out = $('rEntrada'); if (k === 'ok') return responder(out.textContent); if (k === '⌫') out.textContent = out.textContent.slice(0, -1); else if (out.textContent.length < 8) out.textContent += k; }; });
    } else {
      o.classList.toggle('largas', B.opciones.some(function (op) { return String(op).length > 16; }));
      B.opciones.forEach(function (op, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'op'; b.textContent = op; b.dataset.op = op; b.dataset.n = i + 1; b.onclick = function () { responder(op, b); }; o.appendChild(b); });
    }
    var h = heroe(), hab = HABILIDAD[h.id] || 'pista';
    $('rHab').hidden = B.tipo === 'cofre'; $('rHab').disabled = B.habUsada; $('rHab').textContent = '✦ ' + h.habilidad + (MOVIL.matches ? '' : ' (' + DESC_HAB[hab] + ')'); $('rHab').title = h.habilidad + ': ' + DESC_HAB[hab];
    var maxPistas = G.dif === 'explorador' ? 99 : G.dif === 'aventurero' ? 2 : 0;
    $('rPistaBtn').hidden = maxPistas === 0; $('rPistaBtn').disabled = B.pistasUsadas >= maxPistas;
    $('rPocion').textContent = '🧪 Poción (' + estado().inv.pocion + ')'; $('rPocion').disabled = estado().inv.pocion < 1 || B.vidas >= B.vidasMax || B.tipo === 'cofre';
    pintarVidas(); pintarMazo();
    var first = o.querySelector('button'); if (first && !('ontouchstart' in window)) first.focus({ preventScroll: true });
  }
  function visual(v) {
    if (v.tipo === 'barra') { var s = '<div class="vis-barra" aria-hidden="true">'; for (var i = 0; i < v.partes; i++) s += '<i class="' + (i < v.marcadas ? 'on' : '') + '"></i>'; return s + '</div>'; }
    if (v.tipo === 'barras' || v.tipo === 'frecuencias') {
      var datos = v.datos, cuenta = {}; if (v.tipo === 'frecuencias') { datos.forEach(function (d) { cuenta[d] = (cuenta[d] || 0) + 1; }); }
      var ks = v.tipo === 'frecuencias' ? Object.keys(cuenta).sort() : datos.map(function (_, i) { return i; }), mx = Math.max.apply(null, v.tipo === 'frecuencias' ? ks.map(function (k) { return cuenta[k]; }) : datos);
      if (v.tipo === 'frecuencias') return '<div class="vis-graf" aria-hidden="true">' + ks.map(function (k) { return '<span><i style="height:0"></i><b>' + k + '</b></span>'; }).join('') + '</div><small>Completa tú las alturas: cuenta los datos.</small>';
      return '<div class="vis-graf" aria-hidden="true">' + ks.map(function (k) { return '<span><i style="height:' + Math.round(datos[k] / mx * 100) + '%"></i><b>' + k + '</b></span>'; }).join('') + '</div>';
    }
    if (v.tipo === 'truncado') return '<div class="vis-graf trunc" aria-hidden="true"><span><i style="height:' + ((v.a - 95) / (v.b - 95 + 1) * 100) + '%"></i><b>A</b></span><span><i style="height:' + ((v.b - 95) / (v.b - 95 + 1) * 100) + '%"></i><b>B</b></span><em>95</em></div>';
    if (v.tipo === 'plano') { var cx = 50 + v.x * 7, cy = 50 - v.y * 7; return '<svg class="vis-plano" viewBox="0 0 100 100" aria-hidden="true"><path d="M0 50H100M50 0V100" stroke="#fbf0d6" stroke-width="1.5"/><path d="' + [10, 20, 30, 40, 60, 70, 80, 90].map(function (k) { return 'M' + k + ' 0V100M0 ' + k + 'H100'; }).join('') + '" stroke="#fff3" stroke-width=".5"/><text x="74" y="22" fill="#f2c14e" font-size="10">I</text><text x="20" y="22" fill="#f2c14e" font-size="10">II</text><text x="18" y="86" fill="#f2c14e" font-size="10">III</text><text x="72" y="86" fill="#f2c14e" font-size="10">IV</text><rect x="' + (cx - 3) + '" y="' + (cy - 3) + '" width="6" height="6" fill="#ff6a6a"/></svg>'; }
    return '';
  }
  function pintarRitmo() {
    var B = G.batalla, el = $('rRitmo'); if (!el) return;
    var nombres = ['suave', 'medio', 'intenso'], puntos = [0, 1, 2].map(function (k) { return '<i class="' + (k <= B.nivel ? 'on' : '') + '"></i>'; }).join('');
    el.innerHTML = (opcion('adaptativa', true) && B.tipo !== 'cofre' ? '<span class="ritmo" title="Nivel de reto: se adapta a cómo respondes">Reto ' + nombres[B.nivel] + ' ' + puntos + '</span>' : '') +
      (B.racha >= 2 ? ' <span class="combo' + (B.racha >= 5 ? ' fuego' : '') + '">🔥×' + B.racha + '</span>' : '');
  }
  function pintarVidas() {
    var B = G.batalla, s = ''; if (!B) return; for (var i = 0; i < B.vidasMax; i++) s += '<i class="' + (B.vidas >= i + 1 ? 'on' : B.vidas > i ? 'medio' : '') + '"></i>';
    $('rVidas').innerHTML = s; $('rVidas').setAttribute('aria-label', 'Vida: ' + B.vidas + ' de ' + B.vidasMax);
  }
  // Chispas del golpe (o monedas al vencer) sobre el enemigo
  function estallido(B, n, cols, monedas) {
    if (REDUCIDO) n = Math.min(n, 6); B.part = B.part || [];
    for (var i = 0; i < n; i++) { var a = Math.random() * Math.PI * 2, v = 30 + Math.random() * (monedas ? 70 : 55); B.part.push({ t: G.t, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (monedas ? 50 : 20), c: cols[i % cols.length], s: monedas ? 3 : 1 + (i % 3), mon: !!monedas }); }
  }
  function animH(a) { var B = G.batalla; if (!B) return; B.hA = a; B.hT = G.t; }
  function animE(a) { var B = G.batalla; if (!B) return; B.eA = a; B.eT = G.t; }

  function responder(valor, boton) {
    var B = G.batalla; if (B.respondida || B.terminado) return;
    if (escribir() && !String(valor).trim()) return;
    B.respondida = true;
    var ok = RT.igual(valor, B.q.respuesta), subeNivel = false, bajaNivel = false;
    if (!PRUEBA) F.registrar(B.q, ok, valor);
    if (B.q.cuaderno && !PRUEBA) { if (F.repasado(B.q.cuaderno, ok)) B.corregidos++; }
    if (ok) {
      B.buenas++; B.racha++; B.seguidos = 0; B.mejorRacha = Math.max(B.mejorRacha, B.racha);
      if (B.racha % 3 === 0 && B.nivel < Math.min(2, B.base + 1)) { B.nivel++; subeNivel = true; }
    } else {
      B.racha = 0; B.seguidos++;
      if (B.seguidos >= 2) { B.pistaAuto = true; if (B.nivel > Math.max(0, B.base - 1)) { B.nivel--; bajaNivel = true; } B.seguidos = 0; }
    }
    $('rOpciones').querySelectorAll('button').forEach(function (b) { b.disabled = true; if (b.dataset.op != null && RT.igual(b.dataset.op, B.q.respuesta)) b.classList.add('bien'); });
    if (ok) {
      var crit = B.racha > 0 && B.racha % 3 === 0 && B.tipo !== 'cofre' && B.tipo !== 'exploracion';
      var contra = cargaActiva(B) && B.cargaIni != null && !B.cargaLanzada && G.t - B.cargaIni < B.cargaDur;
      B.cargaIni = null;
      SFX.ok(); var dmg = B.doble ? 2 : 1; B.doble = false;
      // el crítico vale doble fuera de los jefes; en los jefes protege del próximo fallo (no acorta sus fases)
      if (crit && !B.jefe) dmg = 2; else if (crit) B.escudo = true;
      if (contra) { B.contras = (B.contras || 0) + 1; }
      B.aciertos = Math.min(B.necesarios, B.aciertos + dmg);
      vibrar(crit || contra ? [30, 40, 70] : 25);
      var cuerpo = B.hojaE && B.tipo !== 'construccion';
      animH(cuerpo ? 'attack' : 'cast');
      if (cuerpo) B.dashT = G.t; else setTimeout(function () { B.proy.push({ de: 'h', t: G.t, txt: '✦' }); }, 250);
      var rc = B.racha;
      setTimeout(function () {
        if (B.enemigoId) animE('hurt'); SFX.golpe(); B.sacudir = crit || contra ? .45 : .25;
        golpe('−' + dmg, crit || dmg > 1);
        if (cuerpo) { B.tajoT = G.t; B.tajoCrit = crit || contra; estallido(B, crit || contra ? 22 : 12, crit || contra ? ['#ffe28a', '#ffffff', '#ffb347'] : ['#ffffff', '#c9f0ff', '#ffe28a']); }
        if (crit && !REDUCIDO) B.cutT = G.t;
        B.textos.push({ txt: contra ? '⚡ ¡CONTRAATAQUE! +3 🪙' : crit ? (B.jefe ? '¡CRÍTICO! 🛡' : '¡CRÍTICO!') : dmg > 1 ? '¡DOBLE!' : rc >= 3 ? 'COMBO ×' + rc + '!' : '¡BIEN!', t: G.t, lado: contra || crit ? 'c' : 'e' });
        if (rc >= 3 || contra) { B.flash = G.t; tono(990 + rc * 40, .12, 'square', .05, .05); }
        if (crit) { tono(1320, .1, 'square', .06, .12); tono(1760, .16, 'square', .05, .2); }
        if (subeNivel) B.textos.push({ txt: '▲ ¡SUBE EL RETO!', t: G.t + .2, lado: 'c' });
      }, 520);
      var auto = opcion('autoavance', true);
      $('rExpl').hidden = false; $('rExpl').className = 'expl ok';
      $('rExpl').innerHTML = '<b>✔ ¡Correcto!' + (rc >= 3 ? ' 🔥 Racha de ' + rc : '') + '</b> ' + esc(B.q.explicacion) + '<button type="button" id="rSeguir">Continuar ▶</button>' + (auto ? '<span class="auto" title="Pulsa el recuadro para detener el avance automático"><i></i></span>' : '');
      if (auto) {
        var ms = Math.min(5200, 1700 + 22 * String(B.q.explicacion || '').length), barra = $('rExpl').querySelector('.auto i');
        if (barra) barra.style.animationDuration = ms + 'ms';
        B.autoT = setTimeout(function () { var s = $('rSeguir'); if (s && G.batalla === B && !$('rExpl').hidden) s.click(); }, ms + retrasoExpl());
        $('rExpl').onclick = function (ev) { if (ev.target.id === 'rSeguir') return; clearTimeout(B.autoT); var a = $('rExpl').querySelector('.auto'); if (a) a.remove(); };
      }
      if (boton) boton.classList.add('bien');
      B.i++;
      // si el «doble» completa antes la fase del jefe, se salta a la siguiente fase
      if (B.jefe) { var vistos = B.preguntas.slice(0, B.i).length; if (B.aciertos >= vistos + 0 && dmg > 1) { var faseAct = B.q.fase; while (B.preguntas[B.i] && B.preguntas[B.i].fase === faseAct) B.i++; } }
      else if (dmg > 1 && B.aciertos >= B.necesarios) B.i = B.preguntas.length;
    } else {
      SFX.mal(); B.errores++; B.cargaIni = null; vibrar(90);
      if (boton) boton.classList.add('mal');
      var dano = B.escudo ? 0 : G.dif === 'explorador' ? .5 : 1; B.escudo = false;
      if (B.tipo === 'cofre') dano = 0;
      if (bajaNivel) B.textos.push({ txt: 'Reto más suave + pista', t: G.t + .3, lado: 'c' });
      if (B.enemigoId) { animE('attack'); B.embT = G.t; setTimeout(function () { var tok = (S.enemigos[B.enemigoId].ataque || ['?'])[Math.floor(Math.random() * 3) % (S.enemigos[B.enemigoId].ataque || ['?']).length]; B.proy.push({ de: 'e', t: G.t, txt: tok.replace('^', '²').replace('v', '√') }); }, 250); }
      setTimeout(function () { if (dano) { animH('hurt'); B.sacudir = .3; B.danoT = G.t; } B.textos.push({ txt: dano ? '−' + (dano === .5 ? '½' : '1') + ' ♥' : '¡Protegido!', t: G.t, lado: 'h' }); B.vidas = Math.max(0, B.vidas - dano); pintarVidas(); }, 560);
      $('rExpl').hidden = false; $('rExpl').className = 'expl mal';
      $('rExpl').onclick = null;
      $('rExpl').innerHTML = '<b>✘ No es correcto.</b> ' + (String(valor).trim() ? 'Tu respuesta: <s>' + esc(valor) + '</s> · ' : '') + 'Correcta: <strong>' + esc(B.q.respuesta) + '</strong>. ' + esc(B.q.explicacion) + '<small class="anotado">📓 Anotado</small><button type="button" id="rSeguir">Entendido: otro reto ▶</button>';
      if (PRUEBA || B.tipo === 'practica' && B.q.cuaderno) { var an = $('rExpl').querySelector('.anotado'); if (an) an.remove(); }
      // la pregunta fallada se sustituye por otra parecida del mismo tipo (no se puede ganar memorizando)
      var nueva = B.q.origen ? regenerar(B.q, B.nivel, false) : null;
      if (nueva) B.preguntas[B.i] = nueva;
    }
    $('rSeguir').onclick = function () { clearTimeout(B.autoT); clearTimeout(B.explT); if (B.vidas <= 0) return derrota(); siguientePregunta(); };
    pintarRitmo();
    // la explicación aparece un instante después: así se ve el golpe antes de que el panel crezca (sobre todo en el móvil)
    var ex = $('rExpl'), espera = retrasoExpl();
    if (espera) { ex.hidden = true; clearTimeout(B.explT); B.explT = setTimeout(function () { if (G.batalla === B && B.respondida) { ex.hidden = false; $('rSeguir').focus({ preventScroll: true }); } }, espera); }
    else $('rSeguir').focus({ preventScroll: true });
    PRUEBA && (window.__GL.ultima = ok);
  }
  function cambiarFase(f) {
    var B = G.batalla; B.fase = f; MUS.fase(f); B.hojaE = S.hojaEnemigo(B.enemigoId, { jefe: true, fase: Math.min(3, f) });
    B.sacudir = .6; B.textos.push({ txt: 'FASE ' + f + ': ' + (B.nombresFase || FASES)[f].toUpperCase(), t: G.t, lado: 'c' }); animE('attack'); SFX.mal();
  }
  $('rHab').onclick = function () {
    var B = G.batalla; if (B.habUsada) return; B.habUsada = true; $('rHab').disabled = true;
    aplicarEfecto(HABILIDAD[heroe().id] || 'pista');
  };
  function aplicarEfecto(hab) {
    var B = G.batalla; animH('cast'); SFX.ok();
    if (hab === 'cura') { B.vidas = Math.min(B.vidasMax, B.vidas + 1); pintarVidas(); B.textos.push({ txt: '+1 ♥', t: G.t, lado: 'h' }); }
    else if (hab === 'eliminar' && !escribir()) { var malas = [].slice.call($('rOpciones').querySelectorAll('.op')).filter(function (b) { return !RT.igual(b.dataset.op, B.q.respuesta) && !b.disabled; }); if (malas[0]) { malas[0].disabled = true; malas[0].classList.add('tachada'); } }
    else if (hab === 'doble') { B.doble = true; B.textos.push({ txt: '×2', t: G.t, lado: 'h' }); }
    else if (hab === 'escudo') { B.escudo = true; B.textos.push({ txt: '🛡', t: G.t, lado: 'h' }); }
    else { $('rPista').hidden = false; $('rPista').textContent = '💡 ' + B.q.pista; }
  }
  /* ---------- Mazo: hasta 3 cartas equipadas con poder en combate ---------- */
  function pintarMazo() {
    var B = G.batalla, el = $('rMazo'); if (!el) return;
    if (!B || B.tipo === 'cofre' || B.terminado) { el.hidden = true; return; }
    B.usosCarta = B.usosCarta || {};
    var ids = estado().mazo || [];
    el.hidden = false;
    if (!ids.length) { el.innerHTML = '<p class="m-vacio">🃏 Equipa hasta 3 cartas en el menú <b>📜 → 🃏 Mazo</b> para usar sus poderes.</p>'; return; }
    el.innerHTML = ids.map(function (id) {
      var c = D.cartas.find(function (x) { return x.id === id; }); if (!c) return '';
      var ef = EFECTO[c.categoria] || EFECTO.historia, nv = C.rpg.nivelCarta(id), quedan = Math.max(0, nv - (B.usosCarta[id] || 0));
      return '<button type="button" class="carta-eq r-' + c.rareza + '" data-c="' + id + '"' + (quedan ? '' : ' disabled') + ' title="' + esc(c.nombre + ': ' + DESC_HAB[ef.t]) + '">' +
        '<img src="' + GaloisArte.carta(c) + '" alt=""><span class="ce-ico" aria-hidden="true">' + ef.ico + '</span><span class="ce-txt"><b>' + ef.ico + ' ' + esc(c.nombre) + '</b><small>' + esc(DESC_HAB[ef.t]) + '</small></span>' +
        '<span class="ce-usos" aria-label="' + quedan + ' usos">' + '●'.repeat(quedan) + '○'.repeat(nv - quedan) + '</span></button>';
    }).join('');
    el.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () {
      var B2 = G.batalla, id = b.dataset.c, c = D.cartas.find(function (x) { return x.id === id; }); if (!B2 || B2.terminado || !c) return;
      if ((B2.usosCarta[id] || 0) >= C.rpg.nivelCarta(id)) return;
      B2.usosCarta[id] = (B2.usosCarta[id] || 0) + 1; aplicarEfecto((EFECTO[c.categoria] || EFECTO.historia).t); pintarMazo();
    }; });
  }
  $('rPistaBtn').onclick = function () { var B = G.batalla; B.pistasUsadas++; $('rPista').hidden = false; $('rPista').textContent = '💡 ' + B.q.pista; var max = G.dif === 'explorador' ? 99 : 2; $('rPistaBtn').disabled = B.pistasUsadas >= max; };
  $('rPocion').onclick = function () { var B = G.batalla; if (B.vidas >= B.vidasMax) return; if (C.rpg.usarPocion()) { B.vidas = Math.min(B.vidasMax, B.vidas + 2); pintarVidas(); B.textos.push({ txt: '+2 ♥', t: G.t, lado: 'h' }); SFX.cofre(); $('rPocion').textContent = '🧪 Poción (' + estado().inv.pocion + ')'; $('rPocion').disabled = estado().inv.pocion < 1 || B.vidas >= B.vidasMax; actualizarHUD(); } };
  $('rHuir').onclick = function () { cerrarReto(); mostrarAviso('Has salido del reto', 'Puedes volver a intentarlo cuando quieras.'); };

  function derrota() {
    var B = G.batalla; B.terminado = true; MUS.tocar('derrota'); animH('defeat');
    $('rOpciones').innerHTML = ''; $('rExpl').hidden = false; $('rExpl').className = 'expl mal';
    $('rExpl').innerHTML = '<b>¡Ánimo, ' + esc(heroe().corto) + '!</b> Te has quedado sin vida, pero no pierdes nada: ni monedas ni cartas. Repasa las explicaciones y vuelve a intentarlo.' + '<button type="button" id="rSeguir">Reintentar ▶</button> <button type="button" id="rSalir" class="sec">Volver al mapa</button>';
    $('rSeguir').onclick = function () { var e = B.etapa, en = B.ent, cf = B.cofre; cerrarReto(); if (B.tipo === 'final') return iniciarFinal(); if (B.tipo === 'practica') return iniciarPractica(B.modo === 'repaso' ? F.planRepaso() : B.plan, B.modo); if (cf) iniciarAventura(0, null, null, cf); else iniciarAventura(e, en, B.tipo === 'exploracion' ? vecinoMision() : null); };
    $('rSalir').onclick = cerrarReto;
  }
  function cerrarReto() { if (G.batalla) clearTimeout(G.batalla.autoT); $('reto').hidden = true; volverAlPueblo(); }
  function empujarJugador() { var J = G.jug; for (var r = 0; r < 60; r += 4) { var ok = enemigos.every(function (e) { return Math.hypot(e.x - J.x, e.y - J.y) > 26; }); if (ok) return; J.y += 4; if (!libre(J.x, J.y)) J.y -= 8; } }

  function victoria() {
    var B = G.batalla; if (B.terminado) return; B.terminado = true; MUS.tocar('victoria'); B.victT = G.t; if (B.hojaE) estallido(B, 30, ['#ffd56a', '#ffe28a', '#ffffff', '#e0a020'], true); $('rExpl').hidden = true; animH('victory'); if (B.enemigoId) animE('defeat');
    $('rOpciones').innerHTML = ''; $('rFase').textContent = ''; clearTimeout(B.autoT);
    var res = null, bonus = Math.floor(B.mejorRacha / 3) * 2;
    if (!PRUEBA && B.mejorRacha >= 3) F.combo(B.mejorRacha);
    if (B.tipo === 'final') {
      var verdadero = totalEstrellas() >= 130 && F.cuaderno().length <= 3;
      var rf = PRUEBA ? { xp: 0, monedas: 0, logros: [], prueba: true } : C.rpg.finalCompletado({ verdadero: verdadero, errores: B.errores });
      if (!PRUEBA && bonus) { C.rpg.premioPractica(bonus, 0); rf.monedas += bonus; }
      rf.verdadero = verdadero; if (PRUEBA) pruebaHechas.final = true;
      setTimeout(function () { mostrarEpilogo(rf, B); }, 1600);
      return;
    }
    if (B.tipo === 'practica') {
      var r2 = { practica: B.modo, buenas: B.buenas, corregidos: B.corregidos, mejorRacha: B.mejorRacha, monedas: 0, xp: 0, logros: [] };
      if (B.modo === 'eco' && C.rpg.abrirSobre) { var se = C.rpg.abrirSobre({ mundo: W.id, estrellas: F.estrellas({ hecha: true, mejor: B.errores }), simular: PRUEBA }); if (se) { r2.sobre = se.cartas; r2.logros = r2.logros.concat(se.logros || []); } $('rMazo').hidden = true; }
      if (!PRUEBA) {
        var mon = B.modo === 'diario' ? 10 + 2 * B.buenas : 3 * B.buenas + 4 * B.corregidos, xp = B.modo === 'diario' ? 30 : 10 + 5 * B.corregidos;
        if (B.modo === 'diario') { var d = F.completarDiario(); r2.racha = d.racha; r2.diarioNuevo = d.nuevo; if (d.nuevo) mon += Math.min(20, 2 * d.racha); else { mon = Math.round(mon / 3); xp = 5; } }
        var pr = C.rpg.premioPractica(mon + bonus, xp); Object.assign(r2, pr);
      }
      setTimeout(function () { mostrarPremio(r2, B); }, 1200);
      return;
    }
    if (B.cofre) {
      res = PRUEBA ? { monedas: 0, logros: [] } : C.rpg.abrirCofre(B.cofre.id, B.cofre.monedas);
      B.cofre.abierto = true; B.cofre.anim = G.t;
      setTimeout(function () { mostrarPremio({ cofre: true, monedas: res ? res.monedas : 0, logros: res ? res.logros : [] }); }, 900);
      return;
    }
    if (!PRUEBA) {
      res = C.rpg.completarAventura({ mundo: W.id, etapa: B.etapa, errores: B.errores, dificultad: G.dif });
      if (res && B.contras) { var pc = C.rpg.premioPractica(3 * B.contras, 0); res.monedas += 3 * B.contras; res.logros = res.logros.concat(pc.logros || []); }
      if (res && bonus) { var pb = C.rpg.premioPractica(bonus, 0); res.monedas += bonus; res.combo = bonus; res.logros = res.logros.concat(pb.logros); }
    }
    else pruebaHechas[W.id + '-' + B.etapa] = true;
    res = res || { xp: 0, monedas: 0, cartas: [], logros: [], prueba: true };
    var sob = C.rpg.abrirSobre ? C.rpg.abrirSobre({ mundo: W.id, estrellas: F.estrellas({ hecha: true, mejor: B.errores }), simular: PRUEBA }) : null;
    if (sob) { res.sobre = sob.cartas; res.logros = (res.logros || []).concat(sob.logros || []); }
    $('rMazo').hidden = true;
    setTimeout(function () { mostrarPremio(res, B); }, 1400);
  }

  /* ---------- Pantalla de recompensa (cofre animado + cartas) ---------- */
  function mostrarPremio(r, B) {
    $('reto').hidden = true;
    var p = $('premio'), leg = r.cartas && r.cartas.some(function (c) { return c.rareza === 'legendaria'; });
    var cartas = (r.cartas || []).map(function (c) { return '<div class="pc"><div class="pc-i"><img src="' + GaloisArte.carta(c) + '" alt="' + esc(c.nombre) + '"><img src="' + GaloisArte.reverso(c.mundo) + '" alt=""></div><b>' + esc(c.nombre) + '</b><small>' + esc(D.rarezas[c.rareza]) + ' · ' + esc(D.categorias[c.categoria]) + '</small></div>'; }).join('');
    var titulo = r.cofre ? '¡Cofre abierto!' : r.practica === 'eco' ? '¡Eco desvanecido!' : r.practica === 'diario' ? '¡Reto diario superado!' : r.practica === 'repaso' ? '¡Repaso completado!' : B && B.etapa === 5 ? '¡Jefe derrotado! Pieza del Compás recuperada' : '¡Aventura superada!';
    var est = B && B.etapa ? F.estrellas({ hecha: true, mejor: B.errores }) : 0, mejorEst = B && B.etapa && W ? F.estrellas(estado().aventuras[W.id + '-' + B.etapa]) : 0;
    var extra = (est ? '<p class="estrellas" aria-label="' + est + ' de 3 estrellas">' + [1, 2, 3].map(function (k) { return '<span class="' + (k <= est ? 'on' : '') + '">★</span>'; }).join('') + '</p>' : '') +
      (r.practica === 'diario' && r.racha ? '<p class="racha-dia">🔥 ' + r.racha + (r.racha === 1 ? ' día' : ' días') + '</p>' : '') +
      (r.practica === 'repaso' && r.corregidos ? '<p class="nota">📓 −' + r.corregidos + '</p>' : '') +
      (B && B.mejorRacha >= 3 ? '<p class="nota">🔥 ×' + B.mejorRacha + '</p>' : '') +
      (B && B.contras ? '<p class="nota">⚡ ' + B.contras + (B.contras > 1 ? ' contraataques' : ' contraataque') + ' · +' + 3 * B.contras + ' monedas</p>' : '');
    $('pTitulo').textContent = titulo;
    $('pCofre').className = 'cofre-anim' + (leg ? ' legendario' : '');
    $('pCuerpo').innerHTML =
      (r.prueba ? '<p class="nota">Modo de prueba: no se guardan recompensas.</p>' : '') + extra +
      '<ul class="botin">' + (r.xp ? '<li>⭐ +' + r.xp + ' XP</li>' : '') + (r.monedas ? '<li><span class="moneda"></span> +' + r.monedas + ' monedas</li>' : '') + (r.subeNivel ? '<li class="sube">⬆ ¡Nivel ' + r.nivel + '!</li>' : '') + (r.insignia ? '<li>🏅 Insignia del mundo ' + r.insignia + '</li>' : '') + '</ul>' +
      (cartas ? '<h3>' + ((r.cartas.length > 1) ? 'Cartas nuevas' : 'Carta nueva') + '</h3><div class="pcartas">' + cartas + '</div>' : '') +
      (r.sobre && r.sobre.length ? htmlSobre(r.sobre) : '') +
      (r.logros && r.logros.length ? '<h3>Logros</h3><ul class="botin">' + r.logros.map(function (l) { return '<li>' + l.icono + ' ' + esc(l.nombre) + '</li>'; }).join('') + '</ul>' : '') +
      (B && B.etapa === 5 && !todosHechos() ? '<p class="nota">🛤 ' + CAM.vecinos(W.id).map(function (v) { return esc(lugar(v.id)); }).join(' · ') + '</p>' : '') +
      (B && B.etapa === 5 && todosHechos() ? '<p class="nota">✦ 13 / 13 · El Archivo de Galois se ha abierto</p>' : '');
    p.hidden = false; SFX.cofre();
    var ps = $('pSobre'); if (ps) { var abrir = function () { if (ps.classList.contains('abierto')) return; ps.classList.add('abierto'); SFX.cofre(); if (r.sobre.some(function (x) { return x.carta.rareza === 'legendaria' || x.carta.rareza === 'epica'; })) setTimeout(SFX.ok, 900); }; ps.querySelector('.sobre-pack').onclick = abrir; setTimeout(abrir, REDUCIDO ? 0 : 1600); }
    var cc = $('pCofre'), x2 = cc.getContext('2d'), fr = 0; x2.imageSmoothingEnabled = false; clearInterval(G.cofreInt);
    G.cofreInt = setInterval(function () { x2.clearRect(0, 0, 64, 64); x2.drawImage(E.objeto('cofre', Math.min(3, fr), leg ? 'legendaria' : (r.cartas && r.cartas.some(function (c) { return c.rareza === 'epica'; }) ? 'epica' : '')), 0, 0, 64, 64); if (++fr > 3) clearInterval(G.cofreInt); }, REDUCIDO ? 0 : 180);
    $('pSeguir').focus({ preventScroll: true });
  }
  $('pSeguir').onclick = function () { $('premio').hidden = true; volverAlPueblo(); var e = pendiente(W.id); mostrarAviso(e ? W.datos.aventuras[e - 1].nombre : '¡Mundo completado!', e ? '' : '▼'); };

  var ETIQUETA_SOBRE = { nueva: '¡NUEVA!', sube: '⬆ Nivel ', copia: '+1 copia', monedas: 'Nivel máx.' };
  function htmlSobre(lista) {
    return '<h3>Sobre de ' + esc(W.datos.lugar) + '</h3><div class="sobre" id="pSobre"><button type="button" class="sobre-pack" aria-label="Abrir el sobre"><span>✦</span><b>GALOIS</b><small>' + esc(W.datos.lugar) + '</small></button><div class="sobre-cartas">' +
      lista.map(function (x, i) { var c = x.carta, ef = EFECTO[c.categoria] || EFECTO.historia;
        var et = x.tipo === 'sube' ? ETIQUETA_SOBRE.sube + x.nivel : x.tipo === 'monedas' ? ETIQUETA_SOBRE.monedas + ' · +' + x.monedas + ' 🪙' : x.tipo === 'copia' ? ETIQUETA_SOBRE.copia + ' (' + x.copias + '/3)' : ETIQUETA_SOBRE.nueva;
        return '<div class="sc r-' + c.rareza + ' t-' + x.tipo + '" style="--i:' + i + '"><div class="sc-i"><img src="' + GaloisArte.reverso(c.mundo) + '" alt="" class="sc-dorso"><img src="' + GaloisArte.carta(c) + '" alt="' + esc(c.nombre) + '" class="sc-frente"></div>' +
          '<span class="sc-et">' + et + '</span><b>' + esc(c.nombre) + '</b><small>' + esc(D.rarezas[c.rareza]) + ' · ' + ef.ico + ' ' + esc(DESC_HAB[ef.t]) + '</small></div>'; }).join('') + '</div></div>';
  }

  /* ---------- Epílogo: dos finales ---------- */
  var EPILOGO = {
    normal: ['La Sombra se deshace en polvo de tiza.', 'El Compás de Galois vuelve a girar.', '«Volveré con lo que dejes de practicar…»'],
    verdadero: ['La Sombra no se deshace.', '«Ahora recuerdo… Era Mnemósine, la memoria de los alarifes.»', '«Cuidaré el Archivo. Ven a verme cada día.»']
  };
  function mostrarEpilogo(r, B) {
    $('reto').hidden = true; MUS.tocar('victoria');
    var ep = $('epilogo'), lineas = r.verdadero ? EPILOGO.verdadero : EPILOGO.normal, cont = $('eTexto'), tot = totalEstrellas(), cu = F.cuaderno().length;
    ep.className = 'epilogo' + (r.verdadero ? ' verdadero' : ''); ep.hidden = false;
    $('eTitulo').textContent = r.verdadero ? 'Final verdadero · 2 de 2' : 'Final del Archivo · 1 de 2';
    cont.innerHTML = lineas.map(function (l, i) { return '<p style="animation-delay:' + (REDUCIDO ? 0 : .6 + i * 2.2) + 's">' + esc(l) + '</p>'; }).join('');
    $('eCierre').style.animationDelay = (REDUCIDO ? 0 : .6 + lineas.length * 2.2) + 's';
    $('eCierre').innerHTML = '<ul class="botin">' + (r.xp ? '<li>⭐ +' + r.xp + ' XP</li>' : '') + (r.monedas ? '<li><span class="moneda"></span> +' + r.monedas + '</li>' : '') + (r.subeNivel ? '<li class="sube">⬆ ¡Nivel ' + r.nivel + '!</li>' : '') + '</ul>' +
      (r.logros && r.logros.length ? '<ul class="botin">' + r.logros.map(function (l) { return '<li>' + l.icono + ' ' + esc(l.nombre) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="e-datos">★ ' + tot + ' · 📓 ' + cu + ' · ✘ ' + (B ? B.errores : 0) + '</p>' +
      (r.verdadero ? '' : '<p class="nota">🌅 ★ 130 · 📓 ≤ 3</p>') +
      (r.prueba ? '<p class="nota">Modo de prueba</p>' : '') +
      '<button type="button" class="gl-btn" id="eSeguir">▶</button>';
    var cv2 = $('eSombra'), x2 = cv2.getContext('2d'), hoja = S.hojaEnemigo('despejador_oscuro', { jefe: true, fase: r.verdadero ? 1 : 3 }), t0 = performance.now();
    clearInterval(G.epiInt); G.epiInt = setInterval(function () { if (ep.hidden) return clearInterval(G.epiInt); x2.clearRect(0, 0, 96, 96); x2.imageSmoothingEnabled = false; S.pintar(x2, hoja, r.verdadero ? 'idle' : 'defeat', 'left', S.indice(hoja, r.verdadero ? 'idle' : 'defeat', (performance.now() - t0) / 1000), 48, 90, 1.4); }, 100);
    ep.onclick = function (e) { if (e.target.id === 'eSeguir') return; ep.classList.add('todo'); };
    $('eSeguir').onclick = function () { ep.hidden = true; clearInterval(G.epiInt); G.batalla = null; abrirCampina(); };
  }

  /* =====================================================================
     DIBUJO
     ===================================================================== */
  function dibujarMapa() {
    var cx = Math.round(G.cam.x), cy = Math.round(G.cam.y), f = Math.floor(G.t * 2) % 2;
    ctx.fillStyle = '#1a2a1a'; ctx.fillRect(0, 0, VW, VH);
    if (!capas[f]) return;
    ctx.drawImage(capas[f], -cx, -cy);
    // fragmentos
    if (pendiente(W.id) === 1 && G.hablado.mision1) fragmentos.forEach(function (fr) { if (!G.recogidos[fr.i]) ctx.drawImage(E.objeto('brillo', Math.floor(G.t * 8)), fr.x - 8 - cx, fr.y - 12 - cy + Math.round(Math.sin(G.t * 4) * 2)); });
    // lista ordenada por profundidad
    var L = [];
    edificios.forEach(function (b) { L.push({ y: (b.y + b.h) * T, d: function () { var ed = E.edificio(b.t, b.o, b.t === 'molino' ? Math.floor(G.t * 6) % 16 : 0); ctx.drawImage(ed.canvas, b.x * T - cx, b.y * T - cy); if (b.obra && pendiente(W.id) <= 3) andamio(b, cx, cy); } }); });
    cofres.forEach(function (c) { L.push({ y: c.y * T + 14, d: function () { var fr = c.abierto ? (c.anim && G.t - c.anim < .4 ? Math.min(3, Math.floor((G.t - c.anim) * 10)) : 3) : 0; ctx.drawImage(E.objeto('cofre', fr), c.x * T - cx, c.y * T - cy); } }); });
    vecinos.forEach(function (v) { L.push({ y: v.py, d: function () { sombra(v.px - cx, v.py - cy); S.pintar(ctx, v.hoja, 'idle', v.dirA, S.indice(v.hoja, 'idle', G.t + v.x), v.px - cx, v.py - cy + 2, .5); } }); });
    enemigos.forEach(function (e) { L.push({ y: e.y, d: function () { sombra(e.x - cx, e.y - cy); var aturd = e.aturdido > G.t, a = aturd ? 'hurt' : (e.vx || e.vy) ? 'move' : 'idle'; if (aturd && Math.floor(G.t * 10) % 2) return; S.pintar(ctx, e.hoja, a, 'left', aturd ? 2 : S.indice(e.hoja, a, G.t), e.x - cx, e.y - cy + 3, e.etapa === 4 ? .75 : .6); } }); });
    if (jefe) L.push({ y: jefe.y, d: function () { sombra(jefe.x - cx, jefe.y - cy, 14); S.pintar(ctx, jefe.hoja, 'idle', 'left', S.indice(jefe.hoja, 'idle', G.t), jefe.x - cx, jefe.y - cy + 3, .55); } });
    var J = G.jug, hoja = S.hojaHeroe(G.heroeId);
    L.push({ y: J.y, d: function () { sombra(J.x - cx, J.y - cy); S.pintar(ctx, hoja, J.anim, J.dir, S.indice(hoja, J.anim, G.t - J.t0), J.x - cx, J.y - cy + 2 - (J.alto || 0), .5); } });
    particulas.forEach(function (q) { L.push({ y: 9999, d: function () { var u = (G.t - q.t) / .5; ctx.fillStyle = q.c; ctx.fillRect(Math.round(q.x + q.vx * u - cx), Math.round(q.y + q.vy * u + 20 * u * u - cy), 2, 2); } }); });
    L.sort(function (a, b) { return a.y - b.y; }).forEach(function (o) { o.d(); });
    // marcador de misión
    var obj = objetivo();
    if (obj) { var bob = Math.round(Math.sin(G.t * 5) * 2); marcador(obj.x - cx, obj.y - cy + bob); }
    // salida
    var s = W.def.salida; ctx.fillStyle = '#fbf0d6'; S.texto && textoPx('▼', s[0] * T + 8 - cx, s[1] * T + 2 - cy);
  }
  function textoPx(t, x, y) { ctx.font = '8px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#1a1124'; ctx.fillText(t, x + 1, y + 1); ctx.fillStyle = '#ffe28a'; ctx.fillText(t, x, y); }
  // sombra elíptica difuminada que asienta a los personajes sobre los fondos ilustrados
  function sombraSuave(x, y, r) { ctx.save(); ctx.fillStyle = 'rgba(10,6,20,.45)'; ctx.beginPath(); ctx.ellipse(Math.round(x), Math.round(y), r, Math.max(2, r * .28), 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  function sombra(x, y, r) { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(Math.round(x - (r || 5)), Math.round(y - 1), (r || 5) * 2, 2); ctx.fillRect(Math.round(x - (r || 5) + 2), Math.round(y - 2), (r || 5) * 2 - 4, 4); }
  function andamio(b, cx, cy) {
    var x0 = b.x * T - cx, y0 = b.y * T - cy, w = b.w * T, h = b.h * T;
    ctx.fillStyle = 'rgba(30,20,40,.35)'; ctx.fillRect(x0, y0, w, h * .5);
    ctx.fillStyle = '#8a6a3a'; for (var i = 4; i < w; i += 14) ctx.fillRect(x0 + i, y0 + 4, 2, h - 4); for (var j = 10; j < h; j += 14) ctx.fillRect(x0, y0 + j, w, 2);
  }
  function marcador(x, y) { ctx.fillStyle = '#1a1124'; ctx.fillRect(Math.round(x) - 3, Math.round(y) - 13, 7, 11); ctx.fillStyle = '#ffe28a'; ctx.fillRect(Math.round(x) - 2, Math.round(y) - 12, 5, 6); ctx.fillRect(Math.round(x) - 2, Math.round(y) - 5, 5, 2); }
  function objetivo() {
    var p = pendiente(W.id), def = W.def;
    if (p === 1) { var v = vecinoMision(); if (G.hablado.mision1 && Object.keys(G.recogidos).length < 3) return null; return { x: v.px, y: v.py - 22 }; }
    if (p === 3) { var b = edificios.find(function (b) { return b.obra; }); return { x: (b.x + b.w / 2) * T, y: b.y * T + 6 }; }
    if (p === 5) return { x: jefe.x, y: jefe.y - 34 };
    var e = enemigos.find(function (e) { return e.etapa === p; }); return e ? { x: e.x, y: e.y - 20 } : null;
  }

  function dibujarBatalla() {
    var B = G.batalla; if (!B) return;
    var panel = $('reto').getBoundingClientRect(), altoEsc = Math.max(90, Math.min(VH, panel.top / ESC));
    var sh = B.sacudir > 0 ? Math.round((Math.random() - .5) * 4) : 0;
    // cielo y suelo del mundo
    var suelo = Math.round(altoEsc * .78), fondoImg = B.tipo === 'final' ? null : W.fondoImg;
    if (B.tipo === 'final') {
      var g2 = ctx.createLinearGradient(0, 0, 0, altoEsc); g2.addColorStop(0, '#0a0614'); g2.addColorStop(1, B.fase >= 4 ? '#3a1030' : '#2a1d4a');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, VW, VH);
      ctx.font = '8px monospace'; ctx.textAlign = 'center';
      for (var dg = 0; dg < 26; dg++) { var dx2 = (dg * 53 + Math.sin(G.t * .3 + dg) * 6) % VW, dy2 = (suelo - ((G.t * (6 + dg % 5) + dg * 37) % suelo)); ctx.fillStyle = 'rgba(197,155,255,' + (.15 + (dg % 4) * .08) + ')'; ctx.fillText('0123456789+−×÷=%√π'.charAt(dg % 18), dx2 + sh, dy2); }
      ctx.fillStyle = '#140c24'; ctx.fillRect(0, suelo, VW, VH - suelo); ctx.fillStyle = '#c59bff33'; for (var lx = 0; lx < VW; lx += 12) ctx.fillRect(lx + sh, suelo, 6, 1);
    } else if (fondoImg) {
      // ilustración del mundo (assets/galois/imagenes.js): cubre la escena; el suelo queda en el tercio inferior
      ctx.fillStyle = '#1a1124'; ctx.fillRect(0, 0, VW, VH);
      ctx.save(); GaloisArte.cubrir(ctx, fondoImg, sh, 0, VW, altoEsc, W.fondoFoco); ctx.restore(); ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(0, suelo + 2, VW, altoEsc - suelo);
    } else {
      var cielo = ctx.createLinearGradient(0, 0, 0, altoEsc); cielo.addColorStop(0, '#2a3a78'); cielo.addColorStop(1, '#f0a868');
      ctx.fillStyle = cielo; ctx.fillRect(0, 0, VW, VH);
      for (var x = 0; x < VW; x += T) for (var y = suelo; y < VH; y += T) ctx.drawImage(E.tile(W.def.mapa.t[12][8] === ':' ? '.' : '.', x / T | 0, y / T | 0, 0), x + sh, y);
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(0, suelo, VW, 3);
    }
    // monumento de fondo
    // en la construcción se levanta la obra del reto; en el resto de combates se ve el monumento real del mundo (fondo: true)
    var obra = (B.tipo !== 'construccion' && edificios.find(function (b) { return b.fondo; })) || edificios.find(function (b) { return b.obra; }) || edificios[0];
    var ed = E.edificio(obra.t, obra.o), k = Math.min(1, (suelo - 8) / ed.canvas.height);
    if (B.tipo === 'final') { /* sin monumento: el Archivo es un vacío de números */ }
    else if (B.tipo === 'construccion') {
      var prog = B.aciertos / B.necesarios, hh = Math.round(ed.canvas.height * (0.25 + .75 * prog));
      ctx.globalAlpha = .25; ctx.drawImage(ed.canvas, VW * .62 - ed.canvas.width * k / 2, suelo - ed.canvas.height * k, ed.canvas.width * k, ed.canvas.height * k); ctx.globalAlpha = 1;
      ctx.drawImage(ed.canvas, 0, ed.canvas.height - hh, ed.canvas.width, hh, VW * .62 - ed.canvas.width * k / 2, suelo - hh * k, ed.canvas.width * k, hh * k);
    } else if (!fondoImg) { ctx.globalAlpha = .35; ctx.drawImage(ed.canvas, VW * .5 - ed.canvas.width * k / 2, suelo - ed.canvas.height * k, ed.canvas.width * k, ed.canvas.height * k); ctx.globalAlpha = 1; }
    // héroe
    var exBase = Math.round(VW * .74), hx0 = Math.round(VW * .24), ent = B.introT != null && !REDUCIDO ? Math.min(1, (G.t - B.introT) / .45) : 1, entE = 1 - Math.pow(1 - ent, 3);
    var dash = 0; if (B.dashT != null && !REDUCIDO) { var ud = G.t - B.dashT; dash = ud < .42 ? Math.pow(ud / .42, 2) : Math.max(0, 1 - (ud - .42) / .25); }
    var emb = 0; if (B.embT != null && !REDUCIDO) { var ue = (G.t - B.embT) / .5; emb = ue < 1 ? Math.sin(ue * Math.PI) : 0; }
    var hoja = S.hojaHeroe(G.heroeId), hx = Math.round(hx0 - (1 - entE) * VW * .4 + dash * (exBase - hx0) * .5), paso = function (v) { return Math.max(1, Math.round(v * 2) / 2); }, hk = Math.min(3, paso(suelo * .5 / hoja.fh));
    if (B.hA !== 'idle' && B.hA !== 'victory' && B.hA !== 'defeat' && G.t - B.hT > S.duracion(hoja, B.hA) + .1) B.hA = 'idle';
    sombraSuave(hx + sh, suelo + 3, 9 * hk); S.pintar(ctx, hoja, B.hA, 'right', S.indice(hoja, B.hA, G.t - B.hT), hx + sh, suelo + 4, hk);
    // enemigo o vecino
    if (B.hojaE) {
      var ex = Math.round(exBase + (1 - entE) * VW * .4 - emb * (exBase - hx0) * .35), hE = B.hojaE, ek = Math.min(4, paso(suelo * (B.jefe ? .95 : .62) / hE.fh));
      if (B.eA !== 'idle' && B.eA !== 'defeat' && G.t - B.eT > S.duracion(hE, B.eA) + .1) B.eA = 'idle';
      var kb = B.golpeT != null ? Math.max(0, 1 - (G.t - B.golpeT) / .3) : 0, parpadeo = kb > 0 && !REDUCIDO && Math.floor((G.t - B.golpeT) * 22) % 2 === 0;
      sombraSuave(ex + sh, suelo + 3, hE.fw * ek * .3);
      if (!parpadeo) S.pintar(ctx, hE, B.eA, 'left', S.indice(hE, B.eA, G.t - B.eT), ex + sh + Math.round(kb * kb * 10 * ek), suelo + 4, ek);
      // barra de vida del enemigo
      var bw = 60 * hk / 1.5, vida = 1 - B.aciertos / B.necesarios;
      ctx.fillStyle = '#1a1124'; ctx.fillRect(ex - bw / 2 - 1, 6, bw + 2, 6); ctx.fillStyle = '#5a1a2a'; ctx.fillRect(ex - bw / 2, 7, bw, 4); ctx.fillStyle = '#e0565b'; ctx.fillRect(ex - bw / 2, 7, Math.round(bw * vida), 4);
      // barra de carga del jefe: si se llena antes de acertar, se pierde el contraataque (no quita vida)
      if (cargaActiva(B) && B.cargaIni != null && !B.respondida) {
        var fc = Math.min(1, (G.t - B.cargaIni) / B.cargaDur);
        if (fc >= 1 && !B.cargaLanzada) { B.cargaLanzada = true; animE('attack'); B.sacudir = .2; B.textos.push({ txt: '⚡ Carga lista', t: G.t, lado: 'e' }); }
        if (!B.cargaLanzada) { var pulso = fc > .75 && Math.floor(G.t * 8) % 2 === 0; ctx.fillStyle = '#1a1124'; ctx.fillRect(ex - bw / 2 - 1, 13, bw + 2, 5); ctx.fillStyle = '#2a1d4a'; ctx.fillRect(ex - bw / 2, 14, bw, 3); ctx.fillStyle = pulso ? '#ffffff' : '#c59bff'; ctx.fillRect(ex - bw / 2, 14, Math.round(bw * fc), 3); ctx.font = '7px monospace'; ctx.textAlign = 'right'; ctx.fillStyle = '#ffe28a'; ctx.fillText('⚡', ex - bw / 2 - 3, 19); }
      }
    } else if (B.tipo === 'exploracion' || B.tipo === 'cofre') {
      if (B.tipo === 'cofre') { var fr = B.terminado ? Math.min(3, Math.floor((G.t - (B.cofre.anim || G.t)) * 8)) : 0; ctx.save(); ctx.translate(Math.round(VW * .72), suelo - 32); ctx.scale(2, 2); ctx.drawImage(E.objeto('cofre', fr), 0, 0); ctx.restore(); }
      else { var v = vecinoMision(); S.pintar(ctx, v.hoja, 'idle', 'left', S.indice(v.hoja, 'idle', G.t), Math.round(VW * .74), suelo + 4, hk); }
    }
    // proyectiles
    B.proy = B.proy.filter(function (p) { var u = (G.t - p.t) / .45; if (u > 1) return false; var x0 = p.de === 'h' ? hx + 14 : VW * .74 - 14, x1 = p.de === 'h' ? VW * .74 : hx, xx = x0 + (x1 - x0) * u, yy = suelo - 20 * hk - Math.sin(u * Math.PI) * 14; ctx.font = 'bold ' + (8 * hk) + 'px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#1a1124'; ctx.fillText(p.txt, xx + 1, yy + 1); ctx.fillStyle = p.de === 'h' ? S.heroes[G.heroeId] ? S.heroes[G.heroeId].magia : '#7fd8ff' : '#ff8a6a'; ctx.fillText(p.txt, xx, yy); return true; });
    // textos flotantes
    var pila = {};
    B.textos = B.textos.filter(function (t) { var u = G.t - t.t; if (u > 1.4) return false; if (u < 0) return true; var x = t.lado === 'h' ? hx : t.lado === 'e' ? VW * .74 : VW / 2; ctx.font = 'bold ' + (t.lado === 'c' ? 9 : 8) * hk / 1.2 + 'px monospace'; ctx.textAlign = 'center'; var nPila = pila[t.lado] = (pila[t.lado] || 0) + 1; var y = (t.lado === 'c' ? altoEsc * .35 : suelo - 44 * hk) - u * 10 + (nPila - 1) * 11 * hk / 1.2; ctx.fillStyle = '#1a1124'; ctx.fillText(t.txt, x + 1, y + 1); ctx.fillStyle = '#ffe28a'; ctx.fillText(t.txt, x, y); return true; });
    B.golpes = (B.golpes || []).filter(function (g) {
      var u = G.t - g.t; if (u > .9) return false;
      var esc2 = u < .12 ? 1.8 - u / .12 * .8 : 1, tam = Math.round((g.crit ? 16 : 12) * hk * esc2), gx = Math.round(VW * .74 + (g.crit ? 0 : 6)), gy = Math.round(suelo - 50 * hk - u * 18);
      ctx.save(); ctx.globalAlpha = u > .6 ? 1 - (u - .6) / .3 : 1; ctx.font = 'bold ' + tam + 'px monospace'; ctx.textAlign = 'center'; ctx.lineWidth = Math.max(2, tam / 6); ctx.strokeStyle = '#1a1124'; ctx.strokeText(g.txt, gx, gy); ctx.fillStyle = g.crit ? '#ffd56a' : '#ffffff'; ctx.fillText(g.txt, gx, gy); ctx.restore();
      return true;
    });
    efectosCombate(B, exBase, hx, suelo, altoEsc, hk);
    if (B.flash && G.t - B.flash < .18 && !REDUCIDO) { ctx.fillStyle = 'rgba(255,226,138,' + (.35 * (1 - (G.t - B.flash) / .18)) + ')'; ctx.fillRect(0, 0, VW, VH); }
    if (B.racha >= 3 && !REDUCIDO) { for (var fl = 0; fl < Math.min(10, B.racha * 2); fl++) { var fa = G.t * 3 + fl * 1.7; ctx.fillStyle = fl % 2 ? '#ffb347' : '#ffe28a'; ctx.fillRect(Math.round(hx + Math.cos(fa) * 14), Math.round(suelo - 10 - ((G.t * 30 + fl * 9) % 36)), 2, 2); } }
    B.sacudir = Math.max(0, B.sacudir - 1 / 60);
  }
  function actualizarBatalla() {}
  // Texto grande con borde que nunca se sale del ancho de la escena (móvil vertical)
  function rotulo(txt, x, y, tam, ancho, color, borde) {
    ctx.font = 'bold ' + tam + 'px monospace'; var w = ctx.measureText(txt).width; if (w > ancho) { tam = Math.floor(tam * ancho / w); ctx.font = 'bold ' + tam + 'px monospace'; }
    ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = borde || Math.max(2, tam / 7); ctx.strokeStyle = '#1a1124'; ctx.strokeText(txt, x, y); ctx.fillStyle = color; ctx.fillText(txt, x, y);
  }
  function efectosCombate(B, ex, hx, suelo, alto, hk) {
    var cy = suelo - 22 * hk;
    // tajo: dos arcos cruzados sobre el enemigo
    if (B.tajoT != null && G.t - B.tajoT < .22) {
      var ut = (G.t - B.tajoT) / .22, r = (B.tajoCrit ? 26 : 20) * hk / 2;
      ctx.save(); ctx.globalAlpha = 1 - ut; ctx.lineCap = 'round';
      var pr = Math.min(1, ut * 3);
      [[-1, '#ffffff'], [1, '#ffe28a']].forEach(function (d, i) { if (i && !B.tajoCrit) return; ctx.strokeStyle = d[1]; ctx.lineWidth = Math.max(2, 2 * hk * (1 - ut)); ctx.beginPath(); ctx.moveTo(ex - r * d[0], cy - r); ctx.lineTo(ex - r * d[0] + 2 * r * d[0] * pr, cy - r + 2 * r * pr); ctx.stroke(); });
      ctx.restore();
    }
    // chispas / monedas
    B.part = (B.part || []).filter(function (p) {
      var u = G.t - p.t, vida = p.mon ? 1.3 : .6; if (u > vida) return false;
      var x = ex + p.vx * u, y = cy + p.vy * u + (p.mon ? 120 : 70) * u * u, s = Math.max(1, Math.round(p.s * hk / 2));
      ctx.globalAlpha = Math.min(1, 1.5 * (1 - u / vida)); ctx.fillStyle = p.mon ? '#7a4a10' : p.c;
      if (p.mon) { ctx.fillRect(Math.round(x) - s, Math.round(y) - s, s * 2 + 1, s * 2 + 1); ctx.fillStyle = p.c; ctx.fillRect(Math.round(x) - s + 1, Math.round(y) - s + 1, s * 2 - 1, s * 2 - 1); }
      else ctx.fillRect(Math.round(x), Math.round(y), s, s);
      ctx.globalAlpha = 1; return true;
    });
    // viñeta roja al recibir daño
    if (B.danoT != null && G.t - B.danoT < .4 && !REDUCIDO) {
      var ar = .45 * (1 - (G.t - B.danoT) / .4), g = ctx.createRadialGradient(VW / 2, alto / 2, Math.min(VW, alto) * .25, VW / 2, alto / 2, Math.max(VW, alto) * .7);
      g.addColorStop(0, 'rgba(224,40,60,0)'); g.addColorStop(1, 'rgba(224,40,60,' + ar + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, alto);
    }
    // corte de crítico: franja diagonal con el héroe en grande
    if (B.cutT != null && G.t - B.cutT < .8) {
      var uc = (G.t - B.cutT) / .8, ent = uc < .15 ? uc / .15 : uc > .8 ? 1 - (uc - .8) / .2 : 1, bh = Math.round(alto * .34 * ent), by = Math.round(alto * .42 - bh / 2);
      ctx.save(); ctx.beginPath(); ctx.moveTo(0, by + 10); ctx.lineTo(VW, by - 10); ctx.lineTo(VW, by + bh - 10); ctx.lineTo(0, by + bh + 10); ctx.closePath();
      ctx.fillStyle = 'rgba(26,17,36,.88)'; ctx.fill(); ctx.clip();
      for (var l = 0; l < 14; l++) { ctx.fillStyle = l % 2 ? 'rgba(255,226,138,.35)' : 'rgba(255,255,255,.18)'; var lx = ((l * 47 + uc * 900) % (VW + 80)) - 40; ctx.fillRect(VW - lx, by + (l * 13) % Math.max(1, bh), 30 + l % 3 * 12, 1); }
      var hj = S.hojaHeroe(G.heroeId), kk = Math.max(2, Math.round(bh * 1.5 / hj.fh)), dx = Math.round(VW * .3 - (1 - Math.min(1, uc / .2)) * 60);
      S.pintar(ctx, hj, 'attack', 'right', 1, dx, by + bh + Math.round(hj.fh * kk * .35), kk);
      var tx = Math.round(VW * .66 + (1 - Math.min(1, uc / .2)) * 80); rotulo('¡CRÍTICO!', tx, by + bh * .62, Math.round(bh * .32), VW * .6, '#ffd56a');
      ctx.restore();
    }
    // presentación VS
    if (B.introT != null && G.t - B.introT < 1.5) {
      var ui = (G.t - B.introT) / 1.5, fade = ui > .75 ? 1 - (ui - .75) / .25 : 1, barra = Math.round(alto * .14 * Math.min(1, ui / .15) * fade);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, barra); ctx.fillRect(0, alto - barra, VW, barra);
      if (ui > .18) {
        var pop = Math.min(1, (ui - .18) / .12), tam = Math.round(alto * .2 * (pop < 1 ? 1.6 - .6 * pop : 1));
        ctx.save(); ctx.globalAlpha = fade; rotulo('VS', VW / 2, alto * .44, tam, VW * .5, '#ffd56a');
        var nom = B.tipo === 'final' ? 'La Sombra del Olvido' : (NOMBRE_ENEMIGO[B.enemigoId] || ''); if (B.tipo === 'practica' && B.modo === 'eco') nom = 'Eco del olvido';
        rotulo(nom.toUpperCase(), VW / 2, alto * .44 + alto * .12, Math.round(alto * .075), VW * .9, '#ffffff');
        ctx.restore();
      }
    }
    // ¡VICTORIA!
    if (B.victT != null && B.hojaE && G.t - B.victT > .25) {
      var uv = Math.min(1, (G.t - B.victT - .25) / .25), tv = Math.round(alto * .16 * (uv < 1 ? 1.5 - .5 * uv : 1));
      ctx.save(); rotulo('¡VICTORIA!', VW / 2, alto * .4, tv, VW * .86, '#ffd56a'); ctx.restore();
    }
  }

  /* =====================================================================
     INTERFAZ: HUD, Campiña, menús
     ===================================================================== */
  function actualizarHUD() {
    var e = estado(), h = heroe();
    $('hNivel').textContent = 'Nv ' + e.nivel; $('hXp').style.width = Math.round(100 * (e.xp - e.xpNivel) / Math.max(1, e.xpSiguiente - e.xpNivel)) + '%';
    $('hMonedas').textContent = e.monedas; $('hPociones').textContent = e.inv.pocion; $('hHeroe').textContent = h.corto;
    if (W) {
      var p = pendiente(W.id), wd = W.datos;
      var txt = p === 0 ? '¡Mundo completado!' : p === 1 ? (G.hablado.mision1 ? 'Reúne los fragmentos ✦ (' + Object.keys(G.recogidos).length + '/3)' : 'Habla con ' + vecinoMision().nombre) : 'Aventura ' + p + ': ' + wd.aventuras[p - 1].nombre;
      $('hMision').textContent = txt; $('hMundo').textContent = wd.id + ' · ' + wd.lugar;
    }
  }
  function abrirCampina() {
    G.modo = 'campina'; G.tab = null; MUS.tocar('campina'); $('hud').hidden = true; $('controles').hidden = true; $('pueblo').hidden = true; $('campina').hidden = false;
    var cont = $('cMarcas'); cont.innerHTML = '';
    pintarCaminos(G.mundo || 1);
    D.mundos.forEach(function (w) {
      var ok = desbloqueado(w.id), hechas = [1, 2, 3, 4, 5].filter(function (e) { return hecha(w.id, e); }).length, st = estadoPueblo(w.id);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'cm ' + st;
      b.style.left = w.x + '%'; b.style.top = w.y + '%'; b.dataset.m = w.id;
      b.innerHTML = '<span class="med"><span class="gl">' + esc(GLIFO[w.id] || '·') + '</span></span><span class="nom">' + esc(st === 'lejos' ? '' : w.lugar) + '</span>' +
        '<span class="pr">' + (st === 'hecho' ? '★ ' + estrellasMundo(w.id) : st === 'abierto' ? hechas + ' / 5' : '') + '</span>';
      b.setAttribute('aria-label', w.lugar + ', ' + w.tema + (ok ? ', ' + hechas + ' de 5 aventuras' : ', camino cerrado'));
      b.onclick = function () { fichaMundo(w); };
      cont.appendChild(b);
    });
    pintarArchivo(cont);
    pintarNiebla(cont.parentNode);
    if (G.fichaFinal) fichaFinal(); else fichaMundo(D.mundos[(G.mundo || 1) - 1]);
    pintarDiario();
    actualizarHUD();
    if (!PRUEBA) setTimeout(vozSombra, 400);
  }
  // Retrato de un enemigo con el mismo sprite que se ve al jugar (el segundo de cada mundo es el jefe)
  var cacheRetrato = {};
  function retrato(id, jefe) {
    var key = id + (jefe ? ':j' : ''); if (cacheRetrato[key]) return cacheRetrato[key];
    var h = S.hojaEnemigo(id, jefe ? { jefe: true, fase: 1 } : {}), cv = document.createElement('canvas'); cv.width = h.fw; cv.height = h.fh;
    cv.getContext('2d').drawImage(h.canvas, 0, 0, h.fw, h.fh, 0, 0, h.fw, h.fh);
    return (cacheRetrato[key] = cv.toDataURL());
  }
  // Glifo matemático de cada pueblo: dice de un vistazo qué se aprende allí
  var GLIFO = { 1: '√', 2: '÷', 3: '±', 4: '½', 5: '%', 6: 'x', 7: '=', 8: 'ƒ', 9: 'x̄', 10: 'P', 11: '▭', 12: 'm', 13: ',' };
  function estadoPueblo(id) {
    if (hecha(id, 5)) return 'hecho';
    if (desbloqueado(id)) return 'abierto';
    return CAM.vecinos(id).some(function (v) { return desbloqueado(v.id); }) ? 'cerca' : 'lejos';
  }
  function totalEstrellas() { var t = 0; D.mundos.forEach(function (w) { t += estrellasMundo(w.id); }); return t; }
  function pintarCaminos(sel) { CAM.pintar($('cMarcas').parentNode, function (a, b) { return hecha(a, 5) || hecha(b, 5); }, sel); }
  // Niebla de guerra: la Campiña se descubre al avanzar
  function pintarNiebla(lienzo) {
    var vieja = lienzo.querySelector('.niebla'); if (vieja) vieja.remove();
    var huecos = D.mundos.map(function (w) { var st = estadoPueblo(w.id), r = st === 'hecho' ? 24 : st === 'abierto' ? 18 : st === 'cerca' ? 9 : 0; return r ? '<circle cx="' + w.x * 1.6 + '" cy="' + w.y + '" r="' + r + '" fill="url(#nh)"/>' : ''; }).join('') +
      '<circle cx="' + FINAL.x * 1.6 + '" cy="' + FINAL.y + '" r="' + (finalAbierto() ? 18 : 12) + '" fill="url(#nh)"/>';   // la meta se ve desde el principio
    var d = document.createElement('div'); d.className = 'niebla'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 160 100" preserveAspectRatio="none"><defs><radialGradient id="nh"><stop offset="0" stop-color="#000"/><stop offset=".6" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="nm"><rect width="160" height="100" fill="#fff"/>' + huecos + '</mask></defs><rect width="160" height="100" fill="#1d1630" opacity=".62" mask="url(#nm)"/></svg>';
    lienzo.insertBefore(d, $('cMarcas'));
  }
  // El Archivo de Galois: anillo de 13 piezas que se enciende con cada jefe vencido
  function pintarArchivo(cont) {
    var n = piezas(), est = estado(), fin = est.final, arcos = '';
    D.mundos.forEach(function (w, k) {
      var a1 = (-90 + k * 360 / 13 + 3) * Math.PI / 180, a2 = (-90 + (k + 1) * 360 / 13 - 3) * Math.PI / 180, R2 = 26;
      arcos += '<path d="M' + (30 + R2 * Math.cos(a1)).toFixed(2) + ' ' + (30 + R2 * Math.sin(a1)).toFixed(2) + 'A' + R2 + ' ' + R2 + ' 0 0 1 ' + (30 + R2 * Math.cos(a2)).toFixed(2) + ' ' + (30 + R2 * Math.sin(a2)).toFixed(2) + '" class="' + (hecha(w.id, 5) ? 'on' : '') + '"/>';
    });
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cm-final' + (finalAbierto() ? ' abierto' : '') + (fin && fin.hecho ? ' vencido' : '') + (fin && fin.verdadero ? ' verdadero' : '');
    b.style.left = FINAL.x + '%'; b.style.top = FINAL.y + '%';
    b.innerHTML = '<svg class="anillo" viewBox="0 0 60 60" aria-hidden="true">' + arcos + '</svg><span class="med"><span class="gl">' + (fin && fin.verdadero ? '☀' : '✦') + '</span></span><span class="nom">' + FINAL.nombre + '</span><span class="pr">' + (fin && fin.hecho ? (fin.verdadero ? 'Final verdadero' : 'Sombra vencida') : n + ' / 13 piezas') + '</span>';
    b.setAttribute('aria-label', FINAL.nombre + ', jefe final: ' + n + ' de 13 piezas del Compás');
    b.onclick = fichaFinal;
    cont.appendChild(b);
  }
  function fichaFinal() {
    G.fichaFinal = true;
    var n = piezas(), fin = estado().final, tot = totalEstrellas(), cu = F.cuaderno().length;
    document.querySelectorAll('.cm').forEach(function (m) { m.setAttribute('aria-current', 'false'); });
    var bf = document.querySelector('.cm-final'); if (bf) bf.setAttribute('aria-current', 'true');
    pintarCaminos(null);
    $('cFicha').innerHTML = '<div class="f-cab"><span class="f-glifo final">' + (fin && fin.verdadero ? '☀' : '✦') + '</span><div><h2>' + FINAL.nombre + '</h2><p class="lugar">La Sombra del Olvido</p></div></div>' +
      '<div class="piezas">' + D.mundos.map(function (w) { return '<span class="' + (hecha(w.id, 5) ? 'ok' : '') + '" title="' + esc(w.lugar) + '">' + esc(GLIFO[w.id]) + '</span>'; }).join('') + '</div>' +
      '<div class="metas" title="Para el final verdadero: 130 estrellas y 3 errores o menos en el cuaderno"><span class="' + (tot >= 130 ? 'ok' : '') + '">★ ' + tot + ' / 130</span><span class="' + (cu <= 3 ? 'ok' : '') + '">📓 ' + cu + ' / 3</span><span class="m-fin">🌅 ' + (fin && fin.verdadero ? '2 / 2' : fin && fin.hecho ? '1 / 2' : '0 / 2') + '</span></div>' +
      (finalAbierto() ? '<button type="button" class="gl-btn final" id="cFinal">⚔ ' + (fin && fin.hecho ? 'Revancha' : 'Entrar') + '</button>' : '<p class="bloqueo">🔒 ' + n + ' / 13</p>') +
      (vocesVistas().length ? '<details class="voces"><summary>💬 ' + vocesVistas().length + '</summary>' + vocesVistas().map(function (v) { return '<p>«' + esc(VOCES[v]) + '»</p>'; }).join('') + '</details>' : '');
    var b = $('cFinal'); if (b) b.onclick = iniciarFinal;
  }
  /* Mensajes de la Sombra: aparecen al reunir 0, 1, 4, 7, 10 y 13 piezas (una sola vez cada uno). */
  var VOCES = {
    0: '¿Otro alarife? Me comí los planos, número a número. Aquí ya nadie recuerda nada.',
    1: 'Una pieza… Al resolver aquello, una parte de mí se apagó.',
    4: 'Cada error que corriges me deja menos sitio donde esconderme.',
    7: 'Antes yo también era un recuerdo. Todo lo que dejasteis de practicar.',
    10: 'Trae las trece piezas. Te espero donde termina lo olvidado.',
    13: 'El Archivo se abre. Ven a por mí.'
  };
  /* Prólogo: la primera vez que se abre la Campiña, la Sombra se presenta antes de empezar. */
  var PROLOGO = [
    '…Así que el Compás de Galois ha elegido a otro aprendiz. Qué poca cosa.',
    'Soy la Sombra del Olvido. Me alimento de todo lo que la gente deja de practicar.',
    'Galois murió con veinte años y sus ideas casi desaparecieron. Casi. Los alarifes construyeron ese Compás para que nada así volviera a olvidarse.',
    'Lo rompí en trece piezas y las escondí en los pueblos de la Campiña. Donde cayó cada una, un saber olvidado se ha convertido en monstruo.',
    'Búscalas, si te atreves. Te espero en el Archivo de Galois. Y cada error que no corrijas… me alimentará.'
  ];
  VOCES[0] = PROLOGO.join(' ');
  function vocesVistas() { return ((C.rpg.flujo().voces) || []).slice().sort(function (a, b) { return a - b; }); }
  function vozSombra() {
    if (G.modo !== 'campina' || !$('voz').hidden) return;
    var n = piezas(), vistas = vocesVistas(), toca = Object.keys(VOCES).map(Number).filter(function (k) { return k <= n && vistas.indexOf(k) < 0; });
    if (!toca.length || (estado().final || {}).hecho) return;
    var k = Math.max.apply(null, toca);
    C.rpg.flujo(function (f) { f.voces = (f.voces || []).concat(toca); });
    var lineas = k === 0 ? PROLOGO : [VOCES[k]], li = 0;
    var caja = $('voz'), txt = lineas[0], i = 0; caja.hidden = false; $('vTexto').textContent = '';
    caja.classList.toggle('prologo', k === 0);
    $('vPiezas').textContent = k ? '✦ ' + k + ' / 13' : 'Prólogo · 1 / ' + lineas.length;
    if (k === 0) { tono(55, .9, 'sawtooth', .05); tono(41, 1.2, 'triangle', .06); }
    var cv2 = $('vSombra'), x2 = cv2.getContext('2d'), hoja = S.hojaEnemigo('despejador_oscuro', { jefe: true, fase: k >= 10 ? 3 : k >= 4 ? 2 : 1 }), t0 = performance.now();
    clearInterval(G.vozInt); G.vozInt = setInterval(function () {
      x2.clearRect(0, 0, 64, 64); x2.imageSmoothingEnabled = false; S.pintar(x2, hoja, 'idle', 'left', S.indice(hoja, 'idle', (performance.now() - t0) / 1000), 32, 60, 1);
      if (i < txt.length) { i = REDUCIDO ? txt.length : i + 2; $('vTexto').textContent = txt.slice(0, i); if (i % 8 === 0) tono(110 + Math.random() * 30, .05, 'triangle', .03); }
      if (caja.hidden) clearInterval(G.vozInt);
    }, 45);
    $('vSeguir').onclick = function () {
      if (i < txt.length) { i = txt.length; $('vTexto').textContent = txt; return; }
      if (li < lineas.length - 1) {
        li++; txt = lineas[li]; i = 0; $('vTexto').textContent = '';
        $('vPiezas').textContent = 'Prólogo · ' + (li + 1) + ' / ' + lineas.length;
        if (li === lineas.length - 1) { tono(49, .8, 'sawtooth', .05); if (!REDUCIDO) { caja.classList.remove('tiembla'); void caja.offsetWidth; caja.classList.add('tiembla'); } }
        return;
      }
      caja.hidden = true; caja.classList.remove('prologo', 'tiembla'); clearInterval(G.vozInt); if (k === 13) fichaFinal();
    };
    $('vSeguir').focus({ preventScroll: true });
  }
  function pintarDiario() {
    var b = $('cDiario'); if (!b) return; var d = F.diario(), n = F.pendientes().length;
    b.innerHTML = (d.hecho ? '✔' : '🔥') + (d.racha ? '<small>' + d.racha + '</small>' : '') + (n ? '<span class="burbuja" title="Errores para repasar">' + n + '</span>' : '') + '<span class="sr"> Reto diario</span>';
    b.classList.toggle('pendiente', !d.hecho);
    b.title = d.hecho ? 'Ya has hecho el reto de hoy (puedes repetirlo para practicar)' : '5 preguntas mezcladas: tus errores pendientes y temas que ya has superado';
  }
  function estrellasMundo(id) { var t = 0; for (var e = 1; e <= 5; e++) t += F.estrellas(estado().aventuras[id + '-' + e]); return t; }
  function barraDominio(m) {
    var dm = F.dominio(m); if (!dm) return '<p class="dominio vacio">Dominio del tema: aún sin datos</p>';
    return '<p class="dominio"><span>Dominio del tema: <b>' + dm.rango + '</b> · ' + dm.pct + '%</span><span class="db"><i style="width:' + dm.pct + '%"></i></span></p>';
  }
  function fichaMundo(w) {
    G.fichaFinal = false; pintarCaminos(w.id);
    var ok = desbloqueado(w.id), hechas = [1, 2, 3, 4, 5].filter(function (e) { return hecha(w.id, e); }).length;
    var ICONO = ['✦', '⚔', '⌂', '⚔', '♛'];
    $('cFicha').innerHTML = '<div class="f-cab"><span class="f-glifo ' + estadoPueblo(w.id) + '">' + esc(GLIFO[w.id]) + '</span><div><h2>' + esc(w.lugar) + '</h2><p class="lugar">' + esc(w.tema) + '</p></div></div>' +
      '<div class="f-avs">' + w.aventuras.map(function (a, i) { var st = F.estrellas(estado().aventuras[w.id + '-' + (i + 1)]), sig = ok && pendiente(w.id) === i + 1; return '<span class="av' + (st ? ' ok' : '') + (sig ? ' sig' : '') + (i === 4 ? ' jefe' : '') + '" title="' + esc(a.nombre + ' · ' + a.tipo) + '" aria-label="' + esc(a.nombre) + (st ? ', ' + st + ' estrellas' : '') + '"><i>' + ICONO[i] + '</i><b>' + (st ? '★'.repeat(st) : '') + '</b></span>'; }).join('') + '</div>' +
      '<div class="enem">' + w.enemigos.map(function (e, k) { return '<img src="' + retrato(e, k > 0) + '" alt="' + esc(NOMBRE_ENEMIGO[e]) + '" title="' + esc(NOMBRE_ENEMIGO[e]) + '" width="' + (k ? 64 : 48) + '" height="' + (k ? 64 : 48) + '">'; }).join('') + '</div>' +
      (ok && ecosDe(w.id).length ? '<p class="f-ecos">👻 ' + ecosDe(w.id).length + (ecosDe(w.id).length > 1 ? ' ecos del olvido te esperan' : ' eco del olvido te espera') + '</p>' : '') +
      (ok ? '<button type="button" class="gl-btn" id="cEntrar">▶ ' + (hechas ? 'Volver' : 'Entrar') + '</button>' : '<p class="bloqueo">🔒 ' + CAM.vecinos(w.id).map(function (v) { return esc(lugar(v.id)); }).join(' · ') + '</p>');
    var b = $('cEntrar'); if (b) b.onclick = function () { cargarMundo(w.id); };
    document.querySelectorAll('.cm').forEach(function (m) { m.setAttribute('aria-current', String(+m.dataset.m === w.id)); });
    var bf = document.querySelector('.cm-final'); if (bf) bf.setAttribute('aria-current', 'false');
    var tocado = document.querySelector('.cm[aria-current="true"]'); if (tocado && tocado.parentNode.lastChild !== tocado) tocado.parentNode.appendChild(tocado);
  }

  /* ---------- Menús (misiones, inventario, tienda, ajustes) ---------- */
  function abrirMenu(cual) {
    var e = estado(), h = heroe(), m = $('menu'), cuerpo = $('mCuerpo');
    G.modoPrevio = G.modo === 'menu' ? G.modoPrevio : G.modo; G.modo = 'menu';
    document.querySelectorAll('#menu [data-pest]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.pest === cual)); });
    if (cual === 'misiones') {
      cuerpo.innerHTML = '<h2>Misiones</h2>' + D.mundos.map(function (w) { var ok = desbloqueado(w.id); return '<details' + (W && w.id === W.id ? ' open' : '') + '><summary>' + (ok ? '' : '🔒 ') + w.id + ' · ' + esc(w.lugar) + ' — ' + [1, 2, 3, 4, 5].filter(function (k) { return hecha(w.id, k); }).length + '/5</summary><ol class="avs">' + w.aventuras.map(function (a, i) { return '<li class="' + (hecha(w.id, i + 1) ? 'ok' : '') + '"><b>' + esc(a.nombre) + '</b> <small>' + esc(a.tipo) + '</small><br><small>' + esc(a.historia) + '</small></li>'; }).join('') + '</ol></details>'; }).join('');
    } else if (cual === 'inventario') {
      cuerpo.innerHTML = '<h2>Inventario de ' + esc(h.corto) + '</h2><div class="inv"><div><span class="moneda"></span><b>' + e.monedas + '</b> monedas</div><div>🧪 <b>' + e.inv.pocion + '</b> pociones (+2 ♥ en combate)</div><div>⭐ Nivel <b>' + e.nivel + '</b> · ' + e.xp + ' XP</div><div>♥ Vida máxima: <b>' + vidasMax() + '</b></div><div>🃏 <b>' + e.cartas.length + '</b> / 60 cartas</div><div>🗝️ <b>' + e.cofres.length + '</b> cofres abiertos</div></div>' +
        '<h3>Piezas del Compás e insignias</h3><div class="insignias">' + D.mundos.map(function (w) { var ok = e.insignias.indexOf(w.id) >= 0; return '<span class="ins' + (ok ? ' ok' : '') + '" title="' + esc(w.lugar) + '">' + w.id + '</span>'; }).join('') + '</div>' +
        '<h3>Habilidad</h3><p>✦ <b>' + esc(h.habilidad) + '</b>: ' + DESC_HAB[HABILIDAD[h.id] || 'pista'] + ' (una vez por combate).</p><p><a class="gl-btn azul" href="../coleccion/index.html">🃏 Abrir el álbum</a></p>';
    } else if (cual === 'mazo') {
      var mz = e.mazo || [], propias = D.cartas.filter(function (c) { return e.cartas.indexOf(c.id) >= 0; });
      cuerpo.innerHTML = '<h2>🃏 Mazo de combate <small>' + mz.length + ' / 3</small></h2><p class="nota">Lleva hasta 3 cartas. En cada combate puedes usar su poder tantas veces como su nivel. Las cartas repetidas de los sobres suben de nivel.</p>' +
        '<ul class="poderes">' + Object.keys(EFECTO).map(function (k) { return '<li>' + EFECTO[k].ico + ' <b>' + esc(D.categorias[k]) + '</b>: ' + DESC_HAB[EFECTO[k].t] + '</li>'; }).join('') + '</ul>' +
        (propias.length ? '<div class="mazo-lista">' + propias.map(function (c) { var on = mz.indexOf(c.id) >= 0, nv = C.rpg.nivelCarta(c.id), ef = EFECTO[c.categoria] || EFECTO.historia;
          return '<button type="button" class="mz r-' + c.rareza + '" data-mz="' + c.id + '" aria-pressed="' + on + '"><img src="' + GaloisArte.carta(c) + '" alt=""><b>' + esc(c.nombre) + '</b><small>' + ef.ico + ' Nv ' + nv + ' · ' + '●'.repeat(nv) + '</small></button>'; }).join('') + '</div>'
          : '<p class="nota">Aún no tienes cartas. Supera aventuras: cada victoria abre un sobre.</p>');
      cuerpo.querySelectorAll('[data-mz]').forEach(function (b) { b.onclick = function () { var id = b.dataset.mz, act = estado().mazo || [], i = act.indexOf(id);
        if (i >= 0) act.splice(i, 1); else if (act.length < 3) act.push(id); else { SFX.mal(); mostrarAviso('Mazo completo', 'Quita una carta antes de añadir otra'); return; }
        C.rpg.mazo(act); SFX.ok(); abrirMenu('mazo'); }; });
    } else if (cual === 'tienda') {
      cuerpo.innerHTML = '<h2>Puesto de la plaza</h2><p>Tienes <span class="moneda"></span><b id="tM">' + e.monedas + '</b> monedas y 🧪 <b id="tP">' + e.inv.pocion + '</b> pociones.</p><button type="button" class="gl-btn" id="comprar">Comprar poción · 15 monedas</button><p class="nota" id="tMsg">Las monedas solo sirven dentro del juego y no cambian ninguna nota.</p>';
      $('comprar').onclick = function () { var ok = C.rpg.comprarPocion(15); $('tMsg').textContent = ok ? '¡Poción comprada!' : 'No tienes monedas suficientes. Abre cofres del saber o supera aventuras.'; if (ok) SFX.cofre(); var e2 = estado(); $('tM').textContent = e2.monedas; $('tP').textContent = e2.inv.pocion; actualizarHUD(); };
    } else if (cual === 'ajustes') {
      cuerpo.innerHTML = '<h2>Ajustes</h2><h3>Eco del Compás</h3><p class="nota">El Compás guarda los ecos de grandes matemáticos. Elige quién lucha contigo.</p><div class="heroes" id="aHeroes"></div>' +
        '<h3>Dificultad</h3><div class="difs">' + [['explorador', 'Explorador', '3 opciones, pistas ilimitadas, los fallos quitan medio corazón'], ['aventurero', 'Aventurero', '4 opciones, 2 pistas por reto'], ['maestro', 'Maestro', 'escribes las respuestas numéricas, sin pistas']].map(function (d) { return '<label><input type="radio" name="dif" value="' + d[0] + '"' + (G.dif === d[0] ? ' checked' : '') + '> <b>' + d[1] + '</b> <small>' + d[2] + '</small></label>'; }).join('') + '</div>' +
        '<h3>Ritmo de juego</h3><label><input type="checkbox" id="aAdap"' + (opcion('adaptativa', true) ? ' checked' : '') + '> Reto adaptativo <small>(cada 3 aciertos seguidos sube un nivel; tras 2 fallos seguidos baja y aparece una pista)</small></label><br><label><input type="checkbox" id="aCarga"' + (opcion('carga', true) ? ' checked' : '') + '> Contraataque en los jefes <small>(barra de carga: si aciertas antes de que se llene, ganas monedas; no quita vida)</small></label><br><label><input type="checkbox" id="aVib"' + (opcion('vibracion', true) ? ' checked' : '') + '> Vibración en el móvil</label><br><label><input type="checkbox" id="aAuto"' + (opcion('autoavance', true) ? ' checked' : '') + '> Avanzar solo tras acertar <small>(pulsa la explicación para pararlo)</small></label>' +
        '<h3>Opciones</h3><label><input type="checkbox" id="aMus"' + (MUS.activa() ? ' checked' : '') + '> Música</label> <label>Volumen <input type="range" id="aVol" min="0" max="1" step="0.05" value="' + MUS.volumen() + '"></label><br><label><input type="checkbox" id="aSon"' + (G.sonido ? ' checked' : '') + '> Efectos de sonido</label> <label><input type="checkbox" id="aTac"' + (tactilVisible() ? ' checked' : '') + '> Controles táctiles en pantalla</label><br><label><input type="checkbox" id="aLibre"' + (modoLibre() ? ' checked' : '') + '> Exploración libre <small>(mover al héroe con la cruceta en vez de tocar las paradas del tablero)</small></label>' +
        '<h3>Perfil</h3><p>Alias: <b>' + esc(C.activo()) + '</b>. Cambia de alias o exporta tu progreso desde el <a href="../coleccion/index.html">álbum</a>.</p>' +
        '<details><summary>Modo docente</summary><p>Permite abrir todos los mundos para revisarlos en clase. No concede cartas ni recompensas: hay que superar las aventuras igualmente.</p><input id="aCod" placeholder="Código docente" autocomplete="off"> <button type="button" id="aDoc">' + (docente() ? 'Desactivar' : 'Activar') + '</button> <span id="aDocMsg"></span></details>';
      var hs = heroesTodos(); $('aHeroes').innerHTML = hs.map(function (x) { return '<button type="button" data-h="' + x.id + '" aria-pressed="' + (x.id === G.heroeId) + '"><canvas width="32" height="44"></canvas><b>' + esc(x.corto) + '</b></button>'; }).join('');
      $('aHeroes').querySelectorAll('button').forEach(function (b) { var c2 = b.querySelector('canvas').getContext('2d'); S.pintar(c2, S.hojaHeroe(b.dataset.h), 'idle', 'down', 0, 16, 42, 1); b.onclick = function () { G.heroeId = b.dataset.h; try { localStorage.setItem('galoisLegacy.heroe', G.heroeId); } catch (e2) {} C.rpg.preferencias({ heroe: G.heroeId }); abrirMenu('ajustes'); actualizarHUD(); }; });
      cuerpo.querySelectorAll('[name=dif]').forEach(function (r) { r.onchange = function () { G.dif = r.value; C.rpg.preferencias({ dificultad: G.dif }); }; });
      $('aAdap').onchange = function () { fijarOpcion('adaptativa', this.checked); };
      $('aAuto').onchange = function () { fijarOpcion('autoavance', this.checked); };
      $('aCarga').onchange = function () { fijarOpcion('carga', this.checked); };
      $('aVib').onchange = function () { fijarOpcion('vibracion', this.checked); };
      $('aMus').onchange = function () { MUS.activar(this.checked); pintarBotonMusica(); };
      $('aVol').oninput = function () { MUS.volumen(this.value); };
      $('aSon').onchange = function () { G.sonido = this.checked; try { localStorage.setItem('galoisLegacy.sonido', G.sonido ? '1' : '0'); } catch (e2) {} };
      $('aLibre').onchange = function () { fijarOpcion('libre', this.checked); };
      $('aTac').onchange = function () { try { localStorage.setItem('galoisLegacy.tactil', this.checked ? '1' : '0'); } catch (e2) {} };
      $('aDoc').onclick = function () { try { if (docente()) { localStorage.removeItem('galoisLegacy.docente'); $('aDocMsg').textContent = 'Desactivado.'; } else if ($('aCod').value.trim().toUpperCase() === 'ALARIFES') { localStorage.setItem('galoisLegacy.docente', '1'); $('aDocMsg').textContent = 'Todos los mundos abiertos.'; } else $('aDocMsg').textContent = 'Código incorrecto.'; } catch (e2) {} };
    } else if (cual === 'cuaderno') {
      var cu = F.cuaderno(), pend = F.pendientes();
      cuerpo.innerHTML = '<h2>📓 Cuaderno de errores</h2><p>Cada fallo se anota aquí. Vuelve a él en días distintos: un error sale del cuaderno cuando lo aciertas <b>tres veces</b> en repasos separados (1, 3 y 7 días).</p>' +
        (cu.length ? '<p><button type="button" class="gl-btn" id="mRepasar">▶ Repasar ahora' + (pend.length ? ' (' + pend.length + ' para hoy)' : '') + '</button></p>' : '<p class="nota">Tu cuaderno está vacío. ¡Sigue así!</p>') +
        '<ul class="cuaderno">' + cu.map(function (c) { var w = D.mundos[c.m - 1]; var dias = Math.max(0, Math.ceil((c.prox - Date.now()) / 864e5)); return '<li><small>' + esc(w ? w.lugar + ' · ' + w.tema : '') + ' · <span class="cajas" title="Repasos acertados">' + [0, 1, 2].map(function (k) { return k < c.caja ? '●' : '○'; }).join('') + '</span> · ' + (dias ? 'repasar en ' + dias + (dias === 1 ? ' día' : ' días') : '<b>¡toca repasar!</b>') + '</small><p>' + esc(c.texto) + '</p><p>' + (c.tuya ? 'Dijiste <s>' + esc(c.tuya) + '</s> · ' : '') + 'Correcta: <strong>' + esc(c.respuesta) + '</strong></p><details><summary>Por qué</summary><p>' + esc(c.explicacion) + '</p></details></li>'; }).join('') + '</ul>';
      var br = $('mRepasar'); if (br) br.onclick = function () { $('menu').hidden = true; G.modo = G.modoPrevio || G.base; iniciarPractica(F.planRepaso(), 'repaso'); };
    } else if (cual === 'progreso') {
      var di = F.diario(), fl = C.rpg.flujo(), tot = 0;
      D.mundos.forEach(function (w) { tot += estrellasMundo(w.id); });
      cuerpo.innerHTML = '<h2>📈 Mi progreso</h2><div class="inv"><div>🔥 Racha diaria: <b>' + di.racha + '</b> (mejor: ' + di.mejor + ')</div><div>⚡ Mejor combo: <b>' + (fl.mejorCombo || 0) + '</b></div><div>⭐ Estrellas: <b>' + tot + '</b> / ' + D.mundos.length * 15 + '</div><div>📓 Errores corregidos: <b>' + (fl.corregidos || 0) + '</b></div></div>' +
        '<h3>Dominio de cada tema</h3><p class="nota">Se calcula con tus últimas 20 respuestas de cada mundo: refleja lo que sabes hoy, no lo que fallaste al principio.</p><ul class="temas">' +
        D.mundos.map(function (w) { var dm = F.dominio(w.id), ok = desbloqueado(w.id); return '<li class="' + (ok ? '' : 'bloq') + '"><span><b>' + w.id + ' · ' + esc(w.tema) + '</b><small>' + esc(w.lugar) + ' · ⭐ ' + estrellasMundo(w.id) + '/15</small></span>' + (dm ? '<span class="db"><i style="width:' + dm.pct + '%"></i></span><em>' + dm.rango + ' · ' + dm.pct + '%</em>' : '<em>' + (ok ? 'sin datos' : '🔒') + '</em>') + '</li>'; }).join('') + '</ul>';
    } else if (cual === 'ayuda') {
      cuerpo.innerHTML = '<h2>Cómo se juega</h2><ul class="ayuda"><li><b>En cada pueblo:</b> toca la parada que brilla (o el botón <b>▶ ¡Vamos!</b>) y tu héroe salta hasta ella. Las paradas van del 1 al 5; la 5 es el jefe. 💬 habla con un vecino, 🎁 abre un cofre, ✦ recoge un fragmento.</li><li><b>Exploración libre</b> (se activa en Ajustes) · <b>Moverse:</b> flechas o WASD (Mayúsculas para correr). En tableta y móvil, la cruceta: si la empujas hasta el borde, corres.</li><li><b>Hablar, abrir, examinar:</b> Espacio, Intro o E; en pantalla táctil, el botón A.</li><li><b>Misión:</b> sigue la marca amarilla <span style="color:#ffe28a">▮</span>. Cada mundo tiene cinco aventuras en orden: exploración, combate, construcción, minijefe y jefe.</li><li><b>Combates:</b> cada acierto daña al enemigo. Si fallas, verás por qué y recibirás otro reto parecido. Nunca pierdes monedas ni cartas. Con teclado: <b>1-4</b> eligen respuesta e <b>Intro</b> continúa.</li><li><b>Reto adaptativo:</b> tres aciertos seguidos suben el nivel del reto; dos fallos seguidos lo bajan y te dan una pista. Así siempre juegas en tu punto justo.</li><li><b>Rachas y estrellas:</b> encadena aciertos para hacer combos (monedas extra). Supera una aventura sin fallos para conseguir ★★★.</li><li><b>Reto diario y cuaderno:</b> cada fallo se anota en tu 📓 cuaderno. El reto diario mezcla esos errores con temas que ya superaste: repasar en días distintos es la mejor forma de no olvidar.</li><li><b>Habilidad:</b> cada matemático tiene una habilidad que puedes usar una vez por combate.</li><li><b>Cofres del saber:</b> resuélvelos para ganar monedas; con ellas compras pociones.</li><li><b>Recompensas:</b> XP, niveles, monedas, insignias y cartas son del juego y <b>no cambian tus notas</b>.</li></ul>';
    }
    m.hidden = false;
  }
  document.querySelectorAll('#menu [data-pest]').forEach(function (b) { b.onclick = function () { abrirMenu(b.dataset.pest); }; });
  $('mCerrar').onclick = function () { $('menu').hidden = true; G.modo = G.modoPrevio || G.base; if (G.modo === 'campina') abrirCampina(); else if (W && (G.base === 'tablero') === modoLibre() && (G.modo === 'mapa' || G.modo === 'tablero')) cargarMundo(W.id); else { actualizarHUD(); pintarTablero(); } };
  $('bMenu').onclick = function () { abrirMenu('misiones'); };
  $('bAjustes').onclick = function () { abrirMenu('ajustes'); };
  $('bInv').onclick = function () { abrirMenu('inventario'); };
  $('bCampina').onclick = function () { abrirCampina(); };
  function pintarBotonMusica() { ['bMusica', 'cMusica'].forEach(function (id) { var b = $(id); if (!b) return; b.setAttribute('aria-pressed', String(MUS.activa())); b.title = MUS.activa() ? 'Silenciar música' : 'Activar música'; b.firstChild.textContent = MUS.activa() ? '🎵' : '🔇'; }); }
  ['bMusica', 'cMusica'].forEach(function (id) { var b = $(id); if (b) b.onclick = function () { MUS.activar(!MUS.activa()); pintarBotonMusica(); }; });
  pintarBotonMusica();
  $('cAjustes').onclick = function () { abrirMenu('ajustes'); };
  $('cAyuda').onclick = function () { abrirMenu('ayuda'); };
  $('cDiario').onclick = function () { iniciarPractica(F.planDiario(hecha), 'diario'); };

  /* =====================================================================
     TABLERO DEL PUEBLO (modo por defecto)
     ---------------------------------------------------------------------
     En lugar de mover al héroe con la cruceta, el pueblo se ve entero como
     un tablero de juego de mesa: las cinco aventuras son paradas numeradas
     unidas por un camino. Se toca la parada que brilla (o el botón grande)
     y el héroe salta hasta ella. Vecinos, cofres y fragmentos también se
     tocan directamente. La exploración libre sigue disponible en Ajustes.
     ===================================================================== */
  var ICONO_ETAPA = ['✦', '⚔', '⌂', '⚔', '♛'];
  var tcv = $('puLienzo'), tctx = tcv ? tcv.getContext('2d') : null;
  if (tctx) tctx.imageSmoothingEnabled = false;
  function modoLibre() { return opcion('libre', false); }
  function enTablero() { return G.base === 'tablero'; }
  function pos(x, y) { return 'left:' + (100 * x / (MW.W * T)).toFixed(2) + '%;top:' + (100 * y / (MW.H * T)).toFixed(2) + '%'; }
  function dentro(x, y) { return { x: Math.max(10, Math.min(MW.W * T - 10, x)), y: Math.max(18, Math.min(MW.H * T - 6, y)) }; }
  /* Paradas: dónde se dibuja la marca (x, y) y dónde aterriza el héroe (hx, hy). */
  function paradas() {
    var def = W.def, v = vecinoMision(), b = edificios.find(function (b) { return b.obra; });
    function ene(p) { return { x: p[0] * T + 8, y: p[1] * T - 10, hx: p[0] * T - 10, hy: p[1] * T + 14 }; }
    var L = [
      { x: v.px, y: v.py - 24, hx: v.px - 16, hy: v.py },
      ene(def.enemigo2),
      { x: (b.x + b.w / 2) * T, y: (b.y + b.h * .4) * T, hx: (b.x + b.w / 2) * T, hy: (b.y + b.h) * T + 12 },
      ene(def.minijefe),
      { x: jefe.x0, y: jefe.y0 - 34, hx: jefe.x0 - 24, hy: jefe.y0 }
    ];
    return L.map(function (p, i) { var h = dentro(p.hx, p.hy); p.hx = h.x; p.hy = h.y; p.e = i + 1; return p; });
  }
  function estadoEtapa(e) { if (hecha(W.id, e)) return 'hecha'; return pendiente(W.id) === e ? 'sig' : 'bloq'; }
  function recogidos() { return Object.keys(G.recogidos).length; }
  function buscandoFragmentos() { return pendiente(W.id) === 1 && G.hablado.mision1 && recogidos() < 3; }

  /* El héroe salta en arco hasta un punto y después ejecuta la acción. */
  function irA(x, y, fin) {
    var J = G.jug, d = Math.hypot(x - J.x, y - J.y);
    if (Math.abs(x - J.x) > 2) J.dir = x > J.x ? 'right' : 'left';
    if (d < 4) { fin && fin(); return; }
    G.tab = { x0: J.x, y0: J.y, x1: x, y1: y, t0: G.t, dur: REDUCIDO ? .01 : Math.min(.9, .35 + d / 500), fin: fin };
    J.anim = 'walk'; J.t0 = G.t; SFX.paso();
  }
  function actualizarTablero() {
    var m = G.tab, J = G.jug; if (!m) return;
    var u = Math.min(1, (G.t - m.t0) / m.dur), s = u * u * (3 - 2 * u);
    J.x = m.x0 + (m.x1 - m.x0) * s; J.y = m.y0 + (m.y1 - m.y0) * s; seguir(J.x, true); J.alto = Math.sin(u * Math.PI) * Math.min(22, 8 + Math.hypot(m.x1 - m.x0, m.y1 - m.y0) / 10);
    if (u >= 1) { J.alto = 0; J.anim = 'idle'; J.t0 = G.t; G.tab = null; SFX.paso(); if (m.fin) m.fin(); }
  }
  function dibujarTablero() {
    if (!tctx || !capas[0]) return;
    var c0 = ctx, w0 = VW, h0 = VH, cam = G.cam;
    ctx = tctx; VW = tcv.width; VH = tcv.height; G.cam = { x: 0, y: 0 };
    try {
      dibujarMapa();
      /* Aro dorado y flecha sobre el héroe: en el tablero se ve pequeño */
      var J = G.jug, a = .55 + .45 * Math.sin(G.t * 5), y0 = Math.round(J.y);
      ctx.strokeStyle = 'rgba(255,226,138,' + a.toFixed(2) + ')'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(Math.round(J.x), y0 + 1, 10, 4, 0, 0, Math.PI * 2); ctx.stroke();
      var fy = y0 - 34 - (J.alto || 0) + Math.round(Math.sin(G.t * 6) * 2);
      ctx.fillStyle = '#1a1124'; ctx.beginPath(); ctx.moveTo(J.x - 6, fy - 1); ctx.lineTo(J.x + 6, fy - 1); ctx.lineTo(J.x, fy + 7); ctx.fill();
      ctx.fillStyle = '#ffe28a'; ctx.beginPath(); ctx.moveTo(J.x - 4, fy); ctx.lineTo(J.x + 4, fy); ctx.lineTo(J.x, fy + 5); ctx.fill();
    } finally { ctx = c0; VW = w0; VH = h0; G.cam = cam; }
  }
  function libreParaTocar() { return G.modo === 'tablero' && !G.tab && !G.tragaAbierta; }

  function tocarEtapa(e) {
    if (!libreParaTocar()) return;
    var st = estadoEtapa(e), p = pendiente(W.id), P = paradas()[e - 1], wd = W.datos;
    if (st === 'bloq') { SFX.mal(); return mostrarAviso('🔒 Aún no', 'Antes: aventura ' + p + ' · ' + wd.aventuras[p - 1].nombre); }
    if (e === 1 && buscandoFragmentos()) return irAlFragmento();
    var hayEnemigo = e === 2 || e === 4 || e === 5;
    if (hayEnemigo) misterio(true, e === 5);
    irA(P.hx, P.hy, function () {
      G.jug.dir = P.x >= G.jug.x ? 'right' : 'left';
      var av = wd.aventuras[e - 1], enem = e === 2 ? wd.enemigos[0] : e === 4 ? wd.enemigos[1] : e === 5 ? wd.jefe : null;
      var quien = enem ? NOMBRE_ENEMIGO[enem] : e === 1 ? vecinoMision().nombre : (edificios.find(function (b) { return b.obra; }) || {}).nombre || av.nombre;
      if (st === 'hecha') {
        var est = F.estrellas(estado().aventuras[W.id + '-' + e]);
        return dialogo([{ quien: quien, txt: 'Ya superaste «' + av.nombre + '» con ' + '★★★'.slice(0, est) + '☆☆☆'.slice(est) + '. ¿La repites para conseguir más estrellas? (Toca para empezar)' }],
          function () { iniciarAventura(e, e === 5 ? jefe : enemigos.find(function (x) { return x.etapa === e; }) || null, e === 1 ? vecinoMision() : null); });
      }
      if (e === 1) return hablar(vecinoMision());
      if (e === 3) return dialogo([{ quien: quien, txt: av.historia + ' Resuelve los retos para reconstruirlo.' }], function () { iniciarAventura(3); });
      if (e === 5) return hablarJefe();
      dialogo((OLVIDO[enem] ? [{ quien: quien, txt: OLVIDO[enem] }] : []).concat([{ quien: quien, txt: av.historia }]), function () { iniciarAventura(e, enemigos.find(function (x) { return x.etapa === e; }) || null); });
    });
  }
  function irAlFragmento() {
    var J = G.jug, libres = fragmentos.filter(function (f) { return !G.recogidos[f.i]; });
    libres.sort(function (a, b) { return Math.hypot(a.x - J.x, a.y - J.y) - Math.hypot(b.x - J.x, b.y - J.y); });
    if (libres[0]) tocarFragmento(libres[0].i);
  }
  function tocarCofre(c) {
    if (!libreParaTocar()) return;
    var h = dentro(c.x * T - 6, c.y * T + 14);
    irA(h.x, h.y, function () { G.jug.dir = 'right'; abrirCofre(c); });
  }
  function tocarVecino(v) {
    if (!libreParaTocar()) return;
    var h = dentro(v.px + (G.jug.x < v.px ? -16 : 16), v.py);
    irA(h.x, h.y, function () { G.jug.dir = v.px > G.jug.x ? 'right' : 'left'; v.dirA = G.jug.dir === 'right' ? 'left' : 'right'; hablar(v); });
  }

  /* ---------- Ecos del olvido ----------
     Las preguntas falladas que ya toca repasar (cuaderno de errores, repaso espaciado)
     aparecen como fantasmas del enemigo en el pueblo donde se fallaron. Vencerlas
     cuenta como repaso y abre un sobre del pueblo. */
  function ecosDe(m) { return F.pendientes().filter(function (c) { return c.m === m; }).slice(0, 3); }
  function enemigoDeEco(c, wd) { return c.e === 4 ? wd.enemigos[1] : c.e === 5 ? wd.jefe : wd.enemigos[0]; }
  function sitioEco(i) { return sitioLibre(W.id * 31 + i * 7); }
  function sitioLibre(semilla, evitar) {
    var P = paradas();
    for (var k = 0; k < 200; k++) {
      var tx = 2 + Math.floor(Math.abs(Math.sin(semilla + k * 12.9898) * 43758.5453) % (MW.W - 4)), ty = 3 + Math.floor(Math.abs(Math.sin(semilla + k * 78.233) * 12345.678) % (MW.H - 6));
      if (!solidos[ty] || solidos[ty][tx]) continue;
      var x = tx * T + 8, y = ty * T + 14;
      if (P.some(function (q) { return Math.hypot(q.x - x, q.y - y) < 40; })) continue;
      if (evitar && evitar.some(function (q) { return Math.hypot(q.x - x, q.y - y) < 48; })) continue;
      return { x: x, y: y };
    }
    return { x: (6 + (semilla % 5) * 4) * T, y: 18 * T };
  }

  /* ---------- Busca el fragmento (aventura 1) ----------
     Cada fragmento está escondido en uno de tres sitios marcados con un valor.
     La pista es un reto del pueblo: el fragmento está donde pone la respuesta. */
  function preguntaCorta() {
    for (var e = 1; e <= 4; e++) for (var k = 0; k < 6; k++) {
      var q = generar(W.id, e, DIF[G.dif]); if (!q) break;
      var ops = [q.respuesta].concat(barajar(q.distractores.filter(function (d) { return !RT.igual(d, q.respuesta); })).slice(0, 2));
      if (ops.length === 3 && ops.every(function (o) { return String(o).length <= 7; })) { q.ops = barajar(ops); return q; }
    }
    return null;
  }
  function caza() {
    var n = recogidos(); if (n >= 3) return null;
    if (!G.caza || G.caza.n !== n || G.caza.mundo !== W.id) G.caza = { n: n, mundo: W.id, q: preguntaCorta(), malas: {}, pista: false };
    return G.caza.q ? G.caza : null;
  }
  /* Tragaperras del fragmento: tres rodillos giran y se paran en tres valores; el trozo está en el que responde al reto */
  function tocarFragmento(i) {
    if (!libreParaTocar() || !buscandoFragmentos() || G.recogidos[i]) return;
    var fr = fragmentos[i], h = dentro(fr.x, fr.y + 4);
    irA(h.x, h.y, function () { if (caza()) abrirTragaperras(i); else recogerFragmento(i); });
  }
  function recogerFragmento(i) {
    var fr = fragmentos[i]; G.recogidos[i] = true; SFX.cofre(); vibrar([20, 30, 40]);
    for (var k = 0; k < 16; k++) particulas.push({ x: fr.x, y: fr.y - 8, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 40, t: G.t, c: k % 3 ? '#ffe28a' : '#ffffff' });
    var n = recogidos(); mostrarAviso('✦ Fragmento ' + n + ' de 3', n === 3 ? '¡Ya los tienes! Vuelve con ' + vecinoMision().nombre : '');
    actualizarHUD(); pintarTablero();
    if (n === 3) setTimeout(function () { if (G.modo === 'tablero') tocarEtapa(1); }, REDUCIDO ? 0 : 900);
  }
  function abrirTragaperras(fi) {
    var c = caza(); if (!c) return recogerFragmento(fi);
    var el = $('traga'); if (!el) { el = document.createElement('div'); el.id = 'traga'; el.className = 'traga'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    if (G.tragaAbierta) return; G.tragaAbierta = true; G.tragaUlt = fi;
    var q = c.q, pool = [].concat(q.distractores, q.ops).filter(function (v) { return String(v).length <= 7; }), ALTO = 64, VUELTAS = 14, PREMIO = 5;
    // si ya se giró (se cerró tras fallar), los rodillos salen parados
    function tira(final) { var t = [c.girado ? final : '?']; for (var k = 1; k < VUELTAS; k++) t.push(pool[Math.floor(Math.random() * pool.length)]); t.push(final); return t; }
    el.innerHTML = '<div class="tg-caja gl-box"><button type="button" class="tg-x" aria-label="Cerrar">✕</button>' +
      '<p class="tg-sup">🎰 Fragmento ' + (c.n + 1) + ' de 3</p><p class="tg-reto">' + esc(q.texto) + '</p>' +
      '<div class="tg-maquina"><div class="tg-luces" aria-hidden="true">' + '<i></i>'.repeat(9) + '</div><div class="tg-rodillos">' +
      q.ops.map(function (o, r) { return '<button type="button" class="tg-rod' + (c.malas[r] ? ' vacio' : '') + '" data-r="' + r + '" aria-label="' + (c.girado ? esc(o) : 'Rodillo ' + (r + 1)) + '"><span class="tg-tira">' + tira(o).map(function (v) { return '<span>' + esc(v) + '</span>'; }).join('') + '</span></button>'; }).join('') +
      '</div>' + (c.girado ? '' : '<button type="button" class="tg-palanca" aria-label="Tirar de la palanca"><i></i><b></b></button>') + '</div>' +
      '<p class="tg-msg" aria-live="polite">' + (c.girado ? '¿Dónde está el trozo? Toca la respuesta' : '¡Tira de la palanca! 🪙 +' + PREMIO + ' si aciertas a la primera') + '</p>' +
      (q.pista ? '<p class="tg-pista"' + (c.pista ? '' : ' hidden') + '>💡 ' + esc(q.pista) + '</p>' : '') + '</div>';
    el.hidden = false;
    var caja = el.querySelector('.tg-caja'), rods = [].slice.call(el.querySelectorAll('.tg-rod')), msg = el.querySelector('.tg-msg'), palanca = el.querySelector('.tg-palanca'), girando = false;
    function cerrar() { el.hidden = true; G.tragaAbierta = false; pintarTablero(); }
    el.querySelector('.tg-x').onclick = cerrar;
    function listo() { msg.textContent = '¿Dónde está el trozo? Toca la respuesta'; rods.forEach(function (x, k) { x.setAttribute('aria-label', String(q.ops[k])); x.classList.add('parado'); }); }
    function girar() {
      if (girando || c.girado) return; girando = true;
      if (palanca) { palanca.classList.add('bajada'); palanca.disabled = true; }
      tono(196, .08, 'square', .05); tono(262, .1, 'square', .05, .08); vibrar(20); msg.textContent = 'Girando…';
      rods.forEach(function (b, r) {
        var tiraEl = b.querySelector('.tg-tira'), dur = REDUCIDO ? 0 : 900 + r * 450;
        requestAnimationFrame(function () { requestAnimationFrame(function () { tiraEl.style.transition = dur ? 'transform ' + dur + 'ms cubic-bezier(.15,.7,.25,1.04)' : 'none'; tiraEl.style.transform = 'translateY(' + (-VUELTAS * ALTO) + 'px)'; }); });
        setTimeout(function () {
          if (!G.tragaAbierta) return;
          b.classList.add('parado'); tono(660 + r * 140, .07, 'square', .05); vibrar(15);
          if (r === rods.length - 1) { c.girado = true; girando = false; listo(); }
        }, dur + 30);
      });
    }
    if (c.girado) rods.forEach(function (b) { b.querySelector('.tg-tira').style.transform = 'translateY(' + (-VUELTAS * ALTO) + 'px)'; b.classList.add('parado'); });
    if (palanca) palanca.onclick = girar;
    rods.forEach(function (b, r) {
      b.onclick = function () {
        if (!c.girado) return girar();
        if (girando || c.malas[r] || b.classList.contains('tg-gana')) return;
        var ok = RT.igual(q.ops[r], q.respuesta), primera = !Object.keys(c.malas).length;
        if (!PRUEBA) F.registrar(q, ok, q.ops[r]);
        if (ok) {
          rods.forEach(function (x) { x.disabled = true; }); b.classList.add('tg-gana'); el.querySelector('.tg-maquina').classList.add('tg-gana');
          tono(784, .1, 'square', .06); tono(1046, .1, 'square', .06, .1); tono(1318, .2, 'square', .06, .2);
          if (primera) {
            if (!PRUEBA) { C.rpg.premioPractica(PREMIO, 0); actualizarHUD(); }
            msg.innerHTML = '🎉 ¡PREMIO A LA PRIMERA! <b>+' + PREMIO + ' 🪙</b>'; vibrar([30, 40, 30, 40, 80]);
            for (var k = 0; k < (REDUCIDO ? 0 : 22); k++) { var m = document.createElement('i'); m.className = 'tg-moneda'; m.style.left = Math.round(Math.random() * 96) + '%'; m.style.animationDelay = (Math.random() * .5).toFixed(2) + 's'; m.style.animationDuration = (.9 + Math.random() * .6).toFixed(2) + 's'; caja.appendChild(m); }
            [1318, 1568, 2093].forEach(function (f, k) { tono(f, .08, 'square', .04, .35 + k * .09); });
          } else msg.textContent = '¡PREMIO! Era ' + q.ops[r];
          setTimeout(function () { cerrar(); recogerFragmento(fi); }, REDUCIDO ? 400 : primera ? 1700 : 1100);
        } else {
          c.malas[r] = true; c.pista = true; b.classList.add('vacio'); SFX.mal(); vibrar(80);
          msg.textContent = 'Aquí solo hay polvo… prueba otro'; var pi = el.querySelector('.tg-pista'); if (pi) pi.hidden = false;
        }
      };
    });
  }

  function tocarEco(i) {
    if (!libreParaTocar()) return;
    var lista = ecosDe(W.id), c = lista[i]; if (!c) return;
    var pt = sitioEco(i), h = dentro(pt.x + (G.jug.x < pt.x ? -16 : 16), pt.y), wd = W.datos, enem = enemigoDeEco(c, wd);
    irA(h.x, h.y, function () {
      G.jug.dir = pt.x > G.jug.x ? 'right' : 'left';
      var resumen = String(c.texto || '').length > 70 ? String(c.texto).slice(0, 67) + '…' : c.texto;
      dialogo([{ quien: 'Eco de ' + NOMBRE_ENEMIGO[enem], txt: '«' + resumen + '» Este reto se te resistió y ha vuelto. Si lo vences, el eco se desvanece.' }],
        function () { iniciarPractica(lista.map(function (x) { return { m: x.m, e: x.e, fase: x.fase, cuaderno: x.id }; }), 'eco', enem); });
    });
  }

  /* Retrato de quien espera en la siguiente parada. */
  function retratoParada(e) {
    var wd = W.datos;
    if (e === 2 || e === 4 || e === 5) { var id = e === 2 ? wd.enemigos[0] : e === 4 ? wd.enemigos[1] : wd.jefe; return '<img src="' + retrato(id, e === 5) + '" alt="" width="72" height="72">'; }
    var c = document.createElement('canvas'); c.width = 72; c.height = 72; var x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    if (e === 1) { var v = vecinoMision(); S.pintar(x, v.hoja, 'idle', 'down', 0, 36, 68, 1.4); }
    else { var b = edificios.find(function (b) { return b.obra; }), ed = E.edificio(b.t, b.o), k = Math.min(72 / ed.canvas.width, 72 / ed.canvas.height); x.drawImage(ed.canvas, (72 - ed.canvas.width * k) / 2, 72 - ed.canvas.height * k, ed.canvas.width * k, ed.canvas.height * k); }
    return '<img src="' + c.toDataURL() + '" alt="" width="72" height="72">';
  }

  function pintarTablero() {
    if (!W || !enTablero()) return;
    var pu = $('pueblo'), hud = $('hud'), wd = W.datos, p = pendiente(W.id), P = paradas(), J = G.jug;
    pu.style.setProperty('--arriba', (hud.hidden ? 0 : hud.offsetHeight) + 'px');
    /* Camino: del inicio a cada parada; lo ya recorrido en dorado continuo. */
    var ini = { hx: W.def.inicio[0] * T + 8, hy: W.def.inicio[1] * T + 14 }, pts = [ini].concat(P), seg = '';
    for (var k = 1; k < pts.length; k++) {
      var a = pts[k - 1], b = pts[k], hecho = hecha(W.id, k);
      seg += '<line x1="' + a.hx + '" y1="' + a.hy + '" x2="' + b.hx + '" y2="' + b.hy + '" class="' + (hecho ? 'ok' : k === p ? 'sig' : 'no') + '"/>';
    }
    var html = '<svg class="pu-camino" viewBox="0 0 ' + MW.W * T + ' ' + MW.H * T + '" aria-hidden="true">' + seg + '</svg>';
    /* Paradas de las cinco aventuras */
    P.forEach(function (q) {
      var st = estadoEtapa(q.e), av = wd.aventuras[q.e - 1], est = F.estrellas(estado().aventuras[W.id + '-' + q.e]);
      if (q.e === 1 && buscandoFragmentos()) st = 'espera';
      html += '<button type="button" class="pin etapa ' + st + (q.e === 5 ? ' jefe' : '') + '" data-e="' + q.e + '" style="' + pos(q.x, q.y) + '" aria-label="Aventura ' + q.e + ': ' + esc(av.nombre) + (st === 'hecha' ? ', superada con ' + est + ' estrellas' : st === 'bloq' ? ', bloqueada' : ', siguiente') + '">' +
        '<span class="med">' + (st === 'bloq' ? '🔒' : ICONO_ETAPA[q.e - 1]) + '</span><span class="num">' + q.e + '</span>' +
        (st === 'hecha' ? '<span class="est">' + '★★★'.slice(0, est) + '<i>' + '★★★'.slice(est) + '</i></span>' : '') +
        (st === 'sig' ? '<span class="flecha" aria-hidden="true">▼</span>' : '') + '</button>';
    });
    /* Fragmentos de la aventura 1 */
    var cz = buscandoFragmentos() ? caza() : null;
    if (buscandoFragmentos()) fragmentos.forEach(function (f) { if (!G.recogidos[f.i]) html += '<button type="button" class="pin frag" data-f="' + f.i + '" style="' + pos(f.x, f.y - 6) + '" aria-label="Fragmento ' + (f.i + 1) + '"><span class="med">✦</span></button>'; });
    /* Cofres sin abrir */
    cofres.forEach(function (c, i) { if (!c.abierto) html += '<button type="button" class="pin cofre" data-c="' + i + '" style="' + pos(c.x * T + 8, c.y * T - 2) + '" aria-label="Cofre del saber"><span class="med">🎁</span></button>'; });
    /* Ecos del olvido: retos fallados que ya toca repasar */
    ecosDe(W.id).forEach(function (c, i) { var pt = sitioEco(i), en2 = enemigoDeEco(c, wd); html += '<button type="button" class="pin eco" data-eco="' + i + '" style="' + pos(pt.x, pt.y) + '" aria-label="Eco del olvido: un reto que fallaste"><span class="med"><img src="' + retrato(en2, false) + '" alt=""></span><span class="eco-et">eco</span></button>'; });
    /* Vecinos que no dan misión: bocadillo para hablar; el puesto, tienda */
    vecinos.forEach(function (v, i) { if (v.aventura === 1) return; html += '<button type="button" class="pin vecino' + (v.tienda ? ' tienda' : '') + '" data-v="' + i + '" style="' + pos(v.px, v.py - 22) + '" aria-label="' + (v.tienda ? 'Tienda: ' : 'Hablar con ') + esc(v.nombre) + '"><span class="med">' + (v.tienda ? '🧪' : '💬') + '</span></button>'; });
    $('puMarcas').innerHTML = html;
    $('puMarcas').querySelectorAll('[data-e]').forEach(function (b) { b.onclick = function () { tocarEtapa(+b.dataset.e); }; });
    $('puMarcas').querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { tocarFragmento(+b.dataset.f); }; });
    $('puMarcas').querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { tocarCofre(cofres[+b.dataset.c]); }; });
    $('puMarcas').querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { tocarVecino(vecinos[+b.dataset.v]); }; });
    $('puMarcas').querySelectorAll('[data-eco]').forEach(function (b) { b.onclick = function () { tocarEco(+b.dataset.eco); }; });

    /* Una sola pastilla flotante: qué toca ahora y el botón para ir */
    var sig, av, en;
    if (p === 0) sig = '<span class="pu-ico">★</span><span class="pu-txt"><b>¡Pueblo completado!</b><small>⭐ ' + estrellasMundo(W.id) + ' / 15</small></span><button type="button" class="pu-vamos" id="puVamos" aria-label="Ir a otro pueblo">🗺</button>';
    else if (cz) sig = '<span class="pu-ico frag">🎰</span><span class="pu-txt"><small>Fragmento ' + (cz.n + 1) + ' de 3</small><b>Toca un ✦ y gira</b></span><button type="button" class="pu-vamos" id="puVamos" aria-label="Ir al fragmento más cercano">▶</button>';
    else if (buscandoFragmentos()) sig = '<span class="pu-ico frag">✦</span><span class="pu-txt"><b>Toca los ✦ del mapa</b><small class="pu-frags">' + [0, 1, 2].map(function (k) { return '<i class="' + (k < recogidos() ? 'on' : '') + '">✦</i>'; }).join('') + '</small></span><button type="button" class="pu-vamos" id="puVamos" aria-label="Ir al siguiente fragmento">▶</button>';
    else {
      av = wd.aventuras[p - 1]; en = p === 2 ? wd.enemigos[0] : p === 4 ? wd.enemigos[1] : p === 5 ? wd.jefe : null;
      sig = '<span class="pu-ico">' + retratoParada(p) + '</span><span class="pu-txt"><small>' + p + ' / 5' + (en ? ' · ' + esc(NOMBRE_ENEMIGO[en]) : '') + '</small><b>' + esc(av.nombre) + '</b></span><button type="button" class="pu-vamos" id="puVamos" aria-label="¡Vamos! Ir a la aventura ' + p + '">▶</button>';
    }
    $('puSig').innerHTML = sig;
    $('puSig').className = 'pu-sig' + (en ? ' enemigo' : '');
    $('puVamos').onclick = function () { if (p === 0) abrirCampina(); else if (buscandoFragmentos()) irAlFragmento(); else tocarEtapa(p); };
    /* Encuadre: en vertical el mapa es más ancho que la pantalla; se centra en lo que toca */
    if (!G.tabEncuadre || G.tabEncuadre !== W.id) {
      G.tabEncuadre = W.id;
      var foco = p === 0 ? { x: J.x } : buscandoFragmentos() ? { x: J.x } : P[p - 1];
      requestAnimationFrame(function () { seguir((foco.x + J.x) / 2, false); });
    }
  }
  /* Desplaza la vista para que se vea el punto x del mapa (solo cuando el mapa no cabe). */
  function seguir(x, suave) {
    var pu = $('pueblo'), tab = pu.querySelector('.pu-tablero'); if (!tab) return;
    var ancho = tab.offsetWidth; if (ancho <= pu.clientWidth + 2) return;
    var obj = tab.offsetLeft + ancho * x / (MW.W * T) - pu.clientWidth / 2;
    if (suave) pu.scrollLeft += (obj - pu.scrollLeft) * .18; else pu.scrollLeft = obj;
  }
  /* El pueblo se oscurece y la música se vuelve misteriosa cuando aparece un enemigo. */
  function misterio(on, jefeE) {
    if (MUS.misterio) MUS.misterio(on, jefeE);
    $('pueblo').classList.toggle('sombra', !!on);
  }
  /* Vuelve al pueblo tras un combate, un premio o un menú. */
  function volverAlPueblo() {
    G.batalla = null; $('hud').hidden = false; $('pueblo').classList.remove('sombra'); MUS.tocar('mundo', { mundo: W.id });
    if (enTablero()) { G.modo = 'tablero'; $('controles').hidden = true; $('pueblo').hidden = false; prepararEnemigos(); actualizarHUD(); pintarTablero(); return; }
    G.modo = 'mapa'; $('controles').hidden = !tactilVisible(); prepararEnemigos(); empujarJugador(); actualizarHUD();
  }
  addEventListener('resize', function () { if (G.modo === 'tablero') pintarTablero(); });

  new MutationObserver(function () { document.body.classList.toggle('en-tablero', !$('pueblo').hidden); }).observe($('pueblo'), { attributes: true, attributeFilter: ['hidden'] });

  /* ---------- Arranque ---------- */
  function iniciar() {
    ajustar();
    if (window.GaloisArte && GaloisArte.precargar) GaloisArte.precargar();
    try { G.heroeId = localStorage.getItem('galoisLegacy.heroe') || estado().heroe || 'galois'; G.sonido = localStorage.getItem('galoisLegacy.sonido') !== '0'; } catch (e) {}
    if (!S.heroes[G.heroeId]) G.heroeId = 'galois';
    G.dif = estado().dificultad || 'aventurero';
    var m = +params.get('mundo');
    if (m >= 1 && m <= D.mundos.length && desbloqueado(m)) cargarMundo(m); else abrirCampina();
    if (m && !desbloqueado(m)) mostrarAviso('Ese mundo aún está bloqueado', 'Supera antes al jefe de un pueblo vecino.');
    requestAnimationFrame(bucle);
    if (PRUEBA) window.__GL = { G: G, caza: caza, tocarFragmento: function (i) { tocarFragmento(i); }, pintarTablero: pintarTablero, preguntaCorta: preguntaCorta, respuesta: function () { return G.batalla && G.batalla.q && G.batalla.q.respuesta; }, cargarMundo: cargarMundo, atacar: atacar, saltar: saltar, tile: function (i, j) { return W.def.mapa.t[j][i]; }, enemigos: function () { return enemigos; }, jefe: function () { return jefe; }, iniciarAventura: function (e) { iniciarAventura(e, e === 5 ? jefe : null, e === 1 ? vecinoMision() : null); }, pendiente: function () { return pendiente(G.mundo); }, desbloqueado: desbloqueado, abrirCampina: abrirCampina, iniciarPractica: iniciarPractica, iniciarFinal: iniciarFinal, planFinal: planFinal, fichaFinal: fichaFinal, F: F };
  }
  iniciar();
})();
