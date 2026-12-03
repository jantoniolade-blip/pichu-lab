/* =====================================================================
   GALOIS LEGACY · La medida del silencio · escenas interactivas
   ---------------------------------------------------------------------
   Cada escena sustituye la serie de preguntas de una aventura por una
   interacción propia (ordenar, abrir agrupaciones, construir, medir,
   clasificar, montar una traza) que provoca algo visible. Todo se maneja
   con botones: teclado (Tab, Intro, Espacio), ratón y pantalla táctil
   hacen lo mismo. Los objetos se «arrastran» seleccionando y colocando.

   API (window.GaloisEscenas):
     tiene(mundo, etapa)            -> bool
     crear(mundo, etapa, ctx)       -> escena
       ctx = { dif: 'explorador'|'aventurero'|'maestro', variante: bool,
               raiz: elemento, acierto(), error(texto, {sinDano}),
               fase(n), fin(), sonido(nombre) }
       escena = { pasos, instruccion, pintar(), pista(), paso(),
                  justificacion: 'no pedida'|'pedida'|'obtenida' }
   La lógica matemática pura se exporta para Node (pruebas/escenas.test.js).
   ===================================================================== */
(function (root) {
  'use strict';
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (d) { return SUP[+d]; }).join(''); }
  function miles(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var POS = ['las centenas de millar', 'las decenas de millar', 'las unidades de millar', 'las centenas', 'las decenas', 'las unidades'];
  var POS_CORTO = ['CM', 'DM', 'UM', 'C', 'D', 'U'];

  /* ---------- Lógica pura (comprobable en Node) ---------- */
  var L = {
    // primera posición (desde la izquierda) en la que difieren dos números de igual longitud
    primeraDiferencia: function (a, b) { var x = String(a), y = String(b); for (var i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return i; return -1; },
    // primer par contiguo desordenado de una colocación, o null si está en orden creciente
    primerDesorden: function (arr) { for (var i = 0; i + 1 < arr.length; i++) if (arr[i] > arr[i + 1]) return [i, i + 1]; return null; },
    potencia: function (b, e) { var r = 1; for (var i = 0; i < e; i++) r *= b; return r; },
    // lote de 2^4 duplicado k veces = 2^(4+k) tejas en 2^k lotes
    tejas: function (lotes, porLote) { return lotes * porLote; },
    raizExacta: function (n) { var r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; },
    traza: function (a, b) { return a + b; },
    // orden de operaciones de «b^e + √r»: potencia y raíz antes que la suma
    trazaCorrecta: function (b, e, r) { return L.potencia(b, e) + Math.sqrt(r); },
    // comparación de una pasarela de lado l con una plataforma de n losas
    comparar: function (l, n) { var c = l * l; return c < n ? -1 : c > n ? 1 : 0; }
  };

  /* ---------- Utilidades de interfaz ---------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function boton(txt, fn, cls, extra) { var b = el('button', 'esc-b' + (cls ? ' ' + cls : ''), txt); b.type = 'button'; b.onclick = fn; if (extra) for (var k in extra) b.setAttribute(k, extra[k]); return b; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* Teclado numérico para Maestro (respuestas escritas) */
  function teclado(alOk, etiqueta) {
    var caja = el('div', 'esc-teclado'), out = el('output', 'esc-entrada'); out.setAttribute('aria-label', etiqueta || 'Tu respuesta'); out.setAttribute('aria-live', 'polite');
    caja.appendChild(out); var t = el('div', 'esc-teclas');
    ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '⌫'].forEach(function (k) { t.appendChild(boton(k, function () { if (k === '⌫') out.textContent = out.textContent.slice(0, -1); else if (out.textContent.length < 6) out.textContent += k; }, '', k === '⌫' ? { 'aria-label': 'Borrar' } : null)); });
    t.appendChild(boton('Comprobar ✔', function () { if (out.textContent) alOk(+out.textContent); }, 'ok'));
    caja.appendChild(t); caja.escribir = function (v) { out.textContent = String(v); alOk(v); };
    return caja;
  }

  /* Base común de las escenas */
  function base(ctx, cfg) {
    var E = {
      ctx: ctx, exp: ctx.dif === 'explorador', mae: ctx.dif === 'maestro', justificacion: 'no pedida', msg: null, ultimoMsg: null,
      pasos: cfg.pasos, instruccion: cfg.instruccion,
      mensaje: function (txt, tipo) { E.ultimoMsg = { txt: txt, tipo: tipo || 'info' }; if (E.msg) { E.msg.className = 'esc-msg ' + (tipo || 'info'); E.msg.innerHTML = txt; } },
      fallo: function (txt, opt) { E.mensaje('✘ ' + txt, 'mal'); ctx.error(txt.replace(/<[^>]+>/g, ''), opt); },
      bien: function (txt) { E.mensaje('✔ ' + txt, 'ok'); ctx.acierto(); },
      marco: function () {
        var r = ctx.raiz; r.innerHTML = ''; var cuerpo = el('div', 'esc'); r.appendChild(cuerpo);
        E.msg = el('p', 'esc-msg', ''); E.msg.setAttribute('role', 'status'); E.msg.setAttribute('aria-live', 'polite');
        if (E.ultimoMsg) { E.msg.className = 'esc-msg ' + E.ultimoMsg.tipo; E.msg.innerHTML = E.ultimoMsg.txt; }
        return cuerpo;
      },
      // paso de justificación: elegir el razonamiento (Maestro lo pide siempre; Explorador y Aventurero en las escenas de «explicar»)
      elegirRazon: function (cont, pregunta, correcta, malas, explicaciones, alAcertar) {
        if (E.justificacion === 'no pedida') E.justificacion = 'pedida';
        cont.appendChild(el('p', 'esc-preg', esc(pregunta)));
        var ops = barajar([correcta].concat(E.exp ? malas.slice(0, 2) : malas)), fila = el('div', 'esc-razones');
        ops.forEach(function (o) { fila.appendChild(boton(esc(o), function () { if (o === correcta) { E.justificacion = 'obtenida'; alAcertar(); } else E.fallo(explicaciones[o] || 'Ese razonamiento no explica lo que has visto. Vuelve a mirar la construcción.'); }, 'razon', { 'data-ok': o === correcta ? '1' : '0' })); });
        cont.appendChild(fila);
      },
      opciones: function (cont, lista, correcta, alElegir, cls) {
        var ops = barajar([correcta].concat(lista.filter(function (x) { return x !== correcta; }).slice(0, E.exp ? 2 : 3))), fila = el('div', 'esc-ops' + (cls ? ' ' + cls : ''));
        ops.forEach(function (o) { fila.appendChild(boton(esc(o), function () { alElegir(o); }, 'op', { 'data-ok': o === correcta ? '1' : '0' })); });
        cont.appendChild(fila);
        return fila;
      }
    };
    return E;
  }
  function pulsar(raiz, sel) { var b = raiz.querySelector(sel); if (b && !b.disabled) { b.click(); return true; } return false; }

  var ESCENAS = {};

  /* =====================================================================
     1-1 · El nombre entre dos renglones (aula): ordenar etiquetas en el armario
     ===================================================================== */
  ESCENAS['1-1'] = function (ctx) {
    var nums;
    if (ctx.variante) {
      var cab = ri(101, 989) * 1000, d = barajar([0, ri(1, 4), ri(5, 9)]), perms = barajar([[0, 1, 2], [1, 0, 2], [0, 2, 1], [2, 0, 1], [1, 2, 0], [2, 1, 0]]).slice(0, 3);
      nums = perms.map(function (p) { return cab + d[p[0]] * 100 + d[p[1]] * 10 + d[p[2]]; });
    } else nums = [472305, 472053, 472350];
    var orden = nums.slice().sort(function (a, b) { return a - b; });
    var E = base(ctx, { pasos: ctx.dif === 'maestro' ? 2 : 1, instruccion: 'Tres etiquetas de material y un armario con tres cajones. Coloca las etiquetas de menor a mayor: selecciona una etiqueta y después el cajón.' });
    var st = { pool: nums.slice(), huecos: [null, null, null], sel: null, columnas: E.exp, marca: -1, par: null, fase: 'ordenar' };

    function cifras(n, resaltar) {
      var s = String(n), h = '';
      for (var i = 0; i < s.length; i++) h += '<span class="d' + (i === st.marca && resaltar ? ' marca' : '') + '">' + s[i] + '</span>' + (i === 2 && !st.columnas ? ' ' : '');
      return '<span class="cifras' + (st.columnas ? ' col' : '') + '">' + h + '</span>';
    }
    E.pintar = function () {
      var c = E.marco();
      var arm = el('div', 'armario' + (st.fase !== 'ordenar' ? ' abierto' : ''));
      arm.appendChild(el('div', 'arm-tit', 'Armario del material'));
      if (st.columnas) { var cabc = el('div', 'arm-cab', ''); cabc.innerHTML = '<span></span>' + '<span class="cifras col">' + POS_CORTO.map(function (p) { return '<span class="d">' + p + '</span>'; }).join('') + '</span>'; arm.appendChild(cabc); }
      ['1.º · menor', '2.º', '3.º · mayor'].forEach(function (et, i) {
        var n = st.huecos[i], res = st.par && st.par.indexOf(i) >= 0;
        var b = boton('<small>' + et + '</small>' + (n != null ? cifras(n, res) : '<em>vacío</em>'), function () { colocar(i); }, 'cajon' + (res ? ' error' : ''), { 'data-hueco': i, 'aria-label': 'Cajón ' + (i + 1) + (n != null ? ': ' + miles(n) : ': vacío') });
        b.disabled = st.fase !== 'ordenar'; arm.appendChild(b);
      });
      if (st.fase !== 'ordenar') arm.appendChild(el('div', 'compas-dentro', '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 L8 36 M20 4 L32 36" stroke="#f2c14e" stroke-width="3" fill="none"/><circle cx="20" cy="5" r="3" fill="#f2c14e"/><path d="M12 24 Q20 30 28 24" stroke="#9fe2ff" stroke-width="2" fill="none"/></svg><span>El Compás de los Alarifes</span>'));
      c.appendChild(arm);
      if (st.fase === 'ordenar') {
        var pool = el('div', 'etiquetas'); pool.appendChild(el('span', 'rot', 'Etiquetas:'));
        st.pool.forEach(function (n) { pool.appendChild(boton(cifras(n), function () { st.sel = st.sel === n ? null : n; E.pintar(); }, 'etiqueta', { 'aria-pressed': String(st.sel === n), 'data-n': n, 'aria-label': 'Etiqueta ' + miles(n) })); });
        if (!st.pool.length) pool.appendChild(el('em', '', 'Todas colocadas.'));
        c.appendChild(pool);
        var acc = el('div', 'esc-acc');
        var chk = boton('Cerrar el armario y comprobar ✔', comprobar, 'principal', { 'data-accion': 'comprobar' }); chk.disabled = st.huecos.some(function (x) { return x == null; });
        acc.appendChild(chk);
        if (!E.exp) acc.appendChild(boton(st.columnas ? 'Quitar columnas' : 'Ver por columnas (CM DM UM C D U)', function () { st.columnas = !st.columnas; E.pintar(); }, 'sec'));
        c.appendChild(acc);
      } else if (st.fase === 'justificar') {
        var j = el('div', 'esc-just'); c.appendChild(j);
        var a = orden[0], b = orden[1], k = L.primeraDiferencia(a, b), da = String(a)[k], db = String(b)[k];
        var nombre = POS[k].replace('las ', '').replace(/^./, function (x) { return x.toUpperCase(); });
        E.elegirRazon(j, '¿Qué decide que ' + miles(a) + ' vaya antes que ' + miles(b) + '?',
          'La primera cifra distinta desde la izquierda: en ' + POS[k] + ', ' + da + ' < ' + db + '.',
          ['La última cifra: la que acaba en menos es menor.', 'El que tiene más ceros es menor.', 'La primera cifra: las dos empiezan por ' + String(a)[0] + '.'],
          { 'La última cifra: la que acaba en menos es menor.': 'Las unidades solo deciden si todas las cifras anteriores son iguales.', 'El que tiene más ceros es menor.': 'Contar ceros no sirve: importa dónde están. ' + nombre + ' deciden aquí.', ['La primera cifra: las dos empiezan por ' + String(a)[0] + '.']: 'Si la primera cifra coincide, se pasa a la siguiente hasta encontrar una distinta.' },
          function () { st.fase = 'fin'; E.bien('Justificación anotada en el cuaderno.'); E.pintar(); });
      } else {
        var f = el('div', 'esc-acc'); f.appendChild(boton('Coger el Compás ▶', function () { ctx.fin(); }, 'principal', { 'data-accion': 'fin' })); c.appendChild(f);
      }
      c.appendChild(E.msg);
    };
    function colocar(i) {
      if (st.fase !== 'ordenar') return;
      if (st.sel == null) { if (st.huecos[i] != null) { st.pool.push(st.huecos[i]); st.huecos[i] = null; st.par = null; } return E.pintar(); }
      if (st.huecos[i] != null) st.pool.push(st.huecos[i]);
      st.pool = st.pool.filter(function (x) { return x !== st.sel; }); st.huecos[i] = st.sel; st.sel = null; st.par = null; E.pintar();
    }
    function comprobar() {
      if (st.huecos.some(function (x) { return x == null; })) return E.mensaje('Faltan cajones por llenar.', 'info');
      var par = L.primerDesorden(st.huecos);
      if (par) {
        var a = st.huecos[par[0]], b = st.huecos[par[1]], k = L.primeraDiferencia(a, b);
        st.marca = k; st.par = par; st.columnas = true;
        E.pintar();
        return E.fallo('El cajón no cierra. ' + miles(a) + ' y ' + miles(b) + ' coinciden hasta ' + POS[k - 1] + '; en <b>' + POS[k] + '</b> hay ' + String(a)[k] + ' y ' + String(b)[k] + '. Como ' + String(a)[k] + ' > ' + String(b)[k] + ', ' + miles(b) + ' va antes.', { sinDano: true });
      }
      st.fase = E.mae ? 'justificar' : 'fin'; st.par = null; st.marca = -1;
      ctx.sonido('cofre');
      E.bien(miles(orden[0]) + ' < ' + miles(orden[1]) + ' < ' + miles(orden[2]) + '. Los cajones encajan y el armario se abre.');
      E.pintar();
    }
    E.pista = function () { return st.fase === 'justificar' ? 'Busca, de izquierda a derecha, la primera columna en la que las cifras no coinciden.' : 'Compara cifra a cifra desde la izquierda. Las tres empiezan igual: mira la primera cifra en la que se diferencian.'; };
    E.paso = function () {
      var r = ctx.raiz;
      if (st.fase === 'ordenar') {
        for (var i = 0; i < 3; i++) if (st.huecos[i] !== orden[i]) {
          if (st.huecos[i] != null) { st.sel = null; return pulsar(r, '[data-hueco="' + i + '"]'); }
          var j = st.huecos.indexOf(orden[i]); if (j >= 0) { st.sel = null; return pulsar(r, '[data-hueco="' + j + '"]'); }
          if (st.sel !== orden[i]) return pulsar(r, '[data-n="' + orden[i] + '"]');
          return pulsar(r, '[data-hueco="' + i + '"]');
        }
        return pulsar(r, '[data-accion=comprobar]');
      }
      if (st.fase === 'justificar') return pulsar(r, '.razon[data-ok="1"]');
      return pulsar(r, '[data-accion=fin]');
    };
    E.datos = { nums: nums, orden: orden };
    return E;
  };

  /* =====================================================================
     1-2 · La Máscara de la Carrera: abrir agrupaciones (n³)
     ===================================================================== */
  ESCENAS['1-2'] = function (ctx) {
    var n = ctx.variante ? [3, 5][ri(0, 1)] : 4, total = n * n * n;
    var E = base(ctx, { pasos: ctx.dif === 'maestro' ? 4 : 3, instruccion: n + ' cestas, cada una con ' + n + ' bandejas de ' + n + ' entornaos. Abre las agrupaciones para comprobar cuántos lleva la Máscara.' });
    var st = { orden: E.exp ? ['abrir', 'predecir', 'contar'] : ['predecir', 'abrir', 'contar'], i: 0, cesta: null, bandeja: null, falta: false };
    if (E.mae) st.orden.push('justificar');
    function fase() { return st.orden[st.i] || 'fin'; }
    function avanzar(txt) { st.i++; E.bien(txt); E.pintar(); }
    var EXPR = n + sup(3), MALAS = [n + sup(2), '3' + sup(n), n + ' · 3'];

    E.pintar = function () {
      var c = E.marco(), f = fase();
      c.appendChild(el('p', 'esc-fase', { abrir: 'Abre una cesta y una bandeja: comprueba cada nivel de agrupación.', predecir: 'Predice: ¿qué potencia describe las tres agrupaciones?', contar: '¿Cuántos entornaos lleva en total?', justificar: 'Explica la potencia.', fin: 'La Máscara baja la cesta.' }[f]));
      // cestas
      var fila = el('div', 'cestas' + (st.falta ? ' falta' : ''));
      for (var i = 0; i < n; i++) (function (i) {
        var abierta = st.cesta === i, b = boton('<span class="ico-cesta" aria-hidden="true"></span><small>Cesta ' + (i + 1) + '</small>', function () { st.cesta = i; st.bandeja = null; E.pintar(); comprobarDemo(); }, 'cesta' + (abierta ? ' abierta' : ''), { 'data-cesta': i, 'aria-pressed': String(abierta) });
        fila.appendChild(b);
      })(i);
      c.appendChild(fila);
      if (st.cesta != null) {
        var bj = el('div', 'bandejas'); bj.appendChild(el('span', 'rot', 'Cesta ' + (st.cesta + 1) + ':'));
        for (var k = 0; k < n; k++) (function (k) {
          var ab = st.bandeja === k, b = boton(ab ? Array(n + 1).join('<i class="entornao" aria-hidden="true"></i>') + '<small>' + n + ' entornaos</small>' : '<small>Bandeja ' + (k + 1) + '</small>', function () { st.bandeja = k; E.pintar(); comprobarDemo(); }, 'bandeja' + (ab ? ' abierta' : ''), { 'data-bandeja': k, 'aria-pressed': String(ab) });
          bj.appendChild(b);
        })(k);
        c.appendChild(bj);
      }
      // escalera de niveles (apoyo visual: se completa según se abre)
      var esc2 = el('ol', 'niveles');
      if (st.bandeja != null || E.exp) esc2.appendChild(el('li', st.bandeja != null ? 'on' : '', '1 bandeja = ' + n + ' entornaos'));
      if ((st.cesta != null && st.bandeja != null) || E.exp) esc2.appendChild(el('li', st.cesta != null && st.bandeja != null ? 'on' : '', '1 cesta = ' + n + ' bandejas = ' + n + ' · ' + n + ' = ' + n * n + ' = ' + n + sup(2)));
      if (fase() === 'justificar' || fase() === 'fin') esc2.appendChild(el('li', 'on', n + ' cestas = ' + n + ' · ' + n * n + ' = ' + total + ' = ' + EXPR));
      else if (st.falta || E.exp) esc2.appendChild(el('li', 'falta', n + ' cestas = ' + n + ' · ' + n * n + ' = ?'));
      c.appendChild(esc2);
      var zona = el('div', 'esc-zona'); c.appendChild(zona);
      if (f === 'predecir') E.opciones(zona, MALAS, EXPR, elegirExpr);
      else if (f === 'contar') {
        if (E.mae) zona.appendChild(teclado(contar, 'Total de entornaos'));
        else E.opciones(zona, [String(n * n), String(3 * n), String(n * n * 3)], String(total), function (o) { contar(+o); });
      } else if (f === 'justificar') {
        E.elegirRazon(zona, '¿Por qué el exponente es 3?', 'Hay tres niveles de agrupación de ' + n + ': entornaos en bandejas, bandejas en cestas y ' + n + ' cestas.',
          ['Porque hay tres cosas que sumar.', 'Porque ' + n + ' · 3 = ' + 3 * n + '.', 'Porque la Máscara lleva tres cestas.'],
          { 'Porque hay tres cosas que sumar.': 'No se suma: cada nivel multiplica por ' + n + '.', ['Porque ' + n + ' · 3 = ' + 3 * n + '.']: n + ' · 3 suma tres veces ' + n + '; la potencia multiplica ' + n + ' por sí mismo tres veces.', 'Porque la Máscara lleva tres cestas.': 'Lleva ' + n + ' cestas. El 3 cuenta los niveles, no las cestas.' },
          function () { avanzar('Tres niveles, tres factores ' + n + ': ' + EXPR + '.'); });
      } else if (f === 'fin') zona.appendChild(boton('Ver qué hace la Máscara ▶', function () { ctx.fin(); }, 'principal', { 'data-accion': 'fin' }));
      c.appendChild(E.msg);
    };
    function comprobarDemo() {
      if (fase() === 'abrir' && st.cesta != null && st.bandeja != null) avanzar('Cada bandeja tiene ' + n + ', cada cesta ' + n + ' · ' + n + ' = ' + n * n + '. Hay un nivel más: las ' + n + ' cestas.');
    }
    function elegirExpr(o) {
      if (o === EXPR) { st.falta = false; return avanzar(EXPR + ' = ' + n + ' · ' + n + ' · ' + n + ': un factor por cada nivel.' + (fase() === 'abrir' ? ' Ahora demuéstralo abriendo una cesta y una bandeja.' : '')); }
      if (o === n + sup(2)) { st.cesta = 0; st.bandeja = 0; st.falta = true; E.pintar(); return E.fallo(n + sup(2) + ' = ' + n * n + ' es lo que cabe en <b>una</b> cesta. Falta el nivel de las ' + n + ' cestas.'); }
      if (o === '3' + sup(n)) return E.fallo('3' + sup(n) + ' repite el 3. La base es lo que se repite en cada nivel (' + n + ') y el exponente cuenta los niveles (3).');
      E.fallo(n + ' · 3 = ' + n + ' + ' + n + ' + ' + n + ' = ' + 3 * n + '. Aquí cada nivel multiplica por ' + n + ', no suma.');
    }
    function contar(v) {
      if (v === total) return avanzar(n + ' · ' + n + ' · ' + n + ' = ' + total + ' entornaos.');
      st.falta = true; E.pintar();
      E.fallo(v === n * n ? n * n + ' es una sola cesta. Multiplica por las ' + n + ' cestas.' : 'Sigue la escalera: ' + n + ' por bandeja, ' + n * n + ' por cesta… ¿y en las ' + n + ' cestas?');
    }
    E.pista = function () { var f = fase(); return f === 'predecir' ? 'Cuenta los niveles de agrupación: bandejas, cestas y el grupo de cestas. Cada nivel es un factor ' + n + '.' : f === 'abrir' ? 'Pulsa una cesta y, dentro, una bandeja.' : f === 'contar' ? n + ' · ' + n + ' = ' + n * n + '; ahora multiplica por ' + n + '.' : 'Piensa en cuántas veces se multiplica por ' + n + '.'; };
    E.paso = function () {
      var r = ctx.raiz, f = fase();
      if (f === 'abrir') return st.cesta == null ? pulsar(r, '[data-cesta="0"]') : pulsar(r, '[data-bandeja="0"]');
      if (f === 'predecir' || f === 'contar' && !E.mae) return pulsar(r, '.op[data-ok="1"]');
      if (f === 'contar') { r.querySelector('.esc-teclado').escribir(total); return true; }
      if (f === 'justificar') return pulsar(r, '.razon[data-ok="1"]');
      return pulsar(r, '[data-accion=fin]');
    };
    E.datos = { n: n, total: total };
    return E;
  };

  /* =====================================================================
     1-3 · El dibujo del tejado: lotes de 2⁴ duplicados hasta 2³ lotes
     ===================================================================== */
  ESCENAS['1-3'] = function (ctx) {
    var eL = ctx.variante ? ri(2, 3) : 4, eN = ctx.variante ? ri(2, 3) : 3, porLote = Math.pow(2, eL), maxLotes = Math.pow(2, eN), total = porLote * maxLotes;
    var cols = 16, filas = total / cols;
    var E = base(ctx, { pasos: (ctx.dif === 'maestro' ? 4 : 3) + (ctx.dif === 'explorador' ? 0 : 1), instruccion: 'Las tejas llegan en lotes de 2' + sup(eL) + ' = ' + porLote + ' y el tejado admite 2' + sup(eN) + ' lotes. Coloca un lote y duplica el dibujo hasta cubrirlo.' });
    var st = { lotes: 0, orden: ['lote'].concat(E.exp ? [] : ['predecir'], ['duplicar', 'expresion'], E.mae ? ['justificar'] : []), i: 0, rebosa: false };
    function fase() { return st.orden[st.i] || 'fin'; }
    function avanzar(txt) { st.i++; E.bien(txt); E.pintar(); }
    var dobles = function () { return Math.round(Math.log2(Math.max(1, st.lotes))); };

    E.pintar = function () {
      var c = E.marco(), f = fase();
      c.appendChild(el('p', 'esc-fase', { lote: 'Coloca el primer lote de tejas.', predecir: 'Antes de duplicar: ¿cuántas veces hay que duplicar el dibujo para tener 2' + sup(eN) + ' lotes?', duplicar: 'Duplica el dibujo. Cada duplicación añade un factor 2.', expresion: '¿Qué potencia da el total de tejas?', justificar: 'Explica la regla.', fin: 'El tejado está reparado.' }[f]));
      // tejado: cuadrícula con escala visible (cada lote es un bloque)
      var w = 4, hBloque = porLote / w, porFila = cols / w, sobran = Math.max(0, st.lotes - maxLotes);
      var filasVis = filas + (sobran ? Math.ceil(sobran * porLote / cols) : 0);
      var svg = '<svg class="tejado" viewBox="0 0 ' + (cols * 10 + 2) + ' ' + (filasVis * 10 + 14) + '" role="img" aria-label="Tejado: ' + Math.min(st.lotes, maxLotes) * porLote + ' de ' + total + ' tejas colocadas' + (sobran ? ', ' + sobran * porLote + ' fuera del tejado' : '') + '">';
      svg += '<path d="M1 12 L' + (cols * 5 + 1) + ' 1 L' + (cols * 10 + 1) + ' 12" stroke="#8a5a36" stroke-width="2" fill="none"/>';
      for (var j = 0; j < filasVis; j++) for (var i = 0; i < cols; i++) {
        var lote = Math.floor(j / hBloque) * porFila + Math.floor(i / w), dentro = j < filas;
        var col = lote < st.lotes ? (dentro ? (lote % 2 ? '#c0623a' : '#d8784a') : '#e0303a') : (dentro ? '#3a2a30' : 'none');
        if (col !== 'none') svg += '<rect x="' + (1 + i * 10) + '" y="' + (13 + j * 10) + '" width="9" height="9" fill="' + col + '"/>';
      }
      for (var k = 0; k < Math.min(st.lotes, maxLotes) && (E.exp || f !== 'duplicar' || true); k++) { var lx = (k % porFila) * w * 10 + 1, ly = 13 + Math.floor(k / porFila) * hBloque * 10; svg += '<rect x="' + lx + '" y="' + ly + '" width="' + (w * 10 - 1) + '" height="' + (hBloque * 10 - 1) + '" fill="none" stroke="#fbf0d6" stroke-width="1"/>' + (E.exp || st.lotes <= 2 ? '<text x="' + (lx + w * 5) + '" y="' + (ly + hBloque * 5 + 3) + '" font-size="8" fill="#fff" text-anchor="middle">2' + sup(eL) + '</text>' : ''); }
      c.appendChild(el('div', 'tejado-caja', svg + '</svg>'));
      var cuenta = el('p', 'esc-cuenta', st.lotes ? 'Lotes: ' + st.lotes + ' = 2' + sup(dobles()) + ' · Tejas: ' + st.lotes + ' · ' + porLote + ' = <b>' + st.lotes * porLote + '</b> = 2' + sup(eL + dobles()) + (E.exp ? ' (faltan ' + Math.max(0, maxLotes - st.lotes) + ' lotes)' : '') : 'Tejado vacío: ' + total + ' huecos.');
      c.appendChild(cuenta);
      var zona = el('div', 'esc-zona'); c.appendChild(zona);
      if (f === 'lote') zona.appendChild(boton('Colocar un lote de 2' + sup(eL) + ' = ' + porLote + ' tejas', function () { st.lotes = 1; ctx.sonido('paso'); avanzar('Un lote: 2' + sup(eL) + ' tejas.'); }, 'principal', { 'data-accion': 'lote' }));
      else if (f === 'predecir') E.opciones(zona, [String(maxLotes), String(eN + 1), String(eN + eL)], String(eN), function (o) { if (+o === eN) avanzar('Cada duplicación dobla los lotes: 1 → 2 → 4' + (eN > 2 ? ' → 8' : '') + '. ' + eN + ' duplicaciones = 2' + sup(eN) + ' lotes.'); else E.fallo(+o === maxLotes ? maxLotes + ' es el número de lotes, no de duplicaciones: 1 → 2 → 4' + (eN > 2 ? ' → 8' : '') + ' son ' + eN + ' pasos.' : 'Duplicar una vez da 2 lotes, dos veces 4' + (eN > 2 ? ', tres veces 8' : '') + '. Cuenta los pasos hasta 2' + sup(eN) + '.', { sinDano: true }); });
      else if (f === 'duplicar') {
        var d = boton('Duplicar el dibujo (× 2)', duplicar, 'principal', { 'data-accion': 'duplicar' }); d.disabled = st.rebosa; zona.appendChild(d);
        var u = boton('Deshacer', function () { if (st.lotes > 1) { st.lotes /= 2; st.rebosa = st.lotes > maxLotes; E.mensaje('Deshecho: ' + st.lotes + ' lotes.', 'info'); E.pintar(); } }, 'sec', { 'data-accion': 'deshacer' }); u.disabled = st.lotes <= 1; zona.appendChild(u);
        zona.appendChild(boton('Tejado terminado ✔', terminar, 'sec', { 'data-accion': 'terminar' }));
      } else if (f === 'expresion') E.opciones(zona, ['2' + sup(eL * eN), '4' + sup(eL + eN), '2' + sup(eL + eN + 1)], '2' + sup(eL + eN), function (o) {
        if (o === '2' + sup(eL + eN)) return avanzar('2' + sup(eN) + ' · 2' + sup(eL) + ' = 2' + sup(eN + eL) + ' = ' + total + ' tejas.');
        E.fallo(o === '2' + sup(eL * eN) ? 'Multiplicar los exponentes daría 2' + sup(eL * eN) + ', muchísimas más tejas. Has duplicado ' + eN + ' veces un lote de 2' + sup(eL) + ': los exponentes se suman.' : o.charAt(0) === '4' ? 'La base sigue siendo 2: cada paso duplica, no cuadruplica.' : 'Cuenta en el tejado: ' + total + ' = 2' + sup(eL + eN) + ', no el doble.', { sinDano: true });
      });
      else if (f === 'justificar') E.elegirRazon(zona, '¿Por qué 2' + sup(eN) + ' · 2' + sup(eL) + ' = 2' + sup(eN + eL) + '?', 'Al multiplicar potencias de la misma base se suman los exponentes: son ' + eN + ' + ' + eL + ' factores 2 seguidos.',
        ['Se multiplican los exponentes: ' + eN + ' · ' + eL + ' = ' + eN * eL + '.', 'Se suman las bases: 2 + 2 = 4.', 'Se multiplican las bases y los exponentes.'],
        {}, function () { avanzar('Regla anotada: misma base, se suman los exponentes.'); });
      else zona.appendChild(boton('Subir al tejado ▶', function () { ctx.fin(); }, 'principal', { 'data-accion': 'fin' }));
      c.appendChild(E.msg);
    };
    function duplicar() {
      if (st.lotes < 1) return;
      st.lotes *= 2; ctx.sonido('paso');
      if (st.lotes > maxLotes) { st.rebosa = true; E.pintar(); return E.fallo('2' + sup(eL + dobles()) + ' = ' + st.lotes * porLote + ' tejas: sobran ' + (st.lotes - maxLotes) * porLote + ' fuera del tejado. Deshaz el último paso.', { sinDano: true }); }
      E.mensaje('Duplicado: ' + st.lotes + ' lotes = 2' + sup(dobles()) + ', ' + st.lotes * porLote + ' tejas = 2' + sup(eL + dobles()) + '.', 'info'); E.pintar();
    }
    function terminar() {
      if (st.lotes === maxLotes) return avanzar('El tejado está completo con ' + total + ' tejas.');
      E.fallo(st.lotes < maxLotes ? 'Quedan ' + (maxLotes - st.lotes) * porLote + ' huecos sin teja.' : 'Hay tejas fuera del tejado: deshaz un paso.', { sinDano: true });
    }
    E.pista = function () { var f = fase(); return f === 'duplicar' ? 'Duplica hasta que el número de lotes sea 2' + sup(eN) + ' = ' + maxLotes + '.' : f === 'predecir' ? '1 lote → 2 → 4 → 8: cuenta las flechas.' : 'Un lote es 2' + sup(eL) + '; cada duplicación añade un 2 al producto.'; };
    E.paso = function () {
      var r = ctx.raiz, f = fase();
      if (f === 'lote') return pulsar(r, '[data-accion=lote]');
      if (f === 'duplicar') return st.lotes < maxLotes ? pulsar(r, '[data-accion=duplicar]') : st.lotes > maxLotes ? pulsar(r, '[data-accion=deshacer]') : pulsar(r, '[data-accion=terminar]');
      if (f === 'predecir' || f === 'expresion') return pulsar(r, '.op[data-ok="1"]');
      if (f === 'justificar') return pulsar(r, '.razon[data-ok="1"]');
      return pulsar(r, '[data-accion=fin]');
    };
    E.datos = { porLote: porLote, maxLotes: maxLotes, total: total };
    return E;
  };

  /* =====================================================================
     1-4 · La Sombra de la Fuente de la Reina: tender pasarelas cuadradas
     ===================================================================== */
  ESCENAS['1-4'] = function (ctx) {
    var plats = ctx.variante ? barajar([49, 64, 100, 121, 169, 196]).slice(0, 2) : [144, 81];
    var E = base(ctx, { pasos: ctx.dif === 'maestro' ? 3 : 2, instruccion: 'La Sombra señala dos plataformas cuadradas. Ajusta el lado de la pasarela y tiéndela: debe cubrir exactamente las losas.' });
    var st = { k: 0, lado: E.mae ? null : 10, intentos: [[], []], fase: 'medir', tendida: [false, false] };
    function N() { return plats[st.k]; }

    E.pintar = function () {
      var c = E.marco(), n = N(), raiz = L.raizExacta(n);
      if (st.fase === 'medir') {
        c.appendChild(el('p', 'esc-fase', 'Plataforma ' + (st.k + 1) + ' de 2: un cuadrado de <b>' + n + ' losas</b>' + (st.k === 1 ? '. Adapta el paso a esta otra plataforma.' : '.')));
        var l = st.lado, M = 15, cel = 10, svg = '<svg class="plataforma" viewBox="0 0 ' + (M * cel + 2) + ' ' + (M * cel + 2) + '" role="img" aria-label="' + (l ? 'Pasarela de ' + l + ' por ' + l : 'Pasarela sin medir') + '"><rect width="100%" height="100%" fill="#1d3a4a"/>';
        for (var w = 0; w < 6; w++) svg += '<path d="M0 ' + (12 + w * 25) + ' q20 -5 40 0 t40 0 t40 0 t40 0" stroke="#3a6a80" fill="none"/>';
        if (E.exp) svg += '<rect x="1" y="1" width="' + raiz * cel + '" height="' + raiz * cel + '" fill="none" stroke="#9fe2ff" stroke-dasharray="3 2" stroke-width="1.5"/>';
        if (l && (!E.mae || st.intentos[st.k].length)) for (var j = 0; j < l; j++) for (var i = 0; i < l; i++) svg += '<rect x="' + (1 + i * cel) + '" y="' + (1 + j * cel) + '" width="' + (cel - 1) + '" height="' + (cel - 1) + '" fill="' + (st.tendida[st.k] ? '#d8c08a' : '#a88a5a') + '" opacity=".9"/>';
        svg += '</svg>';
        c.appendChild(el('div', 'plataforma-caja', svg));
        var ctr = el('div', 'esc-zona');
        if (E.mae) {
          ctr.appendChild(el('p', 'esc-preg', 'Escribe el lado de la pasarela (sin probar antes en el tablero):'));
          ctr.appendChild(teclado(function (v) { st.lado = v; tender(); }, 'Lado de la pasarela'));
        } else {
          var fila = el('div', 'lado');
          fila.appendChild(boton('− lado', function () { if (st.lado > 1) { st.lado--; E.pintar(); } }, 'sec', { 'data-accion': 'menos', 'aria-label': 'Reducir el lado' }));
          fila.appendChild(el('output', 'lado-val', 'Lado: <b>' + st.lado + '</b>' + (E.exp ? ' · ' + st.lado + sup(2) + ' = ' + st.lado * st.lado + ' losas' : '')));
          fila.appendChild(boton('+ lado', function () { if (st.lado < 15) { st.lado++; E.pintar(); } }, 'sec', { 'data-accion': 'mas', 'aria-label': 'Aumentar el lado' }));
          ctr.appendChild(fila);
          ctr.appendChild(boton('Tender la pasarela', tender, 'principal', { 'data-accion': 'tender' }));
        }
        c.appendChild(ctr);
      } else if (st.fase === 'justificar') {
        var j2 = el('div', 'esc-zona'); c.appendChild(j2);
        E.elegirRazon(j2, '¿Por qué el lado de la plataforma de ' + plats[0] + ' losas es ' + L.raizExacta(plats[0]) + '?', 'Porque ' + L.raizExacta(plats[0]) + ' · ' + L.raizExacta(plats[0]) + ' = ' + plats[0] + ': el lado es la raíz cuadrada del número de losas.',
          ['Porque ' + plats[0] + ' : 2 = ' + plats[0] / 2 + ' y se reparte en dos lados.', 'Porque es el número que más se acerca sumando las cifras.', 'Porque ' + L.raizExacta(plats[0]) + ' + ' + L.raizExacta(plats[0]) + ' da el borde.'],
          {}, function () { st.fase = 'fin'; E.bien('√' + plats[0] + ' = ' + L.raizExacta(plats[0]) + ' y √' + plats[1] + ' = ' + L.raizExacta(plats[1]) + '.'); E.pintar(); });
      } else c.appendChild(el('div', 'esc-zona')).appendChild(boton('Cruzar las pasarelas ▶', function () { ctx.fin(); }, 'principal', { 'data-accion': 'fin' }));
      // tablero de comparación (se conserva al reintentar)
      var hist = st.intentos[0].concat(st.intentos[1]);
      if (hist.length || E.exp) {
        var t = '<table class="comparar"><caption>Tablero de comparación</caption><tr><th>Lado</th><th>Losas</th><th>Plataforma</th></tr>';
        var filasT = hist.length ? hist : [[raiz - 1, n], [raiz, n], [raiz + 1, n]].map(function (x) { return { l: x[0], n: x[1], ver: E.exp }; });
        filasT.forEach(function (h) { var cmp = L.comparar(h.l, h.n); t += '<tr class="' + (cmp === 0 ? 'ok' : '') + '"><td>' + h.l + sup(2) + '</td><td>' + h.l * h.l + '</td><td>' + h.n + ' → ' + (cmp < 0 ? 'corta' : cmp > 0 ? 'no cabe' : 'exacta') + '</td></tr>'; });
        c.appendChild(el('div', 'comparar-caja', t + '</table>'));
      }
      c.appendChild(E.msg);
    };
    function tender() {
      var n = N(), l = st.lado, cmp = L.comparar(l, n);
      st.intentos[st.k].push({ l: l, n: n });
      if (cmp === 0) {
        st.tendida[st.k] = true; ctx.sonido('cofre');
        if (st.k === 0) { st.k = 1; st.lado = E.mae ? null : 10; E.bien(l + sup(2) + ' = ' + n + ': la pasarela encaja. La Sombra retrocede.'); }
        else { st.fase = E.mae ? 'justificar' : 'fin'; E.bien(l + sup(2) + ' = ' + n + ': las dos pasarelas se alinean.'); }
        return E.pintar();
      }
      E.pintar();
      E.fallo(l + sup(2) + ' = ' + l * l + (cmp < 0 ? ' < ' + n + ': la pasarela se queda corta (faltan ' + (n - l * l) + ' losas).' : ' > ' + n + ': sobran ' + (l * l - n) + ' losas y la pasarela no cabe.'));
    }
    E.pista = function () { var r = L.raizExacta(N()); return st.fase === 'justificar' ? 'Relaciona el área de un cuadrado con su lado.' : 'Busca un número que multiplicado por sí mismo dé ' + N() + '. Prueba con ' + (r - 1) + sup(2) + ' y ' + (r + 1) + sup(2) + '.'; };
    E.paso = function () {
      var r = ctx.raiz;
      if (st.fase === 'medir') {
        var objetivo = L.raizExacta(N());
        if (E.mae) { r.querySelector('.esc-teclado').escribir(objetivo); return true; }
        if (st.lado < objetivo) return pulsar(r, '[data-accion=mas]'); if (st.lado > objetivo) return pulsar(r, '[data-accion=menos]');
        return pulsar(r, '[data-accion=tender]');
      }
      if (st.fase === 'justificar') return pulsar(r, '.razon[data-ok="1"]');
      return pulsar(r, '[data-accion=fin]');
    };
    E.datos = { plats: plats };
    return E;
  };

  /* =====================================================================
     1-5 · Alonso en la Monclova: clasificar, montar la traza y explicar
     ===================================================================== */
  ESCENAS['1-5'] = function (ctx) {
    var v = ctx.variante, b = v ? 2 : 3, e = 3, r = v ? 49 : 81, A = Math.pow(b, e), B = Math.sqrt(r), T = A + B;
    var tb = v ? 3 : 2, te = v ? 3 : 4, tr = v ? 16 : 25, TT = Math.pow(tb, te) + Math.sqrt(tr); // transferencia (Maestro)
    var ITEMS = [
      { id: 'a', t: 'Loseta del suelo: 3' + sup(2) + ' piezas', k: 'S', por: '3² = 3 · 3: dos medidas, largo y ancho.' },
      { id: 'b', t: 'Bloque de la bóveda: 3' + sup(3) + ' ladrillos', k: 'V', por: '3³ = 3 · 3 · 3: largo, ancho y alto.' },
      { id: 'c', t: 'Patio de 5 × 5 losas', k: 'S', por: '5 × 5 tiene dos medidas: es una superficie.' },
      { id: 'd', t: 'Sillar de 2 × 2 × 2 piedras', k: 'V', por: 'Tres medidas iguales: un cubo.' },
      { id: 'e', t: 'Huella del arco: 4' + sup(2) + ' teselas', k: 'S', por: 'Exponente 2: un cuadrado.' },
      { id: 'f', t: 'Aljibe de 4' + sup(3) + ' cántaros', k: 'V', por: 'Exponente 3: un volumen cúbico.' }
    ];
    var E = base(ctx, { pasos: ctx.dif === 'maestro' ? 4 : 3, instruccion: 'Alonso coloca la plomada ante el arco. Tres pruebas: distinguir las huellas, montar la traza y explicar por qué casa con el muro.' });
    var items = E.exp ? ITEMS.slice(0, 4) : ITEMS;
    var st = { fase: 1, sel: null, cajas: { S: [], V: [] }, a: null, b2: null, marca: null, sub: 'marca' };
    var MARCAS = [2 * b + B, T, b * b + r, A + r].filter(function (x, i, arr) { return arr.indexOf(x) === i; }).sort(function (x, y) { return x - y; });
    var POR_MARCA = {}; POR_MARCA[2 * b + B] = 'Sale si calculas ' + b + sup(3) + ' como ' + b + ' · 3 o ' + b + ' + ' + b + '.'; POR_MARCA[b * b + r] = 'Sale con ' + b + sup(2) + ' en vez de ' + b + sup(3) + ' y sin hacer la raíz.'; POR_MARCA[A + r] = 'Sale si no calculas la raíz: ' + A + ' + ' + r + '.';

    E.pintar = function () {
      var c = E.marco();
      c.appendChild(el('p', 'esc-fase', ['', 'Fase 1 · Descubrir: separa en el plano las huellas cuadradas de los volúmenes cúbicos.', 'Fase 2 · Resolver: monta la traza de referencia ' + b + sup(e) + ' + √' + r + '.', 'Fase 3 · Explicar: comprueba qué marca del muro coincide con la traza y por qué.', 'La dovela encaja.'][st.fase]));
      var zona = el('div', 'esc-zona'); c.appendChild(zona);
      if (st.fase === 1) {
        var pool = el('div', 'etiquetas'); pool.appendChild(el('span', 'rot', 'Medidas del plano:'));
        items.forEach(function (it) { if (st.cajas.S.indexOf(it) >= 0 || st.cajas.V.indexOf(it) >= 0) return; pool.appendChild(boton(esc(it.t), function () { st.sel = st.sel === it ? null : it; E.pintar(); }, 'etiqueta', { 'aria-pressed': String(st.sel === it), 'data-item': it.id })); });
        zona.appendChild(pool);
        var cajas = el('div', 'cajas2');
        [['S', '▢ Superficie cuadrada', 'lado × lado · exponente 2'], ['V', '▣ Volumen cúbico', 'lado × lado × lado · exponente 3']].forEach(function (k) {
          var bx = boton('<b>' + k[1] + '</b>' + (E.exp ? '<small>' + k[2] + '</small>' : '') + '<ul>' + st.cajas[k[0]].map(function (it) { return '<li>' + esc(it.t) + '</li>'; }).join('') + '</ul>', function () { clasificar(k[0]); }, 'caja-clas', { 'data-caja': k[0] });
          cajas.appendChild(bx);
        });
        zona.appendChild(cajas);
      } else if (st.fase === 2) {
        zona.appendChild(regla(st.a, st.b2, false));
        var slots = el('div', 'slots');
        [['a', b + sup(e), st.a, [A, b * e, b * b]], ['b', '√' + r, st.b2, [B, r, r / 2]]].forEach(function (s) {
          var caja = el('div', 'slot' + (s[2] != null ? ' ok' : ''));
          caja.appendChild(el('b', '', s[1] + ' = ' + (s[2] != null ? s[2] : '?')));
          if (s[2] == null) {
            if (E.mae) caja.appendChild(teclado(function (val) { pieza(s[0], val); }, 'Longitud de ' + s[1]));
            else { var ops = barajar(s[3]); ops.forEach(function (o) { caja.appendChild(boton('Pieza de ' + o, function () { pieza(s[0], o); }, 'pieza', { 'data-slot': s[0], 'data-ok': o === s[3][0] ? '1' : '0' })); }); }
          }
          slots.appendChild(caja);
        });
        zona.appendChild(slots);
      } else if (st.fase === 3) {
        zona.appendChild(regla(A, B, true));
        if (st.sub === 'marca') {
          zona.appendChild(el('p', 'esc-preg', '¿Qué marca del muro coincide con el final de la traza?'));
          var fila = el('div', 'esc-ops');
          MARCAS.forEach(function (m) { fila.appendChild(boton('Marca ' + m, function () { if (m === T) { st.sub = 'razon'; E.mensaje('✔ La traza termina en ' + T + ': esa es la marca.', 'ok'); E.pintar(); } else E.fallo(POR_MARCA[m] || 'Esa marca no coincide con la traza.'); }, 'op', { 'data-ok': m === T ? '1' : '0' })); });
          zona.appendChild(fila);
        } else if (st.sub === 'razon') {
          E.elegirRazon(zona, '¿Por qué hay que calcular primero la potencia y la raíz?', 'Las potencias y raíces se resuelven antes que las sumas: ' + A + ' + ' + B + ' = ' + T + '.',
            ['Se opera de izquierda a derecha: ' + b + ' + ' + r + ' y después se eleva.', 'Primero la suma ' + b + sup(e) + ' + ' + r + ' y después la raíz de todo.', 'Da igual el orden: siempre sale ' + T + '.'],
            { ['Primero la suma ' + b + sup(e) + ' + ' + r + ' y después la raíz de todo.']: 'La raíz solo afecta a ' + r + '. Si la haces al final, la traza mide √' + (A + r) + ', que no casa con ninguna marca.', ['Da igual el orden: siempre sale ' + T + '.']: 'Prueba otro orden: ' + A + ' + ' + r + ' = ' + (A + r) + ', una marca distinta.' },
            function () { if (E.mae) { st.sub = 'transferir'; E.bien('Orden justificado: potencias y raíces, luego la suma.'); E.pintar(); } else { st.fase = 4; E.bien('Potencias y raíces primero; después, la suma.'); E.pintar(); } });
        } else {
          zona.appendChild(el('p', 'esc-preg', 'Adapta la traza a otra escala de piezas: ¿cuánto mide ' + tb + sup(te) + ' + √' + tr + '?'));
          zona.appendChild(teclado(function (val) { if (val === TT) { st.fase = 4; E.bien(tb + sup(te) + ' = ' + Math.pow(tb, te) + ', √' + tr + ' = ' + Math.sqrt(tr) + '; la nueva traza mide ' + TT + '.'); E.pintar(); } else E.fallo('Calcula primero ' + tb + sup(te) + ' y √' + tr + ' por separado, y después súmalos.'); }, 'Longitud de la nueva traza'));
        }
      } else zona.appendChild(boton('Ver el ladrillo ▶', function () { ctx.fin(); }, 'principal', { 'data-accion': 'fin' }));
      c.appendChild(E.msg);
    };
    function regla(a, bb, conMarcas) {
      var max = Math.max(T, A + r) + 4, k = 300 / max, svg = '<svg class="regla" viewBox="0 0 310 54" role="img" aria-label="Traza: ' + ((a || 0) + (bb || 0)) + ' unidades' + (conMarcas ? '; marcas del muro en ' + MARCAS.join(', ') : '') + '"><rect x="0" y="0" width="310" height="54" fill="#5a2a1e"/>';
      for (var y = 0; y < 54; y += 9) for (var x = (y / 9) % 2 ? 0 : 12; x < 310; x += 24) svg += '<rect x="' + x + '" y="' + y + '" width="22" height="8" fill="#9a4a32"/>';
      if (conMarcas) MARCAS.forEach(function (m) { svg += '<line x1="' + (5 + m * k) + '" y1="2" x2="' + (5 + m * k) + '" y2="20" stroke="' + (m === T && st.sub !== 'marca' ? '#f2c14e' : '#fbf0d6') + '" stroke-width="2"/><text x="' + (5 + m * k) + '" y="30" fill="#fbf0d6" font-size="9" text-anchor="middle">' + m + '</text>'; });
      if (a) svg += '<rect x="5" y="36" width="' + a * k + '" height="10" fill="#7fd8ff"/><text x="' + (5 + a * k / 2) + '" y="44" font-size="8" text-anchor="middle" fill="#0c1424">' + a + '</text>';
      if (bb) svg += '<rect x="' + (5 + (a || 0) * k) + '" y="36" width="' + bb * k + '" height="10" fill="#9df07a"/><text x="' + (5 + ((a || 0) + bb / 2) * k) + '" y="44" font-size="8" text-anchor="middle" fill="#0c1424">' + bb + '</text>';
      return el('div', 'regla-caja', svg + '</svg>');
    }
    function clasificar(k) {
      if (!st.sel) return E.mensaje('Primero elige una medida del plano.', 'info');
      var it = st.sel; st.sel = null;
      if (it.k !== k) { E.pintar(); return E.fallo(it.t + ': ' + it.por); }
      st.cajas[k].push(it); E.mensaje('✔ ' + it.por, 'ok');
      if (st.cajas.S.length + st.cajas.V.length === items.length) { st.fase = 2; E.bien('Huellas separadas: exponente 2, superficie; exponente 3, volumen.'); ctx.fase(2); }
      E.pintar();
    }
    function pieza(slot, val) {
      if (slot === 'a') { if (val === A) { st.a = val; E.mensaje('✔ ' + b + sup(e) + ' = ' + b + ' · ' + b + ' · ' + b + ' = ' + A + '.', 'ok'); } else return E.fallo(val === b * e ? b + sup(e) + ' no es ' + b + ' · ' + e + ': es ' + b + ' multiplicado por sí mismo ' + e + ' veces.' : val === b * b ? b + ' · ' + b + ' = ' + b * b + ' es ' + b + sup(2) + '. Falta un factor.' : 'Calcula ' + b + ' · ' + b + ' · ' + b + '.'); }
      else { if (val === B) { st.b2 = val; E.mensaje('✔ √' + r + ' = ' + B + ', porque ' + B + ' · ' + B + ' = ' + r + '.', 'ok'); } else return E.fallo(val === r ? 'Esa pieza mide ' + r + ': todavía no has hecho la raíz. √' + r + ' es el lado cuyo cuadrado es ' + r + '.' : 'La raíz no es la mitad: busca el número que multiplicado por sí mismo da ' + r + '.'); }
      if (st.a != null && st.b2 != null) { st.fase = 3; E.bien('Traza montada: ' + A + ' + ' + B + ' = ' + T + '.'); ctx.fase(3); }
      E.pintar();
    }
    E.pista = function () { return st.fase === 1 ? 'Cuenta cuántas medidas multiplica cada huella: dos es superficie; tres, volumen.' : st.fase === 2 ? b + sup(e) + ' = ' + b + ' · ' + b + ' · ' + b + '. √' + r + ': ¿qué número por sí mismo da ' + r + '?' : 'Las potencias y las raíces van antes que las sumas.'; };
    E.paso = function () {
      var rz = ctx.raiz;
      if (st.fase === 1) { var it = items.filter(function (x) { return st.cajas.S.indexOf(x) < 0 && st.cajas.V.indexOf(x) < 0; })[0]; if (st.sel !== it) return pulsar(rz, '[data-item="' + it.id + '"]'); return pulsar(rz, '[data-caja="' + it.k + '"]'); }
      if (st.fase === 2) { if (E.mae) { var tk = rz.querySelector('.esc-teclado'); tk.escribir(st.a == null ? A : B); return true; } return pulsar(rz, '.pieza[data-ok="1"]'); }
      if (st.fase === 3) { if (st.sub === 'marca') return pulsar(rz, '.op[data-ok="1"]'); if (st.sub === 'razon') return pulsar(rz, '.razon[data-ok="1"]'); rz.querySelector('.esc-teclado').escribir(TT); return true; }
      return pulsar(rz, '[data-accion=fin]');
    };
    E.datos = { traza: T, transferencia: TT };
    return E;
  };

  function tiene(m, e) { return !!ESCENAS[m + '-' + e]; }
  function crear(m, e, ctx) { var f = ESCENAS[m + '-' + e]; return f ? f(ctx) : null; }
  var API = { tiene: tiene, crear: crear, L: L, sup: sup, miles: miles };
  root.GaloisEscenas = API;
  if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
