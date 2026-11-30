/* =====================================================================
   GALOIS LEGACY · motor de aventuras
   ---------------------------------------------------------------------
   Exploración libre (teclado y controles táctiles), diálogos, cofres del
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
  var HABILIDAD = { galois: 'eliminar', sophie_germain: 'eliminar', al_juarismi: 'eliminar', gauss: 'doble', fibonacci: 'doble', hipatia: 'escudo', euler: 'pista', emmy_noether: 'pista', ada_lovelace: 'pista', ramanujan: 'pista', fermat: 'pista' };
  var DESC_HAB = { eliminar: 'descarta una respuesta incorrecta', doble: 'tu próximo acierto vale doble', escudo: 'el próximo fallo no te quita vida', pista: 'muestra una pista del reto' };
  var MUS = window.GaloisMusica || { tocar: function () {}, fase: function () {}, parar: function () {}, activar: function () {}, activa: function () { return false; }, volumen: function () { return 0; } };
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
    recogidos: {}, hablado: {}, batalla: null, dialogo: null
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
    if (uf) { var im = new Image(), Wc = W; im.onload = function () { Wc.fondoImg = im; }; im.src = uf; }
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
    prepararEnemigos();
    G.modo = 'mapa'; MUS.tocar('mundo', { mundo: id });
    $('campina').hidden = true; $('hud').hidden = false; $('controles').hidden = !tactilVisible();
    actualizarHUD();
    var e = pendiente(id);
    mostrarAviso(wd.nombre + ' · ' + wd.lugar, e ? 'Aventura ' + e + ': ' + wd.aventuras[e - 1].nombre : '¡Mundo completado! Puedes repetir los combates para practicar.');
  }
  function prepararEnemigos() {
    var def = W.def, wd = W.datos, p = pendiente(W.id), todo = p === 0;
    enemigos = [];
    if (p === 2 || todo) enemigos.push(nuevoEnemigo(wd.enemigos[0], def.enemigo2, 2, false));
    if (p === 4 || todo) enemigos.push(nuevoEnemigo(wd.enemigos[1], def.minijefe, 4, false));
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
    if (e.code === 'Escape' && G.modo === 'mapa') abrirMenu('misiones');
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
    if (G.modo === 'mapa' || G.modo === 'dialogo') { if (G.modo === 'mapa') actualizarMapa(dt); actualizarEnemigos(dt); dibujarMapa(); }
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
    if (pendiente(W.id) === 1 && G.hablado.mision1) fragmentos.forEach(function (f) { if (!G.recogidos[f.i] && Math.abs(f.x - J.x) < 10 && Math.abs(f.y - J.y) < 12) { G.recogidos[f.i] = true; SFX.cofre(); var n2 = Object.keys(G.recogidos).length; mostrarAviso('Fragmento ' + n2 + ' de 3', n2 === 3 ? 'Vuelve con ' + vecinoMision().nombre : ''); actualizarHUD(); } });
    // salida
    var s = W.def.salida; if (Math.abs(J.x - (s[0] * T + 8)) < 12 && J.y > s[1] * T + 6) { abrirCampina(); return; }
    // enemigos
    if (!J.salto) enemigos.forEach(function (e) { if (Math.abs(e.x - J.x) < 13 && Math.abs(e.y - J.y) < 10) iniciarAventura(e.etapa, e); });
    // cámara
    G.cam.x = Math.max(0, Math.min(MW.W * T - VW, J.x - VW / 2)); G.cam.y = Math.max(0, Math.min(MW.H * T - VH, J.y - VH / 2));
    if (MW.W * T < VW) G.cam.x = (MW.W * T - VW) / 2; if (MW.H * T < VH) G.cam.y = (MW.H * T - VH) / 2;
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
    dialogo([{ quien: NOMBRE_ENEMIGO[W.datos.jefe], txt: W.datos.aventuras[4].historia + ' ¡Prepárate para un combate en tres fases!' }], function () { iniciarAventura(5, jefe); });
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
    $('dialogo').hidden = true; G.dialogo = null; G.modo = 'mapa'; if (d.fin) d.fin();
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
    if (enem && enem.sorpresa && !enem.jefe) { B.escudo = true; B.textos.push({ txt: '¡SORPRESA! 🛡', t: G.t, lado: 'c' }); enem.sorpresa = false; }
    G.modo = 'batalla'; G.teclas = {}; MUS.tocar(etapa === 5 ? 'jefe' : tipo === 'combate' ? 'combate' : 'reto', { mundo: W.id }); G.tactil.dx = G.tactil.dy = 0;
    $('controles').hidden = true; $('hud').hidden = true; $('aviso').hidden = true; $('reto').hidden = false;
    var titulo = cofre ? 'Cofre del saber' : 'Aventura ' + etapa + ' · ' + wd.aventuras[etapa - 1].nombre;
    $('rTitulo').textContent = titulo;
    $('rTipo').textContent = cofre ? 'Reto del candado' : wd.aventuras[etapa - 1].tipo + (enemigoId ? ' contra ' + NOMBRE_ENEMIGO[enemigoId] : '');
    siguientePregunta();
  }

  /* Reto diario y repaso del cuaderno: preguntas de varios mundos en un combate contra la Sombra del Olvido. */
  function iniciarPractica(plan, modo) {
    if (!plan || !plan.length) return mostrarAviso('No hay nada que repasar', 'Tu cuaderno de errores está vacío. ¡Buen trabajo!');
    if (!W) cargarMundo(G.mundo && desbloqueado(G.mundo) ? G.mundo : 1);
    $('menu').hidden = true; $('campina').hidden = true;
    var dif = DIF[G.dif], qs = plan.map(function (p) { var x = generar(p.m, p.e, dif, p.fase); if (x) x.cuaderno = p.cuaderno; return x; }).filter(Boolean);
    var B = G.batalla = {
      etapa: 0, tipo: 'practica', modo: modo, plan: plan, preguntas: qs, i: 0, errores: 0, aciertos: 0, necesarios: qs.length,
      vidas: vidasMax(), vidasMax: vidasMax(), fase: 0, enemigoId: 'despejador_oscuro', jefe: false,
      hojaE: S.hojaEnemigo('despejador_oscuro', null), hA: 'idle', hT: 0, eA: 'idle', eT: 0, proy: [], textos: [], sacudir: 0,
      escudo: false, doble: false, habUsada: false, pistasUsadas: 0, terminado: false,
      racha: 0, mejorRacha: 0, seguidos: 0, nivel: dif, base: dif, buenas: 0, corregidos: 0, flash: 0
    };
    G.modo = 'batalla'; G.teclas = {}; G.tactil.dx = G.tactil.dy = 0; MUS.tocar('combate', { mundo: W.id });
    $('controles').hidden = true; $('hud').hidden = true; $('aviso').hidden = true; $('reto').hidden = false;
    $('rTitulo').textContent = modo === 'diario' ? '🔥 Reto diario' : '📓 Repaso del cuaderno';
    $('rTipo').textContent = modo === 'diario' ? 'Preguntas mezcladas de tus mundos contra la Sombra del Olvido' : 'Vuelve a los retos que fallaste: tres aciertos y salen del cuaderno';
    siguientePregunta();
  }
  /* ---------- Jefe final: la Sombra del Olvido en el Archivo de Galois ---------- */
  var FINAL = { x: 33, y: 31, nombre: 'El Archivo de Galois',
    fases: ['', 'Lo que se cuenta', 'Lo que se reparte', 'Lo que se busca', 'Lo que olvidaste'],
    grupos: [[1, 2, 3, 13], [4, 5, 11, 12], [6, 7, 8, 9, 10]],
    voces: ['', 'Empecemos por lo primero que se olvida: contar bien.', 'Repartir, medir, comparar… ¿cuánto de esto recordarás dentro de un año?', 'Los patrones son lo último que se pierde. Y lo más difícil de encontrar.', 'Estos son TUS errores. Los guardé para ti. Mírales a la cara.'] };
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
      racha: 0, mejorRacha: 0, seguidos: 0, nivel: dif, base: dif, buenas: 0, corregidos: 0, flash: 0
    };
    G.modo = 'batalla'; G.teclas = {}; G.tactil.dx = G.tactil.dy = 0; MUS.tocar('jefe', { mundo: W.id }); MUS.fase(1);
    $('controles').hidden = true; $('hud').hidden = true; $('aviso').hidden = true; $('reto').hidden = false;
    $('rTitulo').textContent = '✦ ' + FINAL.nombre;
    $('rTipo').textContent = 'Jefe final contra la Sombra del Olvido · todos los temas';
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
    $('rVoz').hidden = !B.voces; if (B.voces) $('rVoz').textContent = '«' + B.voces[B.fase] + '»' + (q.tuyo ? '  — Este reto sale de tu cuaderno de errores.' : '');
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
      B.opciones.forEach(function (op, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'op'; b.textContent = op; b.dataset.op = op; b.dataset.n = i + 1; b.onclick = function () { responder(op, b); }; o.appendChild(b); });
    }
    var h = heroe(), hab = HABILIDAD[h.id] || 'pista';
    $('rHab').hidden = B.tipo === 'cofre'; $('rHab').disabled = B.habUsada; $('rHab').textContent = '✦ ' + h.habilidad + ' (' + DESC_HAB[hab] + ')';
    var maxPistas = G.dif === 'explorador' ? 99 : G.dif === 'aventurero' ? 2 : 0;
    $('rPistaBtn').hidden = maxPistas === 0; $('rPistaBtn').disabled = B.pistasUsadas >= maxPistas;
    $('rPocion').textContent = '🧪 Poción (' + estado().inv.pocion + ')'; $('rPocion').disabled = estado().inv.pocion < 1 || B.vidas >= B.vidasMax || B.tipo === 'cofre';
    pintarVidas();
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
      SFX.ok(); var dmg = B.doble ? 2 : 1; B.doble = false; B.aciertos = Math.min(B.necesarios, B.aciertos + dmg);
      animH(B.tipo === 'combate' ? 'attack' : 'cast');
      setTimeout(function () { B.proy.push({ de: 'h', t: G.t, txt: '✦' }); }, 250);
      var rc = B.racha;
      setTimeout(function () {
        if (B.enemigoId) animE('hurt'); SFX.golpe(); B.sacudir = .25;
        B.textos.push({ txt: dmg > 1 ? '¡DOBLE!' : rc >= 3 ? 'COMBO ×' + rc + '!' : '¡BIEN!', t: G.t, lado: 'e' });
        if (rc >= 3) { B.flash = G.t; tono(990 + rc * 40, .12, 'square', .05, .05); }
        if (subeNivel) B.textos.push({ txt: '▲ ¡SUBE EL RETO!', t: G.t + .2, lado: 'c' });
      }, 520);
      var auto = opcion('autoavance', true);
      $('rExpl').hidden = false; $('rExpl').className = 'expl ok';
      $('rExpl').innerHTML = '<b>✔ ¡Correcto!' + (rc >= 3 ? ' 🔥 Racha de ' + rc : '') + '</b> ' + esc(B.q.explicacion) + '<button type="button" id="rSeguir">Continuar ▶</button>' + (auto ? '<span class="auto" title="Pulsa el recuadro para detener el avance automático"><i></i></span>' : '');
      if (auto) {
        var ms = Math.min(5200, 1700 + 22 * String(B.q.explicacion || '').length), barra = $('rExpl').querySelector('.auto i');
        if (barra) barra.style.animationDuration = ms + 'ms';
        B.autoT = setTimeout(function () { var s = $('rSeguir'); if (s && G.batalla === B && !$('rExpl').hidden) s.click(); }, ms);
        $('rExpl').onclick = function (ev) { if (ev.target.id === 'rSeguir') return; clearTimeout(B.autoT); var a = $('rExpl').querySelector('.auto'); if (a) a.remove(); };
      }
      if (boton) boton.classList.add('bien');
      B.i++;
      // si el «doble» completa antes la fase del jefe, se salta a la siguiente fase
      if (B.jefe) { var vistos = B.preguntas.slice(0, B.i).length; if (B.aciertos >= vistos + 0 && dmg > 1) { var faseAct = B.q.fase; while (B.preguntas[B.i] && B.preguntas[B.i].fase === faseAct) B.i++; } }
      else if (dmg > 1 && B.aciertos >= B.necesarios) B.i = B.preguntas.length;
    } else {
      SFX.mal(); B.errores++;
      if (boton) boton.classList.add('mal');
      var dano = B.escudo ? 0 : G.dif === 'explorador' ? .5 : 1; B.escudo = false;
      if (B.tipo === 'cofre') dano = 0;
      if (bajaNivel) B.textos.push({ txt: 'Reto más suave + pista', t: G.t + .3, lado: 'c' });
      if (B.enemigoId) { animE('attack'); setTimeout(function () { var tok = (S.enemigos[B.enemigoId].ataque || ['?'])[Math.floor(Math.random() * 3) % (S.enemigos[B.enemigoId].ataque || ['?']).length]; B.proy.push({ de: 'e', t: G.t, txt: tok.replace('^', '²').replace('v', '√') }); }, 250); }
      setTimeout(function () { if (dano) { animH('hurt'); B.sacudir = .3; } B.textos.push({ txt: dano ? '−' + (dano === .5 ? '½' : '1') + ' ♥' : '¡Protegido!', t: G.t, lado: 'h' }); B.vidas = Math.max(0, B.vidas - dano); pintarVidas(); }, 560);
      $('rExpl').hidden = false; $('rExpl').className = 'expl mal';
      $('rExpl').onclick = null;
      $('rExpl').innerHTML = '<b>✘ No es correcto.</b> ' + (String(valor).trim() ? 'Tu respuesta: <s>' + esc(valor) + '</s> · ' : '') + 'Correcta: <strong>' + esc(B.q.respuesta) + '</strong>. ' + esc(B.q.explicacion) + '<small class="anotado">📓 Anotado en tu cuaderno de errores para repasarlo más adelante.</small><button type="button" id="rSeguir">Entendido: otro reto ▶</button>';
      if (PRUEBA || B.tipo === 'practica' && B.q.cuaderno) { var an = $('rExpl').querySelector('.anotado'); if (an) an.remove(); }
      // la pregunta fallada se sustituye por otra parecida del mismo tipo (no se puede ganar memorizando)
      var nueva = B.q.origen ? regenerar(B.q, B.nivel, false) : null;
      if (nueva) B.preguntas[B.i] = nueva;
    }
    $('rSeguir').onclick = function () { clearTimeout(B.autoT); if (B.vidas <= 0) return derrota(); siguientePregunta(); };
    pintarRitmo();
    $('rSeguir').focus({ preventScroll: true });
    PRUEBA && (window.__GL.ultima = ok);
  }
  function cambiarFase(f) {
    var B = G.batalla; B.fase = f; MUS.fase(f); B.hojaE = S.hojaEnemigo(B.enemigoId, { jefe: true, fase: Math.min(3, f) });
    B.sacudir = .6; B.textos.push({ txt: 'FASE ' + f + ': ' + (B.nombresFase || FASES)[f].toUpperCase(), t: G.t, lado: 'c' }); animE('attack'); SFX.mal();
  }
  $('rHab').onclick = function () {
    var B = G.batalla; if (B.habUsada) return; B.habUsada = true; $('rHab').disabled = true;
    var hab = HABILIDAD[heroe().id] || 'pista'; animH('cast'); SFX.ok();
    if (hab === 'eliminar' && !escribir()) { var malas = [].slice.call($('rOpciones').querySelectorAll('.op')).filter(function (b) { return !RT.igual(b.dataset.op, B.q.respuesta) && !b.disabled; }); if (malas[0]) { malas[0].disabled = true; malas[0].classList.add('tachada'); } }
    else if (hab === 'doble') { B.doble = true; B.textos.push({ txt: '×2', t: G.t, lado: 'h' }); }
    else if (hab === 'escudo') { B.escudo = true; B.textos.push({ txt: '🛡', t: G.t, lado: 'h' }); }
    else { $('rPista').hidden = false; $('rPista').textContent = '💡 ' + B.q.pista; }
  };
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
  function cerrarReto() { if (G.batalla) clearTimeout(G.batalla.autoT); $('reto').hidden = true; $('hud').hidden = false; MUS.tocar('mundo', { mundo: W.id }); G.batalla = null; G.modo = 'mapa'; $('controles').hidden = !tactilVisible(); prepararEnemigos(); empujarJugador(); actualizarHUD(); }
  function empujarJugador() { var J = G.jug; for (var r = 0; r < 60; r += 4) { var ok = enemigos.every(function (e) { return Math.hypot(e.x - J.x, e.y - J.y) > 26; }); if (ok) return; J.y += 4; if (!libre(J.x, J.y)) J.y -= 8; } }

  function victoria() {
    var B = G.batalla; if (B.terminado) return; B.terminado = true; MUS.tocar('victoria'); $('rExpl').hidden = true; animH('victory'); if (B.enemigoId) animE('defeat');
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
      if (res && bonus) { var pb = C.rpg.premioPractica(bonus, 0); res.monedas += bonus; res.combo = bonus; res.logros = res.logros.concat(pb.logros); }
    }
    else pruebaHechas[W.id + '-' + B.etapa] = true;
    setTimeout(function () { mostrarPremio(res || { xp: 0, monedas: 0, cartas: [], logros: [], prueba: true }, B); }, 1400);
  }

  /* ---------- Pantalla de recompensa (cofre animado + cartas) ---------- */
  function mostrarPremio(r, B) {
    $('reto').hidden = true;
    var p = $('premio'), leg = r.cartas && r.cartas.some(function (c) { return c.rareza === 'legendaria'; });
    var cartas = (r.cartas || []).map(function (c) { return '<div class="pc"><div class="pc-i"><img src="' + GaloisArte.carta(c) + '" alt="' + esc(c.nombre) + '"><img src="' + GaloisArte.reverso(c.mundo) + '" alt=""></div><b>' + esc(c.nombre) + '</b><small>' + esc(D.rarezas[c.rareza]) + ' · ' + esc(D.categorias[c.categoria]) + '</small></div>'; }).join('');
    var titulo = r.cofre ? '¡Cofre abierto!' : r.practica === 'diario' ? '¡Reto diario superado!' : r.practica === 'repaso' ? '¡Repaso completado!' : B && B.etapa === 5 ? '¡Jefe derrotado! Pieza del Compás recuperada' : '¡Aventura superada!';
    var est = B && B.etapa ? F.estrellas({ hecha: true, mejor: B.errores }) : 0, mejorEst = B && B.etapa && W ? F.estrellas(estado().aventuras[W.id + '-' + B.etapa]) : 0;
    var extra = (est ? '<p class="estrellas" aria-label="' + est + ' de 3 estrellas">' + [1, 2, 3].map(function (k) { return '<span class="' + (k <= est ? 'on' : '') + '">★</span>'; }).join('') + '</p><p class="nota">' + (est === 3 ? '¡Perfecto, sin errores!' : 'Repite esta aventura sin fallos para conseguir ★★★' + (mejorEst > est ? ' (tu mejor marca: ' + '★'.repeat(mejorEst) + ')' : '') + '.') + '</p>' : '') +
      (r.practica === 'diario' && r.racha ? '<p class="racha-dia">🔥 ' + r.racha + (r.racha === 1 ? ' día' : ' días') + ' seguidos' + (r.diarioNuevo === false ? ' · ya habías hecho el reto de hoy' : '') + '</p><p class="nota">Vuelve mañana para mantener la racha: repasar en días distintos fija lo aprendido.</p>' : '') +
      (r.practica === 'repaso' ? '<p class="nota">' + (r.corregidos ? '📓 ' + r.corregidos + (r.corregidos === 1 ? ' error ha salido' : ' errores han salido') + ' del cuaderno para siempre.' : 'Cada error necesita tres repasos acertados, en días distintos, para salir del cuaderno.') + '</p>' : '') +
      (B && B.mejorRacha >= 3 ? '<p class="nota">🔥 Mejor racha del combate: <b>' + B.mejorRacha + '</b>' + (r.combo ? ' · +' + r.combo + ' monedas de combo' : '') + '</p>' : '');
    $('pTitulo').textContent = titulo;
    $('pCofre').className = 'cofre-anim' + (leg ? ' legendario' : '');
    $('pCuerpo').innerHTML =
      (r.prueba ? '<p class="nota">Modo de prueba: no se guardan recompensas.</p>' : '') + extra +
      '<ul class="botin">' + (r.xp ? '<li>⭐ +' + r.xp + ' XP</li>' : '') + (r.monedas ? '<li><span class="moneda"></span> +' + r.monedas + ' monedas</li>' : '') + (r.subeNivel ? '<li class="sube">⬆ ¡Nivel ' + r.nivel + '!</li>' : '') + (r.insignia ? '<li>🏅 Insignia del mundo ' + r.insignia + '</li>' : '') + '</ul>' +
      (cartas ? '<h3>' + ((r.cartas.length > 1) ? 'Cartas nuevas' : 'Carta nueva') + '</h3><div class="pcartas">' + cartas + '</div>' : (r.cofre || r.prueba || r.practica ? '' : '<p class="nota">' + (r.primera === false ? 'Ya habías superado esta aventura: repetirla da un poco de experiencia, pero no más cartas.' : 'Ya tienes todas las cartas normales de este mundo.') + '</p>')) +
      (r.logros && r.logros.length ? '<h3>Logros</h3><ul class="botin">' + r.logros.map(function (l) { return '<li>' + l.icono + ' ' + esc(l.nombre) + '</li>'; }).join('') + '</ul>' : '') +
      (B && B.etapa === 5 && !todosHechos() ? '<p class="nota">Caminos abiertos desde ' + esc(W.datos.lugar) + ': ' + CAM.vecinos(W.id).map(function (v) { return esc(lugar(v.id)) + ' (' + v.km + ' km)'; }).join(', ') + '.</p>' : '') +
      (B && B.etapa === 5 && todosHechos() ? '<p class="nota">¡Has reunido las ' + D.mundos.length + ' piezas del Compás! <b>El Archivo de Galois se ha abierto</b>: la Sombra del Olvido te espera en el mapa.</p>' : '');
    p.hidden = false; SFX.cofre();
    var cc = $('pCofre'), x2 = cc.getContext('2d'), fr = 0; x2.imageSmoothingEnabled = false; clearInterval(G.cofreInt);
    G.cofreInt = setInterval(function () { x2.clearRect(0, 0, 64, 64); x2.drawImage(E.objeto('cofre', Math.min(3, fr), leg ? 'legendaria' : (r.cartas && r.cartas.some(function (c) { return c.rareza === 'epica'; }) ? 'epica' : '')), 0, 0, 64, 64); if (++fr > 3) clearInterval(G.cofreInt); }, REDUCIDO ? 0 : 180);
    $('pSeguir').focus({ preventScroll: true });
  }
  $('pSeguir').onclick = function () { $('premio').hidden = true; $('hud').hidden = false; MUS.tocar('mundo', { mundo: W.id }); G.batalla = null; G.modo = 'mapa'; $('controles').hidden = !tactilVisible(); prepararEnemigos(); empujarJugador(); actualizarHUD(); var e = pendiente(W.id); mostrarAviso(e ? 'Siguiente: aventura ' + e : '¡Mundo completado!', e ? W.datos.aventuras[e - 1].nombre : 'Sal por el camino del sur para volver a la Campiña.'); };

  /* ---------- Epílogo: dos finales ---------- */
  var EPILOGO = {
    normal: ['La Sombra se deshace en polvo de tiza.', 'Las trece piezas encajan con un clic suave y el Compás de los Alarifes vuelve a girar.', 'En las estanterías del Archivo de Galois, los planos recuperan sus números, uno a uno.', 'Pero cuando el polvo se posa, queda un susurro: «Volveré con todo lo que dejes de practicar…»'],
    verdadero: ['La Sombra no se deshace. Se queda quieta, mirando el Compás.', '«Ahora lo recuerdo. Yo no era una sombra. Era Mnemósine, la memoria de los alarifes.»', '«Me fui apagando cada vez que alguien dejaba algo sin repasar. Tú me has devuelto todo lo que sabías.»', 'La luz del Compás la atraviesa y, donde había oscuridad, aparece una figura que sonríe.', '«Me quedaré a cuidar el Archivo. Ven a verme cada día: con un poco de práctica, nada volverá a olvidarse.»']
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
      '<p class="e-datos">' + tot + ' / ' + D.mundos.length * 15 + ' ★ · ' + cu + (cu === 1 ? ' error' : ' errores') + ' en el cuaderno · ' + (B ? B.errores : 0) + ' fallos en el combate final</p>' +
      (r.verdadero ? '<p class="nota">Has visto los dos finales posibles… o eso parece. Mnemósine te espera cada día en el 🔥 Reto diario.</p>' : '<p class="nota">Hay otro final. Llega con <b>130 ★ o más</b> y con tu cuaderno de errores casi limpio (<b>3 errores o menos</b>), y la Sombra quizá recuerde quién fue.</p>') +
      (r.prueba ? '<p class="nota">Modo de prueba: no se guardan recompensas.</p>' : '') +
      '<button type="button" class="gl-btn" id="eSeguir">Volver a la Campiña ▶</button>';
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
      ctx.save(); GaloisArte.cubrir(ctx, fondoImg, sh, 0, VW, altoEsc); ctx.restore(); ctx.imageSmoothingEnabled = false;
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
    var hoja = S.hojaHeroe(G.heroeId), hx = Math.round(VW * .24), hk = Math.max(1, Math.min(2, Math.floor(altoEsc / 70)));
    if (B.hA !== 'idle' && B.hA !== 'victory' && B.hA !== 'defeat' && G.t - B.hT > S.duracion(hoja, B.hA) + .1) B.hA = 'idle';
    sombra(hx + sh, suelo + 4, 10); S.pintar(ctx, hoja, B.hA, 'right', S.indice(hoja, B.hA, G.t - B.hT), hx + sh, suelo + 4, hk);
    // enemigo o vecino
    if (B.hojaE) {
      var ex = Math.round(VW * .74), ek = B.jefe ? hk : hk * 1.2, hE = B.hojaE;
      if (B.eA !== 'idle' && B.eA !== 'defeat' && G.t - B.eT > S.duracion(hE, B.eA) + .1) B.eA = 'idle';
      sombra(ex + sh, suelo + 4, 14 * hk); S.pintar(ctx, hE, B.eA, 'left', S.indice(hE, B.eA, G.t - B.eT), ex + sh, suelo + 4, ek);
      // barra de vida del enemigo
      var bw = 60 * hk / 1.5, vida = 1 - B.aciertos / B.necesarios;
      ctx.fillStyle = '#1a1124'; ctx.fillRect(ex - bw / 2 - 1, 6, bw + 2, 6); ctx.fillStyle = '#5a1a2a'; ctx.fillRect(ex - bw / 2, 7, bw, 4); ctx.fillStyle = '#e0565b'; ctx.fillRect(ex - bw / 2, 7, Math.round(bw * vida), 4);
    } else if (B.tipo === 'exploracion' || B.tipo === 'cofre') {
      if (B.tipo === 'cofre') { var fr = B.terminado ? Math.min(3, Math.floor((G.t - (B.cofre.anim || G.t)) * 8)) : 0; ctx.save(); ctx.translate(Math.round(VW * .72), suelo - 32); ctx.scale(2, 2); ctx.drawImage(E.objeto('cofre', fr), 0, 0); ctx.restore(); }
      else { var v = vecinoMision(); S.pintar(ctx, v.hoja, 'idle', 'left', S.indice(v.hoja, 'idle', G.t), Math.round(VW * .74), suelo + 4, hk); }
    }
    // proyectiles
    B.proy = B.proy.filter(function (p) { var u = (G.t - p.t) / .45; if (u > 1) return false; var x0 = p.de === 'h' ? hx + 14 : VW * .74 - 14, x1 = p.de === 'h' ? VW * .74 : hx, xx = x0 + (x1 - x0) * u, yy = suelo - 20 * hk - Math.sin(u * Math.PI) * 14; ctx.font = 'bold ' + (8 * hk) + 'px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#1a1124'; ctx.fillText(p.txt, xx + 1, yy + 1); ctx.fillStyle = p.de === 'h' ? S.heroes[G.heroeId] ? S.heroes[G.heroeId].magia : '#7fd8ff' : '#ff8a6a'; ctx.fillText(p.txt, xx, yy); return true; });
    // textos flotantes
    var pila = {};
    B.textos = B.textos.filter(function (t) { var u = G.t - t.t; if (u > 1.4) return false; if (u < 0) return true; var x = t.lado === 'h' ? hx : t.lado === 'e' ? VW * .74 : VW / 2; ctx.font = 'bold ' + (t.lado === 'c' ? 9 : 8) * hk / 1.2 + 'px monospace'; ctx.textAlign = 'center'; var nPila = pila[t.lado] = (pila[t.lado] || 0) + 1; var y = (t.lado === 'c' ? altoEsc * .35 : suelo - 44 * hk) - u * 10 + (nPila - 1) * 11 * hk / 1.2; ctx.fillStyle = '#1a1124'; ctx.fillText(t.txt, x + 1, y + 1); ctx.fillStyle = '#ffe28a'; ctx.fillText(t.txt, x, y); return true; });
    if (B.flash && G.t - B.flash < .18 && !REDUCIDO) { ctx.fillStyle = 'rgba(255,226,138,' + (.35 * (1 - (G.t - B.flash) / .18)) + ')'; ctx.fillRect(0, 0, VW, VH); }
    if (B.racha >= 3 && !REDUCIDO) { for (var fl = 0; fl < Math.min(10, B.racha * 2); fl++) { var fa = G.t * 3 + fl * 1.7; ctx.fillStyle = fl % 2 ? '#ffb347' : '#ffe28a'; ctx.fillRect(Math.round(hx + Math.cos(fa) * 14), Math.round(suelo - 10 - ((G.t * 30 + fl * 9) % 36)), 2, 2); } }
    B.sacudir = Math.max(0, B.sacudir - 1 / 60);
  }
  function actualizarBatalla() {}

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
    G.modo = 'campina'; MUS.tocar('campina'); $('hud').hidden = true; $('controles').hidden = true; $('campina').hidden = false;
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
    $('cFicha').innerHTML = '<h2>✦ ' + FINAL.nombre + '</h2><p class="lugar">Jefe final · <b>la Sombra del Olvido</b></p>' +
      '<p>Aquí se guardan los planos de todos los alarifes. La Sombra se alimenta de lo que se olvida y se ha encerrado dentro. Solo se abre con las trece piezas del Compás.</p>' +
      '<p class="est-mundo">Piezas del Compás: <b>' + n + ' / 13</b></p><div class="piezas">' + D.mundos.map(function (w) { return '<span class="' + (hecha(w.id, 5) ? 'ok' : '') + '" title="' + esc(w.lugar) + '">' + esc(GLIFO[w.id]) + '</span>'; }).join('') + '</div>' +
      '<p>Combate en <b>cuatro fases</b> que mezcla todos los temas. En la última, la Sombra te lanza <b>tus propios errores</b> del cuaderno.</p>' +
      '<p class="pista-final">Dicen que hay dos finales. Tu Compás brilla con <b>' + tot + ' / ' + D.mundos.length * 15 + ' ★</b> y tu cuaderno guarda <b>' + cu + '</b> ' + (cu === 1 ? 'error' : 'errores') + '.</p>' +
      (fin && fin.hecho ? '<p class="ok-final">✔ ' + (fin.verdadero ? 'Has visto el final verdadero.' : 'Has vencido a la Sombra. Aún queda otro final por descubrir.') + '</p>' : '') +
      (finalAbierto() ? '<button type="button" class="gl-btn final" id="cFinal">⚔ ' + (fin && fin.hecho ? 'Volver a enfrentarte a la Sombra' : 'Entrar en el Archivo') + '</button>' : '<p class="bloqueo">🔒 Faltan ' + (13 - n) + ' piezas. Vence al jefe de cada pueblo para recuperarlas.</p>') +
      (vocesVistas().length ? '<details class="voces"><summary>Mensajes de la Sombra (' + vocesVistas().length + ')</summary>' + vocesVistas().map(function (v) { return '<p>«' + esc(VOCES[v]) + '»</p>'; }).join('') + '</details>' : '');
    var b = $('cFinal'); if (b) b.onclick = iniciarFinal;
  }
  /* Mensajes de la Sombra: aparecen al reunir 0, 1, 4, 7, 10 y 13 piezas (una sola vez cada uno). */
  var VOCES = {
    0: '¿Otro alarife? Los planos ya no existen: me los comí, número a número. Aquí nadie recuerda nada… y así se está más tranquilo.',
    1: 'Has recuperado una pieza. Qué curioso: al resolver aquello, una parte de mí se ha apagado. ¿Sabes lo que se siente al ser olvidado?',
    4: 'Cuatro piezas. Te veo dudar, fallar y volver a intentarlo. Cada error que corriges me deja menos sitio donde esconderme.',
    7: 'Más de la mitad del Compás… Antes yo también era un recuerdo. Era todo lo que la gente dejó de practicar.',
    10: 'Diez. Ya casi oigo el Archivo zumbar otra vez. Cuando tengas las trece, ven a buscarme. Te esperaré donde termina todo lo que se olvida.',
    13: 'Trece piezas. El Archivo de Galois se abre y yo estoy dentro. Ven… y demuéstrame que recordarás aunque yo exista.'
  };
  function vocesVistas() { return ((C.rpg.flujo().voces) || []).slice().sort(function (a, b) { return a - b; }); }
  function vozSombra() {
    if (G.modo !== 'campina' || !$('voz').hidden) return;
    var n = piezas(), vistas = vocesVistas(), toca = Object.keys(VOCES).map(Number).filter(function (k) { return k <= n && vistas.indexOf(k) < 0; });
    if (!toca.length || (estado().final || {}).hecho) return;
    var k = Math.max.apply(null, toca);
    C.rpg.flujo(function (f) { f.voces = (f.voces || []).concat(toca); });
    var caja = $('voz'), txt = VOCES[k], i = 0; caja.hidden = false; $('vTexto').textContent = ''; $('vPiezas').textContent = k ? k + ' / 13 piezas del Compás' : 'Un susurro en la Campiña…';
    var cv2 = $('vSombra'), x2 = cv2.getContext('2d'), hoja = S.hojaEnemigo('despejador_oscuro', { jefe: true, fase: k >= 10 ? 3 : k >= 4 ? 2 : 1 }), t0 = performance.now();
    clearInterval(G.vozInt); G.vozInt = setInterval(function () {
      x2.clearRect(0, 0, 64, 64); x2.imageSmoothingEnabled = false; S.pintar(x2, hoja, 'idle', 'left', S.indice(hoja, 'idle', (performance.now() - t0) / 1000), 32, 60, 1);
      if (i < txt.length) { i = REDUCIDO ? txt.length : i + 2; $('vTexto').textContent = txt.slice(0, i); if (i % 8 === 0) tono(110 + Math.random() * 30, .05, 'triangle', .03); }
      if (caja.hidden) clearInterval(G.vozInt);
    }, 45);
    $('vSeguir').onclick = function () { if (i < txt.length) { i = txt.length; $('vTexto').textContent = txt; return; } caja.hidden = true; clearInterval(G.vozInt); if (k === 13) fichaFinal(); };
    $('vSeguir').focus({ preventScroll: true });
  }
  function pintarDiario() {
    var b = $('cDiario'); if (!b) return; var d = F.diario(), n = F.pendientes().length;
    b.innerHTML = (d.hecho ? '✔' : '🔥') + ' Reto diario' + (d.racha ? ' · ' + d.racha + 'd' : '') + (n ? ' <span class="burbuja" title="Errores para repasar">' + n + '</span>' : '');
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
    $('cFicha').innerHTML = '<h2>' + w.id + ' · ' + esc(w.nombre) + '</h2><p class="lugar">' + esc(w.lugar) + ' · <b>' + esc(w.tema) + '</b></p><p>' + esc(w.sinopsis) + '</p>' +
      '<div class="enem">' + w.enemigos.map(function (e) { return '<img src="../assets/pichu-royale/enemigos/' + e + '.png" alt="" width="48" height="48"><span>' + NOMBRE_ENEMIGO[e] + '</span>'; }).join('') + '</div>' +
      '<p class="est-mundo">⭐ ' + estrellasMundo(w.id) + ' / 15 estrellas</p>' + (ok ? barraDominio(w.id) : '') +
      '<ol class="avs">' + w.aventuras.map(function (a, i) { var st = F.estrellas(estado().aventuras[w.id + '-' + (i + 1)]); return '<li class="' + (hecha(w.id, i + 1) ? 'ok' : '') + '">' + esc(a.nombre) + ' <small>' + esc(a.tipo) + '</small>' + (st ? ' <span class="mini-est">' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</span>' : '') + '</li>'; }).join('') + '</ol>' +
      '<p class="caminos">🛤 Caminos: ' + CAM.vecinos(w.id).map(function (v) { return (hecha(v.id, 5) ? '✔ ' : '') + esc(lugar(v.id)) + ' · ' + v.km + ' km'; }).join(' — ') + '</p>' +
      (ok ? '<button type="button" class="gl-btn" id="cEntrar">▶ ' + (hechas ? 'Volver a ' : 'Entrar en ') + esc(w.lugar) + '</button>' : '<p class="bloqueo">🔒 Derrota al jefe de un pueblo vecino (' + CAM.vecinos(w.id).map(function (v) { return esc(lugar(v.id)); }).join(', ') + ') para abrir este camino.</p>');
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
    } else if (cual === 'tienda') {
      cuerpo.innerHTML = '<h2>Puesto de la plaza</h2><p>Tienes <span class="moneda"></span><b id="tM">' + e.monedas + '</b> monedas y 🧪 <b id="tP">' + e.inv.pocion + '</b> pociones.</p><button type="button" class="gl-btn" id="comprar">Comprar poción · 15 monedas</button><p class="nota" id="tMsg">Las monedas solo sirven dentro del juego y no cambian ninguna nota.</p>';
      $('comprar').onclick = function () { var ok = C.rpg.comprarPocion(15); $('tMsg').textContent = ok ? '¡Poción comprada!' : 'No tienes monedas suficientes. Abre cofres del saber o supera aventuras.'; if (ok) SFX.cofre(); var e2 = estado(); $('tM').textContent = e2.monedas; $('tP').textContent = e2.inv.pocion; actualizarHUD(); };
    } else if (cual === 'ajustes') {
      cuerpo.innerHTML = '<h2>Ajustes</h2><h3>Matemático</h3><div class="heroes" id="aHeroes"></div>' +
        '<h3>Dificultad</h3><div class="difs">' + [['explorador', 'Explorador', '3 opciones, pistas ilimitadas, los fallos quitan medio corazón'], ['aventurero', 'Aventurero', '4 opciones, 2 pistas por reto'], ['maestro', 'Maestro', 'escribes las respuestas numéricas, sin pistas']].map(function (d) { return '<label><input type="radio" name="dif" value="' + d[0] + '"' + (G.dif === d[0] ? ' checked' : '') + '> <b>' + d[1] + '</b> <small>' + d[2] + '</small></label>'; }).join('') + '</div>' +
        '<h3>Ritmo de juego</h3><label><input type="checkbox" id="aAdap"' + (opcion('adaptativa', true) ? ' checked' : '') + '> Reto adaptativo <small>(cada 3 aciertos seguidos sube un nivel; tras 2 fallos seguidos baja y aparece una pista)</small></label><br><label><input type="checkbox" id="aAuto"' + (opcion('autoavance', true) ? ' checked' : '') + '> Avanzar solo tras acertar <small>(pulsa la explicación para pararlo)</small></label>' +
        '<h3>Opciones</h3><label><input type="checkbox" id="aMus"' + (MUS.activa() ? ' checked' : '') + '> Música</label> <label>Volumen <input type="range" id="aVol" min="0" max="1" step="0.05" value="' + MUS.volumen() + '"></label><br><label><input type="checkbox" id="aSon"' + (G.sonido ? ' checked' : '') + '> Efectos de sonido</label> <label><input type="checkbox" id="aTac"' + (tactilVisible() ? ' checked' : '') + '> Controles táctiles en pantalla</label>' +
        '<h3>Perfil</h3><p>Alias: <b>' + esc(C.activo()) + '</b>. Cambia de alias o exporta tu progreso desde el <a href="../coleccion/index.html">álbum</a>.</p>' +
        '<details><summary>Modo docente</summary><p>Permite abrir todos los mundos para revisarlos en clase. No concede cartas ni recompensas: hay que superar las aventuras igualmente.</p><input id="aCod" placeholder="Código docente" autocomplete="off"> <button type="button" id="aDoc">' + (docente() ? 'Desactivar' : 'Activar') + '</button> <span id="aDocMsg"></span></details>';
      var hs = heroesTodos(); $('aHeroes').innerHTML = hs.map(function (x) { return '<button type="button" data-h="' + x.id + '" aria-pressed="' + (x.id === G.heroeId) + '"><canvas width="32" height="44"></canvas><b>' + esc(x.corto) + '</b></button>'; }).join('');
      $('aHeroes').querySelectorAll('button').forEach(function (b) { var c2 = b.querySelector('canvas').getContext('2d'); S.pintar(c2, S.hojaHeroe(b.dataset.h), 'idle', 'down', 0, 16, 42, 1); b.onclick = function () { G.heroeId = b.dataset.h; try { localStorage.setItem('galoisLegacy.heroe', G.heroeId); } catch (e2) {} C.rpg.preferencias({ heroe: G.heroeId }); abrirMenu('ajustes'); actualizarHUD(); }; });
      cuerpo.querySelectorAll('[name=dif]').forEach(function (r) { r.onchange = function () { G.dif = r.value; C.rpg.preferencias({ dificultad: G.dif }); }; });
      $('aAdap').onchange = function () { fijarOpcion('adaptativa', this.checked); };
      $('aAuto').onchange = function () { fijarOpcion('autoavance', this.checked); };
      $('aMus').onchange = function () { MUS.activar(this.checked); pintarBotonMusica(); };
      $('aVol').oninput = function () { MUS.volumen(this.value); };
      $('aSon').onchange = function () { G.sonido = this.checked; try { localStorage.setItem('galoisLegacy.sonido', G.sonido ? '1' : '0'); } catch (e2) {} };
      $('aTac').onchange = function () { try { localStorage.setItem('galoisLegacy.tactil', this.checked ? '1' : '0'); } catch (e2) {} };
      $('aDoc').onclick = function () { try { if (docente()) { localStorage.removeItem('galoisLegacy.docente'); $('aDocMsg').textContent = 'Desactivado.'; } else if ($('aCod').value.trim().toUpperCase() === 'ALARIFES') { localStorage.setItem('galoisLegacy.docente', '1'); $('aDocMsg').textContent = 'Todos los mundos abiertos.'; } else $('aDocMsg').textContent = 'Código incorrecto.'; } catch (e2) {} };
    } else if (cual === 'cuaderno') {
      var cu = F.cuaderno(), pend = F.pendientes();
      cuerpo.innerHTML = '<h2>📓 Cuaderno de errores</h2><p>Cada fallo se anota aquí. Vuelve a él en días distintos: un error sale del cuaderno cuando lo aciertas <b>tres veces</b> en repasos separados (1, 3 y 7 días).</p>' +
        (cu.length ? '<p><button type="button" class="gl-btn" id="mRepasar">▶ Repasar ahora' + (pend.length ? ' (' + pend.length + ' para hoy)' : '') + '</button></p>' : '<p class="nota">Tu cuaderno está vacío. ¡Sigue así!</p>') +
        '<ul class="cuaderno">' + cu.map(function (c) { var w = D.mundos[c.m - 1]; var dias = Math.max(0, Math.ceil((c.prox - Date.now()) / 864e5)); return '<li><small>' + esc(w ? w.lugar + ' · ' + w.tema : '') + ' · <span class="cajas" title="Repasos acertados">' + [0, 1, 2].map(function (k) { return k < c.caja ? '●' : '○'; }).join('') + '</span> · ' + (dias ? 'repasar en ' + dias + (dias === 1 ? ' día' : ' días') : '<b>¡toca repasar!</b>') + '</small><p>' + esc(c.texto) + '</p><p>' + (c.tuya ? 'Dijiste <s>' + esc(c.tuya) + '</s> · ' : '') + 'Correcta: <strong>' + esc(c.respuesta) + '</strong></p><details><summary>Por qué</summary><p>' + esc(c.explicacion) + '</p></details></li>'; }).join('') + '</ul>';
      var br = $('mRepasar'); if (br) br.onclick = function () { $('menu').hidden = true; G.modo = G.modoPrevio || 'mapa'; iniciarPractica(F.planRepaso(), 'repaso'); };
    } else if (cual === 'progreso') {
      var di = F.diario(), fl = C.rpg.flujo(), tot = 0;
      D.mundos.forEach(function (w) { tot += estrellasMundo(w.id); });
      cuerpo.innerHTML = '<h2>📈 Mi progreso</h2><div class="inv"><div>🔥 Racha diaria: <b>' + di.racha + '</b> (mejor: ' + di.mejor + ')</div><div>⚡ Mejor combo: <b>' + (fl.mejorCombo || 0) + '</b></div><div>⭐ Estrellas: <b>' + tot + '</b> / ' + D.mundos.length * 15 + '</div><div>📓 Errores corregidos: <b>' + (fl.corregidos || 0) + '</b></div></div>' +
        '<h3>Dominio de cada tema</h3><p class="nota">Se calcula con tus últimas 20 respuestas de cada mundo: refleja lo que sabes hoy, no lo que fallaste al principio.</p><ul class="temas">' +
        D.mundos.map(function (w) { var dm = F.dominio(w.id), ok = desbloqueado(w.id); return '<li class="' + (ok ? '' : 'bloq') + '"><span><b>' + w.id + ' · ' + esc(w.tema) + '</b><small>' + esc(w.lugar) + ' · ⭐ ' + estrellasMundo(w.id) + '/15</small></span>' + (dm ? '<span class="db"><i style="width:' + dm.pct + '%"></i></span><em>' + dm.rango + ' · ' + dm.pct + '%</em>' : '<em>' + (ok ? 'sin datos' : '🔒') + '</em>') + '</li>'; }).join('') + '</ul>';
    } else if (cual === 'ayuda') {
      cuerpo.innerHTML = '<h2>Cómo se juega</h2><ul class="ayuda"><li><b>Moverse:</b> flechas o WASD (Mayúsculas para correr). En tableta y móvil, la cruceta: si la empujas hasta el borde, corres.</li><li><b>Hablar, abrir, examinar:</b> Espacio, Intro o E; en pantalla táctil, el botón A.</li><li><b>Misión:</b> sigue la marca amarilla <span style="color:#ffe28a">▮</span>. Cada mundo tiene cinco aventuras en orden: exploración, combate, construcción, minijefe y jefe.</li><li><b>Combates:</b> cada acierto daña al enemigo. Si fallas, verás por qué y recibirás otro reto parecido. Nunca pierdes monedas ni cartas. Con teclado: <b>1-4</b> eligen respuesta e <b>Intro</b> continúa.</li><li><b>Reto adaptativo:</b> tres aciertos seguidos suben el nivel del reto; dos fallos seguidos lo bajan y te dan una pista. Así siempre juegas en tu punto justo.</li><li><b>Rachas y estrellas:</b> encadena aciertos para hacer combos (monedas extra). Supera una aventura sin fallos para conseguir ★★★.</li><li><b>Reto diario y cuaderno:</b> cada fallo se anota en tu 📓 cuaderno. El reto diario mezcla esos errores con temas que ya superaste: repasar en días distintos es la mejor forma de no olvidar.</li><li><b>Habilidad:</b> cada matemático tiene una habilidad que puedes usar una vez por combate.</li><li><b>Cofres del saber:</b> resuélvelos para ganar monedas; con ellas compras pociones.</li><li><b>Recompensas:</b> XP, niveles, monedas, insignias y cartas son del juego y <b>no cambian tus notas</b>.</li></ul>';
    }
    m.hidden = false;
  }
  document.querySelectorAll('#menu [data-pest]').forEach(function (b) { b.onclick = function () { abrirMenu(b.dataset.pest); }; });
  $('mCerrar').onclick = function () { $('menu').hidden = true; G.modo = G.modoPrevio || 'mapa'; if (G.modo === 'campina') abrirCampina(); else actualizarHUD(); };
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
    if (PRUEBA) window.__GL = { G: G, respuesta: function () { return G.batalla && G.batalla.q && G.batalla.q.respuesta; }, cargarMundo: cargarMundo, atacar: atacar, saltar: saltar, tile: function (i, j) { return W.def.mapa.t[j][i]; }, enemigos: function () { return enemigos; }, iniciarAventura: function (e) { iniciarAventura(e, e === 5 ? jefe : null, e === 1 ? vecinoMision() : null); }, pendiente: function () { return pendiente(G.mundo); }, desbloqueado: desbloqueado, abrirCampina: abrirCampina, iniciarPractica: iniciarPractica, iniciarFinal: iniciarFinal, planFinal: planFinal, fichaFinal: fichaFinal, F: F };
  }
  iniciar();
})();
