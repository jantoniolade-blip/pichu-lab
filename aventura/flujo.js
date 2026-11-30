/* =====================================================================
   GALOIS LEGACY · aprendizaje en flujo
   ---------------------------------------------------------------------
   Diseñado con la teoría del flujo (Csikszentmihalyi): equilibrio entre
   reto y habilidad, metas claras, retroalimentación inmediata y control.
   - Estadísticas por mundo (aciertos / intentos) → dominio del tema.
   - Cuaderno de errores con repaso espaciado (cajas de Leitner: 1, 3, 7
     y 14 días). Un error sale del cuaderno al acertarlo en tres repasos.
   - Reto diario: errores pendientes + preguntas intercaladas de mundos ya
     superados. Racha de días consecutivos.
   Todo se guarda en el perfil del alias (GaloisColeccion.rpg.flujo), así que
   se exporta e importa con el resto del progreso.
   ===================================================================== */
(function () {
  'use strict';
  var C = window.GaloisColeccion, D = window.GALOIS_CAMPINA;
  var DIAS = [1, 3, 7, 14], MAX_CUADERNO = 40, DIA = 864e5;
  function hoy() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function ayer() { var d = new Date(Date.now() - DIA); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function datos() { return C.rpg.flujo(); }
  function cambiar(fn) { return C.rpg.flujo(function (f) { f.stats = f.stats || {}; f.cuaderno = Array.isArray(f.cuaderno) ? f.cuaderno : []; f.diario = f.diario || { ultimo: '', racha: 0, mejor: 0 }; fn(f); }); }

  /* Cada respuesta dada en una aventura. q.origen = { m, e } */
  function registrar(q, ok, valor) {
    if (!q || !q.origen) return;
    cambiar(function (f) {
      var k = String(q.origen.m), s = f.stats[k] = f.stats[k] || { i: 0, a: 0, ult: [] };
      s.i++; if (ok) s.a++;
      s.ult = (s.ult || []).concat(ok ? 1 : 0).slice(-20);   // últimas 20: el dominio refleja el presente
      if (!ok) {
        var id = q.origen.m + '-' + q.origen.e + '-' + (q.fase || 0) + '-' + Date.now().toString(36);
        f.cuaderno.unshift({ id: id, m: q.origen.m, e: q.origen.e, fase: q.fase || 0, texto: q.texto, respuesta: q.respuesta, tuya: String(valor == null ? '' : valor).slice(0, 60), explicacion: q.explicacion, caja: 0, prox: Date.now() + DIA * 0.5, fecha: hoy() });
        if (f.cuaderno.length > MAX_CUADERNO) f.cuaderno.length = MAX_CUADERNO;
      }
    });
  }
  function combo(n) { cambiar(function (f) { f.mejorCombo = Math.max(f.mejorCombo || 0, n); }); }

  /* Dominio de un mundo: 0-100 según las últimas respuestas (mínimo 5 para opinar). */
  function dominio(m) {
    var s = (datos().stats || {})[String(m)]; if (!s || s.i < 1) return null;
    var u = s.ult && s.ult.length ? s.ult : [];
    var pct = u.length ? Math.round(100 * u.reduce(function (a, b) { return a + b; }, 0) / u.length) : Math.round(100 * s.a / s.i);
    return { pct: pct, intentos: s.i, aciertos: s.a, rango: s.i < 5 ? 'Aprendiz' : pct >= 90 ? 'Maestría' : pct >= 75 ? 'Experto' : pct >= 55 ? 'Competente' : 'Aprendiz' };
  }

  function cuaderno() { return (datos().cuaderno || []).slice(); }
  function pendientes() { var t = Date.now(); return cuaderno().filter(function (c) { return c.prox <= t; }); }
  /* Resultado de repasar un error: acierto → sube de caja (más días); fallo → vuelve a la caja 0. */
  function repasado(id, ok) {
    var salio = false;
    cambiar(function (f) {
      var i = f.cuaderno.findIndex(function (c) { return c.id === id; }); if (i < 0) return;
      var c = f.cuaderno[i];
      if (ok) { c.caja++; if (c.caja >= 3) { f.cuaderno.splice(i, 1); f.corregidos = (f.corregidos || 0) + 1; salio = true; return; } c.prox = Date.now() + DIAS[c.caja] * DIA; }
      else { c.caja = 0; c.prox = Date.now() + DIA; }
    });
    return salio;
  }

  function diario() { var d = (datos().diario) || { ultimo: '', racha: 0, mejor: 0 }; var r = d.ultimo === hoy() || d.ultimo === ayer() ? d.racha : 0; return { hecho: d.ultimo === hoy(), racha: r, mejor: d.mejor || 0 }; }
  function completarDiario() {
    var out = null;
    cambiar(function (f) {
      var d = f.diario; if (d.ultimo === hoy()) { out = { racha: d.racha, nuevo: false }; return; }
      d.racha = d.ultimo === ayer() ? d.racha + 1 : 1; d.ultimo = hoy(); d.mejor = Math.max(d.mejor || 0, d.racha);
      out = { racha: d.racha, nuevo: true };
    });
    return out;
  }

  /* Lista de preguntas del reto diario: hasta 3 errores pendientes + intercaladas de
     aventuras superadas (etapas 1-4) de mundos distintos, hasta 5 en total. */
  function planDiario(hecha) {
    var plan = pendientes().slice(0, 3).map(function (c) { return { m: c.m, e: c.e, fase: c.fase, cuaderno: c.id }; });
    var pool = [];
    D.mundos.forEach(function (w) { for (var e = 1; e <= 4; e++) if (hecha(w.id, e)) pool.push({ m: w.id, e: e }); });
    if (!pool.length) pool = [{ m: 1, e: 1 }, { m: 1, e: 2 }];
    // intercalar: barajar y preferir mundos distintos
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var usados = {}; plan.forEach(function (p) { usados[p.m] = 1; });
    pool.sort(function (a, b) { return (usados[a.m] ? 1 : 0) - (usados[b.m] ? 1 : 0); });
    for (var k = 0; plan.length < 5 && pool.length; k++) { var p = pool[k % pool.length]; plan.push({ m: p.m, e: p.e }); if (k > 20) break; }
    return plan.slice(0, 5);
  }
  function planRepaso() { return pendientes().concat(cuaderno().filter(function (c) { return c.prox > Date.now(); })).slice(0, 6).map(function (c) { return { m: c.m, e: c.e, fase: c.fase, cuaderno: c.id }; }); }

  /* Estrellas de una aventura según los errores de su mejor partida. */
  function estrellas(av) { if (!av || !av.hecha) return 0; var e = +av.mejor || 0; return e === 0 ? 3 : e <= 2 ? 2 : 1; }

  window.GaloisFlujo = { registrar: registrar, combo: combo, dominio: dominio, cuaderno: cuaderno, pendientes: pendientes, repasado: repasado, diario: diario, completarDiario: completarDiario, planDiario: planDiario, planRepaso: planRepaso, estrellas: estrellas, hoy: hoy };
})();
