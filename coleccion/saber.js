/* =====================================================================
   GALOIS LEGACY · cartas que enseñan
   ---------------------------------------------------------------------
   Cada carta conseguida guarda una pregunta rápida sobre su contenido:
     · «¿Qué carta es?»   se lee la descripción con el nombre tapado.
     · «¿Dónde está?»     se elige el pueblo (monumentos y tradiciones).
   Acertar la vuelve dorada (GaloisColeccion.rpg.dorar). Fallar enseña la
   respuesta y permite reintentarlo al día siguiente (no se gana al azar).
     GaloisSaber.pregunta(carta)          → { tipo, texto, opciones, correcta }
     GaloisSaber.abrir(carta, alCerrar)   → muestra la pregunta en un diálogo
   Depende de: coleccion/datos.js, coleccion/bridge.js, coleccion/arte.js.
   ===================================================================== */
(function (root) {
  'use strict';
  var D = root.GALOIS_CAMPINA, C = root.GaloisColeccion;
  if (!D) return;
  var VACIAS = /^(de|del|la|las|los|el|en|y|con|por|para|una|uno|san|santa|nuestra|señora)$/i;
  var SEVILLA = [7, 9, 10];   // Triana, Itálica y Sevilla: no se usan como distractores entre sí
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lugar(m) { var w = D.mundos[m - 1]; return w ? w.lugar : ''; }

  function tapar(desc, nombre) {
    var t = desc;
    nombre.split(/[\s,.;:()«»"']+/).filter(function (w) { return w.length > 3 && !VACIAS.test(w); }).forEach(function (w) { t = t.replace(new RegExp(escRe(w), 'gi'), '▢▢▢'); });
    return t;
  }
  function pregunta(c, tipo) {
    var puedeDonde = ['patrimonio', 'campina', 'tradicion', 'devocion'].indexOf(c.categoria) >= 0;
    tipo = tipo || (puedeDonde && Math.random() < .5 ? 'donde' : 'cual');
    if (tipo === 'donde') {
      var otros = barajar(D.mundos.filter(function (w) { return w.id !== c.mundo && !(SEVILLA.indexOf(c.mundo) >= 0 && SEVILLA.indexOf(w.id) >= 0); })).slice(0, 2).map(function (w) { return w.lugar; });
      return { tipo: 'donde', texto: '¿Dónde está «' + c.nombre + '»?', opciones: barajar([lugar(c.mundo)].concat(otros)), correcta: lugar(c.mundo) };
    }
    var mismo = D.cartas.filter(function (x) { return x.mundo === c.mundo && x.id !== c.id; }), resto = D.cartas.filter(function (x) { return x.categoria === c.categoria && x.id !== c.id && x.mundo !== c.mundo; });
    var dis = barajar(mismo).concat(barajar(resto)).map(function (x) { return x.nombre; }).filter(function (n, i, a) { return n !== c.nombre && a.indexOf(n) === i; }).slice(0, 2);
    return { tipo: 'cual', texto: tapar(c.descripcion, c.nombre), opciones: barajar([c.nombre].concat(dis)), correcta: c.nombre };
  }

  var css = false;
  function estilos() {
    if (css) return; css = true;
    var s = document.createElement('style');
    s.textContent =
      '.gs{border:3px solid #000;padding:0;background:#141026;color:#fbf0d6;box-shadow:inset 0 0 0 2px #c9a86a,6px 6px 0 #000;width:min(460px,calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto}' +
      '.gs::backdrop{background:rgba(8,5,16,.78)}' +
      '.gs-in{display:flex;flex-direction:column;align-items:center;gap:12px;padding:18px 18px 16px;text-align:center}' +
      '.gs-carta{position:relative;width:132px;height:182px}.gs-carta img{width:100%;height:100%;image-rendering:pixelated;display:block}' +
      '.gs-carta.oro{animation:gsOro 1.2s ease both}.gs-carta.oro::after{content:"";position:absolute;inset:-4px;border:3px solid #ffd76a;box-shadow:0 0 18px 4px rgba(255,215,106,.7);pointer-events:none}' +
      '@keyframes gsOro{40%{transform:scale(1.12) rotate(-2deg)}}' +
      '.gs-tit{margin:0;font:22px/1 "Jersey 10",monospace;color:#f2c14e;letter-spacing:.06em}' +
      '.gs-preg{margin:0;font:17px/1.4 "IM Fell English",Georgia,serif;color:#f3e6c4}.gs-preg.nombre{font-size:20px}' +
      '.gs-ops{display:flex;flex-direction:column;gap:8px;width:100%}' +
      '.gs-ops button{min-height:48px;padding:8px 12px;background:#fbf0d6;color:#1a1124;border:3px solid #000;box-shadow:3px 3px 0 #000;font:700 17px/1.2 "Trebuchet MS",system-ui,sans-serif;cursor:pointer}' +
      '.gs-ops button:hover:not(:disabled){background:#fff6dc}.gs-ops button:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}' +
      '.gs-ops button.bien{background:#7fe07a}.gs-ops button.mal{background:#f08a8a}.gs-ops button:disabled{cursor:default}' +
      '.gs-res{margin:0;font:17px/1.35 "IM Fell English",Georgia,serif;color:#e2d4ff}.gs-res b{font:24px/1 "Jersey 10",monospace;color:#ffd76a;display:block;margin-bottom:4px}' +
      '.gs-x{min-height:44px;padding:4px 18px;background:#f2c14e;color:#1a1124;border:3px solid #000;box-shadow:3px 3px 0 #000;font:22px/1 "Jersey 10",monospace;cursor:pointer}' +
      '@media (prefers-reduced-motion:reduce){.gs-carta.oro{animation:none}}';
    document.head.appendChild(s);
  }

  function abrir(c, alCerrar) {
    if (!c || !C || !C.rpg) return;
    estilos();
    var dlg = document.createElement('dialog'); dlg.className = 'gs'; dlg.setAttribute('aria-label', 'Pregunta de la carta ' + c.nombre);
    var q = pregunta(c), ART = root.GaloisArte, img = ART ? ART.carta(c) : '';
    var resultado = null;
    dlg.innerHTML = '<div class="gs-in"><div class="gs-carta"><img src="' + img + '" alt="' + esc(q.tipo === 'cual' ? 'Ilustración de la carta' : c.nombre) + '"></div>' +
      '<p class="gs-tit">✦ ¿Sabías que…?</p>' +
      '<p class="gs-preg' + (q.tipo === 'donde' ? ' nombre' : '') + '">' + esc(q.tipo === 'cual' ? '¿Qué carta es? «' + q.texto + '»' : q.texto) + '</p>' +
      '<div class="gs-ops">' + q.opciones.map(function (o) { return '<button type="button">' + esc(o) + '</button>'; }).join('') + '</div>' +
      '<p class="gs-res" hidden></p><button type="button" class="gs-x" hidden>▶</button></div>';
    document.body.appendChild(dlg);
    var botones = dlg.querySelectorAll('.gs-ops button');
    botones.forEach(function (b) {
      b.onclick = function () {
        var ok = b.textContent === q.correcta;
        botones.forEach(function (x) { x.disabled = true; if (x.textContent === q.correcta) x.classList.add('bien'); });
        if (!ok) b.classList.add('mal');
        var res = dlg.querySelector('.gs-res'); res.hidden = false;
        if (ok) {
          resultado = C.rpg.dorar(c.id);
          dlg.querySelector('.gs-carta').classList.add('oro');
          res.innerHTML = '<b>★ ¡Dorada!</b>' + (resultado ? '+5 ●' : '');
        } else {
          C.rpg.saberFallo(c.id);
          res.innerHTML = '<b>' + esc(q.correcta) + '</b>' + esc(c.descripcion) + '<br><small>↻ mañana</small>';
        }
        var x = dlg.querySelector('.gs-x'); x.hidden = false; x.focus();
      };
    });
    function cerrar() { if (dlg.open) dlg.close(); }
    dlg.querySelector('.gs-x').onclick = cerrar;
    dlg.addEventListener('close', function () { dlg.remove(); if (alCerrar) alCerrar(resultado); });
    dlg.showModal(); botones[0].focus();
  }

  root.GaloisSaber = { pregunta: pregunta, abrir: abrir, tapar: tapar };
})(window);
