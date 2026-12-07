/* =====================================================================
   GALOIS LEGACY · caminos de la Campiña
   ---------------------------------------------------------------------
   Los pueblos se conectan por caminos (coleccion/datos.js → caminos:
   [mundoA, mundoB, km]). La aventura no es lineal: desde Fuentes se puede
   ir a cualquier pueblo vecino, y al vencer al jefe de un pueblo se abren
   los caminos hacia todos sus vecinos.
     GaloisCaminos.vecinos(id)          → [{ id, km }] ordenados por distancia
     GaloisCaminos.pintar(cont, abierto) → dibuja los caminos y los km
   ===================================================================== */
(function (root) {
  'use strict';
  var D = root.GALOIS_CAMPINA;
  if (!D) return;
  var C = D.caminos || [];
  var NS = 'http://www.w3.org/2000/svg';

  function mundo(id) { return D.mundos.find(function (w) { return w.id === id; }); }
  function vecinos(id) {
    return C.filter(function (c) { return c[0] === id || c[1] === id; })
      .map(function (c) { return { id: c[0] === id ? c[1] : c[0], km: c[2] }; })
      .sort(function (a, b) { return a.km - b.km; });
  }

  var css = false;
  function estilos() {
    if (css) return; css = true;
    var s = document.createElement('style');
    s.textContent = '.gl-caminos{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}' +
      '.gl-km{position:absolute;transform:translate(-50%,-50%);font:700 13px/1 system-ui,sans-serif;color:#2a1d3c;background:#fbf0d6;border:2px solid #2a1d3c;padding:1px 4px;pointer-events:none;white-space:nowrap}' +
      '.gl-km.cerrado{background:#c9c1ad;color:#4a4458;border-color:#4a4458}' +
      '@media (max-width:620px){.gl-km{font-size:10px;padding:0 2px;border-width:1px}}';
    document.head.appendChild(s);
  }

  /* abierto(a, b) → true si el camino ya se ha recorrido o está disponible */
  function pintar(cont, abierto) {
    estilos();
    [].slice.call(cont.querySelectorAll('.gl-caminos,.gl-km')).forEach(function (n) { n.remove(); });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'gl-caminos'); svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    var etiquetas = [];
    C.forEach(function (c) {
      var a = mundo(c[0]), b = mundo(c[1]); if (!a || !b) return;
      var ok = abierto ? abierto(c[0], c[1]) : true;
      [['#3a2414', 9, ''], [ok ? '#f6d98c' : '#b9ad8f', 5, '9 6']].forEach(function (t) {
        var l = document.createElementNS(NS, 'line');
        l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
        l.setAttribute('stroke', t[0]); l.setAttribute('stroke-width', t[1]); l.setAttribute('stroke-linecap', 'round');
        l.setAttribute('vector-effect', 'non-scaling-stroke');
        if (t[2]) l.setAttribute('stroke-dasharray', t[2]);
        if (!ok) l.setAttribute('opacity', '.75');
        svg.appendChild(l);
      });
      var k = document.createElement('span');
      k.className = 'gl-km' + (ok ? '' : ' cerrado');
      k.textContent = c[2] + ' km';
      k.style.left = (a.x + b.x) / 2 + '%'; k.style.top = (a.y + b.y) / 2 + '%';
      etiquetas.push(k);
    });
    var img = cont.querySelector('img');
    if (img && img.nextSibling) cont.insertBefore(svg, img.nextSibling); else cont.insertBefore(svg, cont.firstChild);
    etiquetas.forEach(function (k) { cont.insertBefore(k, svg.nextSibling); });
  }

  root.GaloisCaminos = { vecinos: vecinos, pintar: pintar, lista: C };
})(window);
