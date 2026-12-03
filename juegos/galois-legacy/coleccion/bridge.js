/* =====================================================================
   GALOIS LEGACY · puente de recompensas (cosméticas)
   ---------------------------------------------------------------------
   No altera puntuaciones, preguntas ni calificaciones. Todo se guarda en
   localStorage, por alias, sin datos personales.

   API (compatible con la versión anterior):
     GaloisColeccion.registrarResultado({mundo, reto, superado, excelencia})
       La primera victoria en un reto distinto de un mundo concede una carta
       ALEATORIA de las cinco normales de ese mundo que aún no se tengan
       (hasta cinco). Con cinco retos distintos y una victoria excelente se
       concede la legendaria. Repetir un reto no da más cartas.
     GaloisColeccion.rpg.estado()           -> experiencia, nivel, monedas...
     GaloisColeccion.rpg.completarAventura({mundo, etapa, errores, dificultad})
     GaloisColeccion.rpg.abrirCofre(id, monedas)   (cofres del mapa, una vez)
     GaloisColeccion.rpg.usarPocion() / comprarPocion(precio)
   ===================================================================== */
(function () {
  'use strict';
  function NM() { var c = window.GALOIS_CAMPINA; return c && c.mundos ? c.mundos.length : 13; }
  function NC() { var c = window.GALOIS_CAMPINA; return c && c.cartas ? c.cartas.length : 78; }
  var DB = 'galoisLegacy.coleccion.v1', ACTIVE = 'galoisLegacy.coleccion.perfil.v1';
  var BASE = new URL('.', document.currentScript ? document.currentScript.src : document.baseURI).href;
  var ALBUM_URL = BASE + 'index.html';

  function normal(s) { return String(s || 'Explorador').trim().slice(0, 28).replace(/[<>"']/g, '') || 'Explorador'; }
  function activo() { try { return normal(localStorage.getItem(ACTIVE)); } catch (e) { return 'Explorador'; } }
  function leer() { try { var x = JSON.parse(localStorage.getItem(DB) || '{}'); return x && typeof x === 'object' && x.perfiles && typeof x.perfiles === 'object' ? x : { perfiles: {} }; } catch (e) { return { perfiles: {} }; } }
  function guardar(db) { try { localStorage.setItem(DB, JSON.stringify(db)); return true; } catch (e) { return false; } }
  function perfil(db) {
    var a = activo(); if (!db.perfiles[a]) db.perfiles[a] = { retos: {}, cartas: [] };
    var p = db.perfiles[a]; p.retos = p.retos && typeof p.retos === 'object' ? p.retos : {}; p.cartas = Array.isArray(p.cartas) ? p.cartas : [];
    return p;
  }
  function rpgDe(p) {
    var r = p.rpg && typeof p.rpg === 'object' ? p.rpg : {};
    r.xp = Math.max(0, +r.xp || 0); r.monedas = Math.max(0, +r.monedas || 0);
    r.insignias = Array.isArray(r.insignias) ? r.insignias : []; r.logros = Array.isArray(r.logros) ? r.logros : [];
    r.aventuras = r.aventuras && typeof r.aventuras === 'object' ? r.aventuras : {};
    r.cofres = r.cofres && typeof r.cofres === 'object' ? r.cofres : {};
    r.inv = r.inv && typeof r.inv === 'object' ? r.inv : {}; r.inv.pocion = Math.max(0, +r.inv.pocion || 0);
    r.copias = r.copias && typeof r.copias === 'object' ? r.copias : {};
    r.mazo = Array.isArray(r.mazo) ? r.mazo.filter(function (id) { return p.cartas.indexOf(id) >= 0; }).slice(0, 3) : [];
    p.rpg = r; return r;
  }
  function azar(n) { try { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch (e) { return Math.floor(Math.random() * n); } }

  /* ---------- Niveles ---------- */
  function nivelDe(xp) { return Math.max(1, Math.floor((1 + Math.sqrt(1 + 8 * xp / 100)) / 2)); }
  function xpNivel(n) { return 100 * (n - 1) * n / 2; }

  /* ---------- Logros ---------- */
  var LOGROS = {
    'primer-paso': { nombre: 'Primer paso', desc: 'Completa tu primera aventura.', icono: '👣' },
    'primera-carta': { nombre: 'Primera carta', desc: 'Consigue tu primera carta del álbum.', icono: '🃏' },
    'coleccion-10': { nombre: 'Coleccionista', desc: 'Reúne 10 cartas.', icono: '📚' },
    'coleccion-30': { nombre: 'Gran coleccionista', desc: 'Reúne 30 cartas.', icono: '🏛️' },
    'coleccion-60': { nombre: 'Álbum completo', desc: 'Reúne todas las cartas del álbum.', icono: '👑' },
    'sin-errores': { nombre: 'Mente clara', desc: 'Derrota a un jefe sin fallar ninguna pregunta.', icono: '💎' },
    'maestro': { nombre: 'Maestría', desc: 'Completa una aventura en dificultad Maestro.', icono: '🎓' },
    'nivel-5': { nombre: 'Aventurero curtido', desc: 'Alcanza el nivel 5.', icono: '⭐' },
    'nivel-10': { nombre: 'Leyenda de la Campiña', desc: 'Alcanza el nivel 10.', icono: '🌟' },
    'cofres-5': { nombre: 'Buscatesoros', desc: 'Abre 5 cofres del saber.', icono: '🗝️' },
    'compas': { nombre: 'El Compás restaurado', desc: 'Completa todos los mundos de la Campiña.', icono: '🧭' },
    'combo-5': { nombre: 'En racha', desc: 'Encadena 5 aciertos seguidos en un combate.', icono: '🔥' },
    'combo-10': { nombre: 'Imparable', desc: 'Encadena 10 aciertos seguidos en un combate.', icono: '⚡' },
    'diario-3': { nombre: 'Constancia', desc: 'Supera el reto diario tres días seguidos.', icono: '📅' },
    'diario-7': { nombre: 'Semana del Compás', desc: 'Supera el reto diario siete días seguidos.', icono: '🗓️' },
    'repaso-10': { nombre: 'Memoria de alarife', desc: 'Corrige en el repaso 10 errores de tu cuaderno.', icono: '📓' },
    'tres-estrellas': { nombre: 'Perfeccionista', desc: 'Consigue ★★★ en todas las aventuras de un mundo.', icono: '🌠' },
    'jefe-final': { nombre: 'Alarife Mayor', desc: 'Derrota a la Sombra del Olvido en el Archivo de Galois.', icono: '🏛️' },
    'final-verdadero': { nombre: 'Memoria de la Campiña', desc: 'Descubre el final verdadero: la Sombra recuerda quién fue.', icono: '🌅' }
  };
  for (var w = 1; w <= NM(); w++) LOGROS['mundo-' + w] = { nombre: 'Mundo ' + w + ' superado', desc: 'Derrota al jefe del mundo ' + w + ' y recupera su pieza del Compás.', icono: '🏅' };

  function comprobarLogros(p, r, ctx) {
    var nuevos = [], add = function (id) { if (LOGROS[id] && r.logros.indexOf(id) < 0) { r.logros.push(id); nuevos.push(Object.assign({ id: id }, LOGROS[id])); } };
    var hechas = Object.keys(r.aventuras).filter(function (k) { return r.aventuras[k] && r.aventuras[k].hecha; });
    if (hechas.length) add('primer-paso');
    if (p.cartas.length >= 1) add('primera-carta');
    if (p.cartas.length >= 10) add('coleccion-10');
    if (p.cartas.length >= 30) add('coleccion-30');
    if (p.cartas.length >= NC()) add('coleccion-60');
    var niv = nivelDe(r.xp); if (niv >= 5) add('nivel-5'); if (niv >= 10) add('nivel-10');
    if (Object.keys(r.cofres).length >= 5) add('cofres-5');
    if (ctx && ctx.jefeSinErrores) add('sin-errores');
    if (ctx && ctx.maestro) add('maestro');
    var f = p.flujo || {};
    if ((f.mejorCombo || 0) >= 5) add('combo-5');
    if ((f.mejorCombo || 0) >= 10) add('combo-10');
    if (f.diario && f.diario.racha >= 3) add('diario-3');
    if (f.diario && f.diario.racha >= 7) add('diario-7');
    if ((f.corregidos || 0) >= 10) add('repaso-10');
    if (r.final && r.final.hecho) add('jefe-final');
    if (r.final && r.final.verdadero) add('final-verdadero');
    for (var m3 = 1; m3 <= NM(); m3++) { var tres = true; for (var e3 = 1; e3 <= 5; e3++) { var av = r.aventuras[m3 + '-' + e3]; if (!av || !av.hecha || av.mejor > 0) tres = false; } if (tres) { add('tres-estrellas'); break; } }
    var completos = 0;
    for (var m = 1; m <= NM(); m++) if (r.aventuras[m + '-5'] && r.aventuras[m + '-5'].hecha) { add('mundo-' + m); completos++; if (r.insignias.indexOf(m) < 0) r.insignias.push(m); }
    if (completos === NM()) add('compas');
    return nuevos;
  }

  /* ---------- Cartas ---------- */
  function concederCartas(p, world, excelencia) {
    var all = window.GALOIS_CAMPINA; if (!all) return [];
    var key = String(world), cantidad = Math.min(5, Object.keys(p.retos[key] || {}).length), nuevas = [];
    var normales = all.cartas.filter(function (c) { return c.mundo === world && c.etapa <= 5; });
    var tengo = function () { return normales.filter(function (c) { return p.cartas.indexOf(c.id) >= 0; }).length; };
    while (tengo() < cantidad) {
      var libres = normales.filter(function (c) { return p.cartas.indexOf(c.id) < 0; });
      if (!libres.length) break;
      var card = libres[azar(libres.length)]; p.cartas.push(card.id); nuevas.push(card);
    }
    if (cantidad === 5 && excelencia) {
      var extra = all.cartas.find(function (c) { return c.mundo === world && c.etapa === 6; });
      if (extra && p.cartas.indexOf(extra.id) < 0) { p.cartas.push(extra.id); nuevas.push(extra); }
    }
    return nuevas;
  }

  /* ---------- Sobres, niveles de carta y mazo ----------
     Cada aventura superada abre un sobre: 1 carta del mundo (2 con tres estrellas).
     Carta nueva -> al álbum. Repetida -> sube de nivel (1 copia: Nv 2; 3 copias: Nv 3).
     Ya en Nv 3 -> se cambia por monedas. Las legendarias solo salen si ya se tienen. */
  var PESO = { comun: 50, rara: 30, epica: 15, legendaria: 5 }, MONEDAS_COPIA = { comun: 3, rara: 5, epica: 8, legendaria: 12 };
  function nivelCarta(r, id) { var e = +(r.copias || {})[id] || 0; return e >= 3 ? 3 : e >= 1 ? 2 : 1; }
  function abrirSobre(o) {
    var all = window.GALOIS_CAMPINA, world = +o.mundo; if (!all || !(world >= 1 && world <= NM())) return null;
    var db = leer(), p = perfil(db), r = rpgDe(p);
    if (o.simular) { p = JSON.parse(JSON.stringify(p)); r = rpgDe(p); }
    var pool = all.cartas.filter(function (c) { return c.mundo === world && (c.etapa <= 5 || p.cartas.indexOf(c.id) >= 0); });
    var n = (+o.estrellas || 0) >= 3 ? 2 : 1, sacadas = [];
    for (var k = 0; k < n; k++) {
      var total = pool.reduce(function (t, c) { return t + (PESO[c.rareza] || 10); }, 0), x = azar(total), c = pool[0];
      for (var i = 0; i < pool.length; i++) { x -= PESO[pool[i].rareza] || 10; if (x < 0) { c = pool[i]; break; } }
      var antes = nivelCarta(r, c.id), item = { carta: c };
      if (p.cartas.indexOf(c.id) < 0) { p.cartas.push(c.id); item.tipo = 'nueva'; item.nivel = 1; }
      else if (antes < 3) { r.copias[c.id] = (+r.copias[c.id] || 0) + 1; item.nivel = nivelCarta(r, c.id); item.tipo = item.nivel > antes ? 'sube' : 'copia'; item.copias = r.copias[c.id]; }
      else { item.tipo = 'monedas'; item.nivel = 3; item.monedas = MONEDAS_COPIA[c.rareza] || 3; r.monedas += item.monedas; }
      sacadas.push(item);
    }
    var logros = comprobarLogros(p, r);
    if (!o.simular) guardar(db);
    return { cartas: sacadas, logros: logros };
  }
  function mazo(ids) {
    var db = leer(), p = perfil(db), r = rpgDe(p);
    if (Array.isArray(ids)) { r.mazo = ids.filter(function (id, i) { return p.cartas.indexOf(id) >= 0 && ids.indexOf(id) === i; }).slice(0, 3); guardar(db); }
    return r.mazo.slice();
  }

  function registrarResultado(a, silencio) {
    var all = window.GALOIS_CAMPINA; if (!all || !a || !a.superado) return [];
    var world = +a.mundo, wd = all.mundos.find(function (x) { return x.id === world; }); if (!wd) return [];
    var reto = String(a.reto || '').trim().slice(0, 70); if (!reto) return [];
    var db = leer(), p = perfil(db), r = rpgDe(p), key = String(world);
    p.retos[key] = p.retos[key] || {};
    var nuevoReto = !p.retos[key][reto];
    p.retos[key][reto] = true;
    if (nuevoReto && !a.sinXp) { r.xp += 20; r.monedas += 5; } // pequeño premio por reto nuevo de los minijuegos
    var nuevas = concederCartas(p, world, a.excelencia);
    var logros = comprobarLogros(p, r);
    guardar(db);
    if (!silencio) avisar(nuevas, logros);
    return nuevas;
  }

  /* ---------- RPG ---------- */
  function estado() {
    var db = leer(), p = perfil(db), r = rpgDe(p), n = nivelDe(r.xp);
    return { alias: activo(), xp: r.xp, nivel: n, xpNivel: xpNivel(n), xpSiguiente: xpNivel(n + 1), monedas: r.monedas, insignias: r.insignias.slice(), logros: r.logros.slice(), aventuras: JSON.parse(JSON.stringify(r.aventuras)), cofres: Object.keys(r.cofres), inv: Object.assign({}, r.inv), cartas: p.cartas.slice(), copias: Object.assign({}, r.copias), mazo: r.mazo.slice(), final: r.final ? JSON.parse(JSON.stringify(r.final)) : null, heroe: r.heroe || null, dificultad: r.dificultad || 'aventurero' };
  }
  function preferencias(o) { var db = leer(), p = perfil(db), r = rpgDe(p); if (o.heroe) r.heroe = String(o.heroe).slice(0, 30); if (/^(explorador|aventurero|maestro)$/.test(o.dificultad || '')) r.dificultad = o.dificultad; guardar(db); }

  /* Llamada por el motor de aventuras SOLO al terminar con éxito todas las
     preguntas de una aventura (la validación la hace el motor). */
  function completarAventura(o) {
    var all = window.GALOIS_CAMPINA, world = +o.mundo, etapa = +o.etapa;
    if (!all || !(world >= 1 && world <= NM()) || !(etapa >= 1 && etapa <= 5)) return null;
    var db = leer(), p = perfil(db), r = rpgDe(p), id = world + '-' + etapa, prev = r.aventuras[id];
    var mult = o.dificultad === 'maestro' ? 1.5 : o.dificultad === 'explorador' ? 1 : 1.25;
    var nivelAntes = nivelDe(r.xp), primera = !(prev && prev.hecha);
    var xp = Math.round((primera ? 40 + 20 * etapa : 10) * mult), monedas = primera ? 15 + 5 * etapa : 2;
    r.xp += xp; r.monedas += monedas;
    var errores = Math.max(0, +o.errores || 0);
    r.aventuras[id] = { hecha: true, mejor: prev && prev.hecha ? Math.min(prev.mejor, errores) : errores, dificultad: o.dificultad || 'aventurero' };
    p.retos[String(world)] = p.retos[String(world)] || {};
    p.retos[String(world)]['aventura-' + etapa] = true;
    var excelente = etapa === 5 && errores <= 1;
    var cartas = concederCartas(p, world, excelente);
    var logros = comprobarLogros(p, r, { jefeSinErrores: etapa === 5 && errores === 0, maestro: o.dificultad === 'maestro' });
    guardar(db);
    return { xp: xp, monedas: monedas, cartas: cartas, logros: logros, primera: primera, nivel: nivelDe(r.xp), subeNivel: nivelDe(r.xp) > nivelAntes, insignia: etapa === 5 ? world : null };
  }
  function abrirCofre(id, monedas) {
    var db = leer(), p = perfil(db), r = rpgDe(p); id = String(id).slice(0, 40);
    if (r.cofres[id]) return null;
    r.cofres[id] = true; var m = Math.max(1, Math.min(30, +monedas || 10)); r.monedas += m;
    var logros = comprobarLogros(p, r); guardar(db); return { monedas: m, logros: logros };
  }
  function comprarPocion(precio) { var db = leer(), p = perfil(db), r = rpgDe(p); precio = precio || 15; if (r.monedas < precio) return false; r.monedas -= precio; r.inv.pocion++; guardar(db); return true; }
  /* Datos de aprendizaje (estadísticas por mundo, cuaderno de errores, reto diario).
     Se guardan en el mismo perfil para que exportar/importar los incluya. */
  function flujo(mutar) {
    var db = leer(), p = perfil(db); p.flujo = p.flujo && typeof p.flujo === 'object' ? p.flujo : {};
    if (typeof mutar === 'function') { mutar(p.flujo); guardar(db); }
    return JSON.parse(JSON.stringify(p.flujo));
  }
  /* Premio de práctica (repaso, reto diario, combos): solo lo llama el motor tras respuestas correctas. */
  function premioPractica(monedas, xp) {
    var db = leer(), p = perfil(db), r = rpgDe(p), antes = nivelDe(r.xp);
    monedas = Math.max(0, Math.min(60, Math.round(+monedas || 0))); xp = Math.max(0, Math.min(150, Math.round(+xp || 0)));
    r.monedas += monedas; r.xp += xp;
    var logros = comprobarLogros(p, r); guardar(db);
    return { monedas: monedas, xp: xp, nivel: nivelDe(r.xp), subeNivel: nivelDe(r.xp) > antes, logros: logros };
  }
  /* Jefe final: lo llama el motor solo tras ganar el combate del Archivo de Galois. */
  function finalCompletado(o) {
    var db = leer(), p = perfil(db), r = rpgDe(p), antes = nivelDe(r.xp), prev = r.final || {};
    var primera = !prev.hecho, verdaderoNuevo = !!o.verdadero && !prev.verdadero;
    var xp = primera ? 300 : verdaderoNuevo ? 150 : 25, monedas = primera ? 100 : verdaderoNuevo ? 50 : 5;
    r.xp += xp; r.monedas += monedas;
    r.final = { hecho: true, verdadero: !!(prev.verdadero || o.verdadero), mejor: prev.hecho ? Math.min(prev.mejor, +o.errores || 0) : (+o.errores || 0), veces: (prev.veces || 0) + 1 };
    var logros = comprobarLogros(p, r); guardar(db);
    return { xp: xp, monedas: monedas, logros: logros, primera: primera, nivel: nivelDe(r.xp), subeNivel: nivelDe(r.xp) > antes, final: JSON.parse(JSON.stringify(r.final)) };
  }
  function usarPocion() { var db = leer(), p = perfil(db), r = rpgDe(p); if (r.inv.pocion < 1) return false; r.inv.pocion--; guardar(db); return true; }

  /* ---------- Aviso animado de carta (también desde los minijuegos) ---------- */
  function cargarArte(cb) {
    if (window.GaloisArte) return cb();
    var cola = [];
    if (!window.GaloisSprites) cola.push(BASE + '../shared/galois-sprites.js');
    if (!window.GaloisEscenarios) cola.push(BASE + '../shared/galois-escenarios.js');
    cola.push(BASE + 'arte.js');
    (function sig() { if (!cola.length) return cb(); var s = document.createElement('script'); s.src = cola.shift(); s.onload = sig; s.onerror = cb; document.head.appendChild(s); })();
  }
  function estilos() {
    if (document.getElementById('galois-premio-css')) return;
    var st = document.createElement('style'); st.id = 'galois-premio-css';
    st.textContent = '#galois-premio{position:fixed;z-index:2147483600;bottom:18px;right:18px;max-width:340px;background:#27183d;color:#ffeec5;border:4px solid #f5bf54;box-shadow:6px 6px 0 #151020;padding:14px;font:20px system-ui,sans-serif;animation:gpIn .5s steps(6)}' +
      '#galois-premio .gp-cartas{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#galois-premio .gp-c{width:72px;height:96px;perspective:400px}#galois-premio .gp-i{position:relative;width:100%;height:100%;transform-style:preserve-3d;animation:gpFlip 1s .3s both}' +
      '#galois-premio .gp-i img{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;backface-visibility:hidden}#galois-premio .gp-i img+img{transform:rotateY(180deg)}' +
      '@keyframes gpFlip{from{transform:rotateY(180deg)}to{transform:rotateY(0)}}@keyframes gpIn{from{transform:translateY(40px);opacity:0}}' +
      '@media (prefers-reduced-motion:reduce){#galois-premio,#galois-premio .gp-i{animation:none}}';
    document.head.appendChild(st);
  }
  function avisar(nuevas, logros) {
    logros = logros || [];
    if ((!nuevas || !nuevas.length) && !logros.length) return;
    if (!document.body) return;
    cargarArte(function () {
      estilos();
      var old = document.getElementById('galois-premio'); if (old) old.remove();
      var box = document.createElement('aside'); box.id = 'galois-premio'; box.setAttribute('role', 'status');
      var top = document.createElement('div'); top.style.fontWeight = 'bold';
      top.textContent = nuevas.length ? (nuevas.length > 1 ? '🃏 ¡' + nuevas.length + ' cartas desbloqueadas!' : '🃏 ¡Carta desbloqueada!') : '🏆 ¡Logro conseguido!';
      box.appendChild(top);
      if (nuevas.length && window.GaloisArte) {
        var row = document.createElement('div'); row.className = 'gp-cartas';
        nuevas.forEach(function (c) { var d = document.createElement('div'); d.className = 'gp-c'; d.innerHTML = '<div class="gp-i"><img alt=""><img alt=""></div>'; var im = d.querySelectorAll('img'); im[0].src = window.GaloisArte.carta(c); im[0].alt = c.nombre; im[1].src = window.GaloisArte.reverso(c.mundo); row.appendChild(d); });
        box.appendChild(row);
      }
      var p = document.createElement('p'); p.style.margin = '6px 0';
      p.textContent = nuevas.map(function (c) { return c.nombre; }).concat(logros.map(function (l) { return l.icono + ' ' + l.nombre; })).join(' · ');
      box.appendChild(p);
      var link = document.createElement('a'); link.textContent = 'Ver mi álbum ▶'; link.href = ALBUM_URL; link.style.cssText = 'color:#98e8f0;font-weight:bold'; box.appendChild(link);
      var close = document.createElement('button'); close.textContent = ' ×'; close.setAttribute('aria-label', 'Cerrar aviso'); close.style.cssText = 'background:transparent;border:0;color:white;font-size:24px;cursor:pointer'; close.onclick = function () { box.remove(); }; box.appendChild(close);
      document.body.appendChild(box);
    });
  }

  window.GaloisColeccion = {
    activo: activo, seleccionar: function (s) { try { localStorage.setItem(ACTIVE, normal(s)); } catch (e) {} return activo(); },
    leer: leer, perfil: perfil, registrarResultado: registrarResultado, avisar: avisar, LOGROS: LOGROS,
    rpg: { estado: estado, preferencias: preferencias, completarAventura: completarAventura, abrirCofre: abrirCofre, comprarPocion: comprarPocion, usarPocion: usarPocion, flujo: flujo, premioPractica: premioPractica, finalCompletado: finalCompletado, nivelDe: nivelDe, xpNivel: xpNivel, abrirSobre: abrirSobre, mazo: mazo, nivelCarta: function (id) { var db = leer(); return nivelCarta(rpgDe(perfil(db)), id); } }
  };
})();
