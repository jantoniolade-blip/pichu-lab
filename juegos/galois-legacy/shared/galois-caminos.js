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
      '.gl-caminos .abierto{filter:drop-shadow(0 0 1.5px #fff4c8)}' +
      '.gl-km{position:absolute;transform:translate(-50%,-50%);font:italic 11px/1 "Libre Baskerville",Georgia,serif;color:#2a1d3c;text-shadow:0 0 3px #fbf0d6,0 0 3px #fbf0d6,0 0 6px #fbf0d6;pointer-events:none;white-space:nowrap;opacity:0;transition:opacity .25s}' +
      '.gl-km.ver{opacity:1}' +
      '@media (max-width:620px){.gl-km{font-size:11px}}';
    document.head.appendChild(s);
  }

  /* abierto(a, b) → true si el camino ya se ha recorrido o está disponible.
     sel (opcional) → id del pueblo seleccionado: se resaltan sus caminos y se muestran sus km. */
  function pintar(cont, abierto, sel) {
    estilos();
    [].slice.call(cont.querySelectorAll('.gl-caminos,.gl-km')).forEach(function (n) { n.remove(); });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'gl-caminos'); svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    var etiquetas = [];
    function linea(a, b, color, ancho, guion, op, clase) {
      var l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
      l.setAttribute('stroke', color); l.setAttribute('stroke-width', ancho); l.setAttribute('stroke-linecap', 'round');
      l.setAttribute('vector-effect', 'non-scaling-stroke'); if (guion) l.setAttribute('stroke-dasharray', guion);
      if (op != null) l.setAttribute('opacity', op); if (clase) l.setAttribute('class', clase);
      svg.appendChild(l);
    }
    C.forEach(function (c) {
      var a = mundo(c[0]), b = mundo(c[1]); if (!a || !b) return;
      var ok = abierto ? abierto(c[0], c[1]) : true, suyo = sel != null && (c[0] === sel || c[1] === sel);
      if (ok) { linea(a, b, '#3a2414', suyo ? 5 : 3.5, '', .55); linea(a, b, '#f6d98c', suyo ? 2.5 : 1.6, '7 4', 1, 'abierto'); }
      else linea(a, b, '#2a1d3c', suyo ? 2 : 1.4, '1 5', suyo ? .75 : .4);
      var k = document.createElement('span');
      k.className = 'gl-km' + (ok ? '' : ' cerrado') + (suyo ? ' ver' : '');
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
