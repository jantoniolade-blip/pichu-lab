/* =====================================================================
   GALOIS LEGACY · escenarios pixel art (tiles 16×16 y monumentos)
   ---------------------------------------------------------------------
   Todo se dibuja por código: casas encaladas, olivares, trigales, el
   IES Alarifes Ruiz Florindo, castillos, torres barrocas, la Giralda...
   Son interpretaciones originales y simplificadas, no planos exactos.
   Requiere shared/galois-sprites.js.
   ===================================================================== */
(function (root) {
  'use strict';
  var S = root.GaloisSprites, Buf = S.Buf, dark = S.dark, light = S.light, mix = S.mix, hash = S.hash, OUT = S.OUT;
  var T = 16;

  /* ---------- Tiles ---------- */
  // tipo: {solido, dibujar(b, x, y, frame)}; x, y = posición en el mapa (variación determinista)
  function hierba(b, x, y, flores) {
    b.rect(0, 0, T, T, '#5aa34a');
    for (var i = 0; i < 10; i++) { var px = hash(x, y, i) * 16 | 0, py = hash(y, x, i + 9) * 16 | 0; b.set(px, py, i % 2 ? '#4a8c3e' : '#6cbc58'); b.set(px, py - 1, i % 2 ? '#4a8c3e' : null); }
    if (flores) for (var j = 0; j < 3; j++) { var fx = 2 + hash(x, y, j + 20) * 12 | 0, fy = 2 + hash(x, y, j + 30) * 12 | 0, fc = ['#f4e04a', '#ffffff', '#e86a8a'][j]; b.set(fx, fy, fc); b.set(fx + 1, fy, fc); b.set(fx, fy + 1, fc); b.set(fx + 1, fy + 1, dark(fc, .2)); }
  }
  var TILES = {
    '.': { dibujar: function (b, x, y) { hierba(b, x, y, false); } },
    ',': { dibujar: function (b, x, y) { hierba(b, x, y, true); } },
    ':': { dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#d8b479'); for (var i = 0; i < 9; i++) b.set(hash(x, y, i) * 16, hash(y, x, i) * 16, i % 3 ? '#c39c62' : '#e8cc96'); } },
    '=': { dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#cfc3b0'); for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) { var o = j % 2 ? 2 : 0; b.rect(i * 4 + o, j * 4, 3, 3, hash(x * 4 + i, y * 4 + j, 1) > .5 ? '#ddd3c2' : '#c2b5a0'); } } },
    '~': { anim: 2, dibujar: function (b, x, y, f) { b.rect(0, 0, T, T, '#3a7fd0'); for (var i = 0; i < 4; i++) { var wx = (i * 5 + f * 3 + (x * 7 % 5)) % 16, wy = 3 + i * 4; b.rect(wx, wy, 4, 1, '#7ab8f0'); b.set(wx + 4, wy - 1, '#a8d4f8'); } } , solido: true },
    'w': { anim: 2, dibujar: function (b, x, y, f) { b.rect(0, 0, T, T, '#c9a446'); for (var i = 0; i < 6; i++) { var sx = 1 + i * 3 - (f && i % 2 ? 1 : 0); b.rect(sx, 4, 1, 12, '#b08a32'); b.rect(sx - (f ? 1 : 0), 1 + (i % 2) * 2, 2, 4, '#f0cc5a'); b.set(sx - (f ? 1 : 0), 1 + (i % 2) * 2, '#fff09a'); } } },
    'c': { dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#8a5a36'); for (var j = 0; j < 4; j++) b.rect(0, j * 4 + 1, T, 1, '#6e4426'); for (var i = 0; i < 5; i++) b.set(hash(x, y, i) * 16, hash(y, x, i) * 16, '#5aa34a'); } },
    's': { dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#e8d29a'); for (var i = 0; i < 6; i++) b.set(hash(x, y, i) * 16, hash(y, x, i) * 16, '#d4ba7e'); } },
    'x': { dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#e8dcc0'); for (var j = 0; j < 8; j++) for (var i = 0; i < 8; i++) { var k = (i + j + x + y) % 4; b.rect(i * 2, j * 2, 2, 2, ['#c85a3a', '#e8dcc0', '#2a4a7a', '#d9a441'][(i * j + k) % 4 === 0 ? 0 : k]); } } },
    'a': { dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#f4efe0'); b.rect(0, 0, T, 1, '#2a5aa8'); b.rect(0, 0, 1, T, '#2a5aa8'); b.rect(7, 7, 2, 2, '#2a5aa8'); [[3, 3], [12, 3], [3, 12], [12, 12]].forEach(function (q) { b.set(q[0], q[1], '#e0a020'); }); b.line(4, 4, 11, 11, '#4a8ad8'); b.line(11, 4, 4, 11, '#4a8ad8'); } },
    'B': { dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#7a5a3a'); for (var i = 0; i < 4; i++) b.rect(i * 4, 0, 1, T, '#5e4228'); b.rect(0, 0, T, 3, '#3a4a4a'); b.rect(0, 13, T, 3, '#3a4a4a'); for (var k = 0; k < 2; k++) { b.ellipse(4 + k * 8, 1, 2, 1, null); b.set(4 + k * 8, 1, '#7a5a3a'); b.set(4 + k * 8, 14, '#7a5a3a'); } } },
    'o': { solido: true, dibujar: function (b, x, y) { hierba(b, x, y); b.rect(7, 9, 2, 6, '#7a5a3a'); b.set(6, 14, '#7a5a3a'); b.set(9, 14, '#7a5a3a'); b.ellipse(8, 6, 7, 5, '#6f8a52'); b.ellipse(6, 5, 4, 3, '#87a466'); for (var i = 0; i < 5; i++) b.set(3 + hash(x, y, i) * 10, 3 + hash(y, x, i) * 6, '#3a4a2a'); } },
    'T': { solido: true, dibujar: function (b, x, y) { hierba(b, x, y); b.rect(7, 10, 2, 5, '#6a4a2a'); b.ellipse(8, 6, 6, 6, '#2f7a3a'); b.ellipse(7, 5, 4, 4, '#3f9a4a'); for (var i = 0; i < 5; i++) b.rect(3 + hash(x, y, i) * 10, 2 + hash(y, x, i) * 8, 2, 2, '#f09a2a'); } },
    'P': { solido: true, dibujar: function (b, x, y) { hierba(b, x, y); b.rect(7, 4, 2, 11, '#a07a4a'); for (var k = 0; k < 5; k++) b.line(8, 4, 8 + [-7, -5, 0, 5, 7][k], 4 + [3, -2, -4, -2, 3][k], '#3a9a4a', 2); } },
    'M': { solido: true, dibujar: function (b, x, y) { b.rect(0, 0, T, T, '#c8a26a'); for (var j = 0; j < 4; j++) for (var i = 0; i < 2; i++) b.rect(i * 8 + (j % 2) * 4, j * 4, 7, 3, hash(i + x * 2, j + y * 4, 3) > .5 ? '#d8b47c' : '#b88f58'); b.rect(0, 0, T, 2, '#e0c08a'); b.rect(0, 0, 4, 2, null); b.rect(8, 0, 4, 2, null); } },
    'h': { solido: true, dibujar: function (b, x, y) { b.rect(0, 2, T, 13, '#2f7a3a'); for (var i = 0; i < 8; i++) b.set(hash(x, y, i) * 16, 3 + hash(y, x, i) * 11, '#45964e'); b.rect(0, 14, T, 2, '#1f5a2a'); } },
    'f': { solido: true, dibujar: function (b, x, y) { hierba(b, x, y); b.rect(0, 6, T, 2, '#e8e0d0'); b.rect(0, 11, T, 2, '#e8e0d0'); b.rect(2, 4, 2, 11, '#f4efe0'); b.rect(12, 4, 2, 11, '#f4efe0'); } },
    'r': { solido: true, dibujar: function (b, x, y) { hierba(b, x, y); b.ellipse(8, 9, 7, 5, '#8a8a8a'); b.ellipse(7, 8, 5, 3, '#a8a8a8'); b.rect(5, 6, 3, 1, '#c8c8c8'); } },
    'k': { solido: true, dibujar: function (b, x, y) { TILES['='].dibujar(b, x, y); b.rect(5, 1, 6, 14, '#e8e2d4'); b.rect(5, 1, 1, 14, '#c8c0b0'); b.rect(4, 0, 8, 2, '#f4efe4'); b.rect(4, 14, 8, 2, '#c8c0b0'); b.rect(8, 2, 1, 12, '#d8d0c0'); } },
    'F': { solido: true, dibujar: function (b, x, y) { TILES['='].dibujar(b, x, y); b.rect(4, 8, 8, 7, '#c0623a'); b.rect(4, 8, 8, 1, '#e0824a'); b.ellipse(8, 6, 5, 3, '#2f8a3a'); b.set(6, 5, '#e83a4a'); b.set(10, 5, '#e83a4a'); b.set(8, 4, '#f4e04a'); } },
    'm': { solido: true, cortable: true, dibujar: function (b, x, y) { hierba(b, x, y); b.ellipse(8, 9, 7, 6, '#3f7a2a'); b.ellipse(6, 8, 4, 4, '#5a9a3a'); b.ellipse(11, 10, 3, 3, '#4a8a32'); for (var i = 0; i < 6; i++) b.set(3 + hash(x, y, i) * 10, 4 + hash(y, x, i) * 9, '#2a5a1a'); b.set(5, 6, '#e86a8a'); b.set(11, 8, '#f4e04a'); } },
    'L': { solido: true, dibujar: function (b, x, y) { TILES['='].dibujar(b, x, y); b.rect(7, 4, 2, 11, '#2a2a34'); b.rect(5, 14, 6, 2, '#2a2a34'); b.rect(5, 1, 6, 4, '#2a2a34'); b.rect(6, 2, 4, 2, '#ffe28a'); } }
  };
  function solido(ch) { return !!(TILES[ch] && TILES[ch].solido); }
  var BAJOS = 'frF'; // obstáculos bajos que se pueden saltar
  function saltable(ch) { return BAJOS.indexOf(ch) >= 0; }
  var cacheT = {};
  function tile(ch, x, y, f) {
    var def = TILES[ch] || TILES['.'], v = (def.anim ? f % def.anim : 0), key = ch + ':' + (x & 3) + ':' + (y & 3) + ':' + v;
    if (cacheT[key]) return cacheT[key];
    var b = new Buf(T, T); def.dibujar(b, x & 3, y & 3, v);
    var cv = document.createElement('canvas'); cv.width = T; cv.height = T; b.toCanvas(cv, 0, 0);
    return (cacheT[key] = cv);
  }

  /* ---------- Monumentos y edificios ---------- */
  function tejado(b, x, y, w, h, c) { for (var j = 0; j < h; j++) { b.rect(x - (h - j), y + j, w + 2 * (h - j), 1, j % 2 ? c : light(c, .12)); } for (var i = x - h; i < x + w + h; i += 3) b.line(i, y + h - 1, i, y + h - 1, dark(c, .2)); }
  function tejas(b, x, y, w, h, c) { b.rect(x, y, w, h, c); for (var j = 0; j < h; j += 2) for (var i = (j % 4 ? 1 : 0); i < w; i += 3) b.set(x + i, y + j + 1, dark(c, .25)); b.rect(x, y + h - 1, w, 1, dark(c, .35)); }
  function ventana(b, x, y, w, h, reja) { b.rect(x, y, w, h, '#2a2a3a'); b.rect(x, y, w, 1, '#4a4a5a'); if (reja) { for (var i = 1; i < w; i += 2) b.rect(x + i, y, 1, h, '#1a1a22'); b.rect(x - 1, y + h, w + 2, 1, '#1a1a22'); } }
  function puertaArco(b, cx, base, w, h, c) { b.rect(cx - w / 2, base - h + w / 2, w, h - w / 2, c); b.ellipse(cx, base - h + w / 2, w / 2, w / 2, c); }
  function almenas(b, x, y, w, c) { for (var i = 0; i < w; i += 4) b.rect(x + i, y - 3, 3, 3, c); }
  function piedra(b, x, y, w, h, c) { b.rect(x, y, w, h, c); for (var j = 0; j < h; j += 3) for (var i = (j % 6 ? 2 : 0); i < w; i += 5) b.set(x + i, y + j, dark(c, .18)); }

  var EDIF = {
    casa: [3, 3, function (b, W, H, o) {
      var cal = o.cal || '#f6f1e6'; b.rect(2, 14, W - 4, H - 14, cal); b.rect(2, H - 3, W - 4, 3, '#e0c070');
      tejas(b, 0, 6, W, 9, o.teja || '#c0583a');
      ventana(b, 8, 22, 6, 8, true); ventana(b, W - 14, 22, 6, 8, true);
      b.rect(W / 2 - 4, H - 15, 8, 12, '#6a3a24'); b.set(W / 2 + 2, H - 9, '#f2c14e');
      b.rect(7, 31, 8, 2, '#c0623a'); b.set(8, 30, '#e83a4a'); b.set(12, 30, '#e83a4a');
    }],
    ies: [7, 4, function (b, W, H) {
      b.rect(2, 16, W - 4, H - 16, '#f6f1e6'); b.rect(2, H - 4, W - 4, 4, '#d9a441'); b.rect(2, 16, W - 4, 3, '#d9a441');
      tejas(b, 0, 8, W, 9, '#b8503a');
      for (var i = 0; i < 6; i++) { ventana(b, 8 + i * 17, 24, 8, 9, false); b.rect(8 + i * 17, 40, 8, 9, '#2a3a5a'); b.rect(8 + i * 17, 40, 8, 1, '#5a7aaa'); }
      b.rect(W / 2 - 18, 2, 36, 10, '#2a5aa8'); b.rect(W / 2 - 17, 3, 34, 8, '#3a6ac8'); S.texto(b, 'IES', W / 2 - 5, 4, '#ffffff');
      b.rect(W / 2 - 6, H - 18, 12, 14, '#5a3a24'); b.rect(W / 2 - 6, H - 18, 12, 2, '#d9a441');
      b.rect(W - 8, 0, 1, 24, '#8a8a8a'); b.rect(W - 7, 0, 8, 5, '#3a9a4a'); b.rect(W - 7, 5, 8, 4, '#f4f4f4');
    }],
    castillo: [6, 5, function (b, W, H) {
      var c = '#c8a26a'; piedra(b, 8, 22, W - 16, H - 22, c); almenas(b, 8, 22, W - 16, c);
      piedra(b, 0, 8, 22, H - 8, light(c, .08)); almenas(b, 0, 8, 22, light(c, .08)); piedra(b, W - 22, 8, 22, H - 8, light(c, .08)); almenas(b, W - 22, 8, 22, light(c, .08));
      ventana(b, 9, 20, 3, 7); ventana(b, W - 12, 20, 3, 7); ventana(b, 9, 40, 3, 7); ventana(b, W - 12, 40, 3, 7);
      puertaArco(b, W / 2, H, 18, 26, '#3a2618'); b.rect(W / 2 - 9, H - 14, 18, 1, '#6a4a2a');
      b.rect(W / 2 - 1, 0, 1, 14, '#6a6a6a'); b.rect(W / 2, 0, 9, 6, '#d83a3a'); b.rect(W / 2, 3, 9, 3, '#f2c14e');
    }],
    monclova: [6, 5, function (b, W, H) {
      // Vista desde el jardín (foto de referencia): capilla con espadaña a la
      // izquierda, torre del homenaje almenada en el centro, con balcón de forja,
      // y a la derecha la galería de dos plantas rematada por un torreón.
      var t = '#c8ad88', tl = light(t, .1), ts = dark(t, .16), o = '#e2b874', ol = light(o, .15), os = dark(o, .18), teja = '#a8563a', cal = '#f2e6cc';
      // capilla: en la foto la espadaña llega a tres cuartos de la torre y el
      // alero queda a media altura
      var cy = 10;
      b.rect(2, 34 + cy, 25, H - 34 - cy, o); b.rect(2, 34 + cy, 3, H - 34 - cy, os);
      for (var y = 0; y < 7; y++) b.rect(14 - 3 - y * 2, 27 + cy + y, 6 + y * 4, 1, y % 2 ? teja : light(teja, .12));
      b.rect(0, 33 + cy, 28, 2, dark(teja, .2));
      b.rect(10, 15 + cy, 8, 12, o); b.ellipse(14, 15 + cy, 4, 3, o); puertaArco(b, 14, 22 + cy, 4, 6, '#2e2622'); b.rect(13, 18 + cy, 2, 3, '#c9902a');
      b.rect(14, 7 + cy, 1, 6, '#5a4a40'); b.rect(12, 9 + cy, 5, 1, '#5a4a40'); b.set(10, 12 + cy, ol); b.set(18, 12 + cy, ol);
      b.ellipse(14, 31 + cy, 2, 2, cal); b.set(14, 31 + cy, '#3a4a8a');
      [5, 8, 20, 23].forEach(function (x) { b.rect(x, 47, 2, H - 51, cal); b.rect(x, 47, 1, H - 51, '#ffffff'); });
      b.rect(4, 59, 21, 2, cal); b.rect(4, 45, 21, 2, cal);
      puertaArco(b, 14, 58, 6, 9, '#c9a04a'); b.rect(10, 57, 9, 1, '#2a2a30'); for (var r = 11; r < 19; r += 2) b.rect(r, 55, 1, 2, '#2a2a30');
      puertaArco(b, 14, H, 9, 15, '#5a3a24'); b.ellipse(14, H - 11, 4, 2, '#3a2a22'); b.rect(14, H - 9, 1, 9, '#3e2818');
      b.rect(3, H - 3, 23, 3, cal);
      // galería de dos plantas (alero algo por debajo del de la capilla)
      var gy = 6;
      b.rect(52, 40 + gy, 32, H - 40 - gy, o); b.rect(52, 40 + gy, 32, 1, ol);
      b.rect(50, 35 + gy, 34, 5, teja); for (var k = 51; k < 84; k += 3) b.set(k, 37 + gy, dark(teja, .25)); b.rect(50, 39 + gy, 34, 1, dark(teja, .3));
      for (var v = 0; v < 5; v++) { var vx = 56 + v * 6; puertaArco(b, vx, 56, 5, 8, os); puertaArco(b, vx, 56, 3, 7, '#2a3040'); }
      b.rect(52, 57, 32, 2, ol);
      for (var a2 = 0; a2 < 3; a2++) { var ax = 59 + a2 * 9; puertaArco(b, ax, H, 8, 19, os); puertaArco(b, ax, H, 6, 17, dark(o, .35)); }
      [54, 63, 72, 81].forEach(function (x) { b.rect(x, 63, 1, H - 63, cal); b.rect(x - 1, 62, 3, 1, cal); });
      // torreón de la derecha con tejado a cuatro aguas
      b.rect(83, 36, 13, H - 36, o); b.rect(93, 36, 3, H - 36, os);
      for (var y2 = 0; y2 < 7; y2++) b.rect(89 - 1 - y2, 29 + y2, 2 + y2 * 2, 1, y2 % 2 ? teja : light(teja, .12));
      b.rect(82, 36, 15, 1, dark(teja, .3)); b.rect(89, 25, 1, 4, '#5a4a40');
      puertaArco(b, 89, 57, 4, 9, '#2a3040'); b.rect(86, 57, 7, 1, '#2a2a30'); for (var r2 = 86; r2 < 93; r2 += 2) b.rect(r2, 54, 1, 3, '#2a2a30');
      ventana(b, 88, 66, 2, 4);
      // torre del homenaje (delante), con el tramo izquierdo más alto
      piedra(b, 26, 10, 28, H - 10, t);
      b.rect(26, 10, 4, H - 10, ts); b.rect(26, 9, 28, 2, tl);
      piedra(b, 30, 4, 12, 6, t); almenas(b, 30, 4, 12, tl); almenas(b, 42, 10, 12, tl); almenas(b, 26, 10, 4, tl);
      b.rect(37, 0, 1, 1, '#6a6a6a');
      b.rect(30, 14, 4, 7, '#e8e4dc'); b.rect(31, 15, 2, 5, '#3a6ab8');
      b.rect(37, 30, 7, 2, '#c87a5a'); puertaArco(b, 40.5, 38, 5, 8, '#c87a5a'); puertaArco(b, 40.5, 38, 3, 7, '#3a2a22');
      b.rect(37, 38, 8, 1, '#2a2a30'); for (var r3 = 37; r3 < 45; r3 += 2) b.rect(r3, 35, 1, 3, '#2a2a30'); b.set(38, 39, '#2a2a30'); b.set(43, 39, '#2a2a30');
      ventana(b, 39, 56, 5, 6, true);
      b.rect(26, H - 3, 28, 3, tl);
    }],
    puerta_cordoba: [5, 4, function (b, W, H) {
      // Foto de referencia: dos torreones semioctogonales con merlones en punta y,
      // entre ellos, la portada neoclásica: arco central entre columnas pareadas,
      // hornacinas laterales, balaustrada con jarrones y ático con frontón.
      // torreones de un amarillo más claro; portada de piedra dorada con más contraste
      var c = '#dcb468', luz = light(c, .14), som = dark(c, .2), fr = '#d9a05a', fl = light(fr, .3), fs = dark(fr, .26);
      function picos(x, y, w, col) { for (var i = 0; i + 2 < w; i += 4) { b.rect(x + i, y - 3, 3, 2, col); b.set(x + i + 1, y - 4, col); } }
      [0, W - 21].forEach(function (x, k) {
        piedra(b, x, 14, 21, H - 14, c);
        b.rect(x + 4, 14, 13, H - 14, luz);
        b.rect(k ? x + 17 : x, 14, 4, H - 14, som);
        for (var j = 18; j < H; j += 5) for (var i = 1; i < 20; i += 6) b.set(x + i + (j % 10 ? 3 : 0), j, dark(c, .3));
        b.rect(x, 13, 21, 2, light(c, .25)); picos(x, 13, 21, luz);
        b.rect(x, H - 6, 21, 6, som);
      });
      piedra(b, 20, 31, 40, H - 31, fr);
      b.rect(19, 28, 42, 3, fl); b.rect(19, 31, 42, 1, fs);
      // balaustrada con jarrones
      b.rect(20, 21, 40, 7, fr); b.rect(20, 21, 40, 1, fl);
      for (var i = 21; i < 59; i += 2) if (i < 31 || i > 49) b.rect(i, 23, 1, 4, fs);
      [21, 29, 50, 58].forEach(function (x) { b.rect(x, 18, 2, 3, fs); b.set(x, 17, fl); });
      // ático con ventana, escudo y frontón
      b.rect(31, 12, 18, 16, fr); b.rect(31, 12, 1, 16, fl); b.rect(48, 12, 1, 16, fs);
      for (var y = 0; y < 6; y++) b.rect(40 - 2 - y * 2, 6 + y, 4 + y * 4, 1, y ? fr : fl);
      b.rect(29, 11, 22, 1, fl); b.set(40, 4, fs); b.set(40, 5, fs); b.set(29, 9, fs); b.set(50, 9, fs);
      b.ellipse(40, 15, 2, 2, fl); ventana(b, 38, 19, 4, 6);
      // columnas pareadas y pilastras extremas
      b.rect(20, 33, 40, 2, fs); b.rect(20, 32, 40, 1, fl);
      [21, 24, 31, 34, 45, 48, 55, 58].forEach(function (x) { b.rect(x, 35, 2, H - 41, fl); b.rect(x + 1, 35, 1, H - 41, dark(fr, .28)); b.rect(x - 1, 35, 4, 1, fs); b.rect(x - 1, H - 7, 4, 1, fs); });
      // hornacinas con frontoncillo y medallones
      [27, 51].forEach(function (x) {
        b.ellipse(x, 37, 2, 2, fs); b.set(x, 37, fl);
        b.rect(x - 2, 46, 5, 10, fs); b.rect(x - 1, 47, 3, 9, dark(fr, .1));
        b.rect(x - 3, 45, 7, 1, fl); b.set(x - 2, 44, fl); b.set(x, 43, fl); b.set(x + 2, 44, fl);
      });
      // arco central de medio punto con clave
      puertaArco(b, W / 2, H, 14, 26, fl); puertaArco(b, W / 2, H, 12, 25, fs); puertaArco(b, W / 2, H, 10, 23, '#3a2a22');
      b.rect(39, 38, 3, 3, fl);
      b.rect(19, H - 6, 42, 6, dark(fr, .12)); b.rect(35, H - 6, 10, 6, '#3a2a22');
    }],
    puerta_sevilla: [5, 4, function (b, W, H) {
      // Puerta de Sevilla de Carmona (foto de referencia): torre alta y estrecha a
      // la izquierda, el muro en talud que baja desde ella, el bloque más alto que
      // aloja el arco de herradura y la larga muralla almenada a la derecha.
      // Sillares ocres en hiladas, con manchas claras de las reparaciones.
      var c = '#c9a46c', luz = light(c, .12), som = dark(c, .2), base = '#b09068';
      function hiladas(x, y, w, h, col) { piedra(b, x, y, w, h, col); for (var j = y + 2; j < y + h; j += 4) b.rect(x, j, w, 1, light(col, .07)); }
      // muralla de la derecha, en sombra
      hiladas(56, 34, W - 56, H - 34, som); almenas(b, 56, 34, W - 56, som);
      // bloque del arco, más alto que el talud
      hiladas(36, 26, 21, H - 26, c); almenas(b, 37, 26, 20, c); b.rect(36, 26, 2, H - 26, luz);
      b.rect(41, 38, 12, H - 38, dark(c, .1)); b.rect(41, 38, 12, 1, light(c, .2));
      b.ellipse(47, 46, 5, 5, '#2e2219'); b.rect(43, 46, 9, H - 46, '#2e2219');
      b.set(42, 47, dark(c, .1)); b.set(52, 47, dark(c, .1));
      // talud: muro inclinado que baja de la torre al parapeto almenado
      for (var y = 0; y < 16; y++) { var x0 = 18 + Math.round(y * .9); b.rect(18, 18 + y, x0 - 18 + 2, 1, luz); }
      hiladas(18, 34, 18, H - 34, luz); almenas(b, 26, 34, 10, luz);
      for (var y1 = 0; y1 < 16; y1++) b.set(18 + Math.round(y1 * .9) + 1, 18 + y1, light(c, .3));
      // torre alta y estrecha, con banderas en lo alto
      hiladas(6, 6, 13, H - 6, luz); almenas(b, 6, 6, 13, luz);
      b.rect(6, 6, 3, H - 6, c); b.rect(6, 5, 13, 1, light(c, .3));
      b.rect(10, 20, 6, 3, light(c, .22)); b.rect(9, 36, 7, 2, light(c, .22)); b.rect(12, 48, 5, 2, light(c, .22));
      [[8, 0, '#3a9a4a'], [12, 0, '#d83a3a'], [16, 0, '#f4f4f4']].forEach(function (f) { b.rect(f[0], f[1], 1, 4, '#6a6a6a'); b.rect(f[0] + 1, f[1], 2, 2, f[2]); });
      // zócalo de roca del alcor bajo la torre
      for (var x2 = 2; x2 < 34; x2++) { var hb = 3 + Math.round(hash(x2, 5, 2) * 3); b.rect(x2, H - hb, 1, hb, base); }
      // ciprés junto al arco
      for (var k = 0; k < 26; k++) { var cw = k < 3 ? 1 : k < 8 ? 2 : 3; b.rect(59 - (cw >> 1), H - 28 + k, cw, 1, k % 3 ? '#2f5a2a' : '#3f7234'); }
    }],
    alcazar_puerta_sevilla: [4, 6, function (b, W, H) {
      // Encuadre cercano del mismo conjunto: la torre alta y estrecha del alcázar
      // de la Puerta de Sevilla como protagonista, con el talud y el bloque del arco.
      var c = '#c9a46c', luz = light(c, .12), som = dark(c, .2), base = '#b09068';
      function hiladas(x, y, w, h, col) { piedra(b, x, y, w, h, col); for (var j = y + 2; j < y + h; j += 4) b.rect(x, j, w, 1, light(col, .07)); }
      hiladas(40, 52, W - 40, H - 52, c); almenas(b, 41, 52, W - 41, c); b.rect(40, 52, 2, H - 52, luz);
      b.rect(45, 66, 14, H - 66, dark(c, .1)); b.rect(45, 66, 14, 1, light(c, .2));
      b.ellipse(52, 75, 5, 5, '#2e2219'); b.rect(48, 75, 9, H - 75, '#2e2219');
      for (var y = 0; y < 30; y++) b.rect(26, 26 + y, 2 + Math.round(y * .5), 1, luz);
      for (var y1 = 0; y1 < 30; y1++) b.set(27 + Math.round(y1 * .5), 26 + y1, light(c, .3));
      hiladas(26, 56, 14, H - 56, luz); almenas(b, 30, 56, 10, luz);
      hiladas(8, 12, 19, H - 12, luz); almenas(b, 8, 12, 19, luz);
      b.rect(8, 12, 4, H - 12, c); b.rect(8, 11, 19, 1, light(c, .3));
      b.rect(13, 32, 9, 4, light(c, .22)); b.rect(14, 56, 10, 3, light(c, .22)); b.rect(12, 78, 8, 3, light(c, .22));
      [[11, 2, '#3a9a4a'], [17, 1, '#d83a3a'], [23, 2, '#f4f4f4']].forEach(function (f) { b.rect(f[0], f[1], 1, 9, '#6a6a6a'); b.rect(f[0] + 1, f[1], 4, 3, f[2]); });
      for (var x2 = 2; x2 < 40; x2++) { var hb = 4 + Math.round(hash(x2, 7, 2) * 4); b.rect(x2, H - hb, 1, hb, base); }
    }],
    alcazar_arriba: [6, 5, function (b, W, H) {
      // Alcázar de Arriba o del Rey Don Pedro: torre arruinada y lienzos rotos a la
      // izquierda y el largo edificio del Parador sobre el escarpe del alcor.
      var c = '#c99e64', luz = light(c, .12), roca = '#a99272';
      for (var x = 0; x < W; x++) { var y = 56 + Math.round(Math.sin(x / 7) * 2 + hash(x, 3, 1) * 3); b.rect(x, y, 1, H - y, roca); }
      for (var i = 0; i < 40; i++) b.set(hash(i, 1, 7) * W, 60 + hash(1, i, 7) * 20, i % 3 ? dark(roca, .2) : light(roca, .15));
      [[10, 64, 6], [40, 70, 5], [78, 66, 7]].forEach(function (m) { b.ellipse(m[0], m[1], m[2], m[2] - 2, '#4f7a3a'); });
      piedra(b, 22, 36, 20, 22, c); for (var k = 0; k < 20; k += 3) b.rect(22 + k, 33 + (k % 2), 2, 3 + (k % 6 ? 0 : 2), c);
      piedra(b, 5, 12, 18, 46, luz); b.rect(5, 12, 3, 46, c);
      [[5, 2], [9, 0], [14, 3], [19, 1]].forEach(function (q) { b.rect(q[0], 12 - 3 + q[1], 3, 3 - q[1] + 1, luz); });
      b.rect(20, 7, 3, 6, luz); b.rect(12, 26, 2, 4, '#2a2a3a');
      piedra(b, 40, 28, W - 42, 30, '#c8985c'); b.rect(40, 28, W - 42, 1, light('#c8985c', .2));
      b.rect(38, 24, W - 38, 4, '#7a4a32'); b.rect(38, 24, W - 38, 1, '#9a5a3a');
      for (var x2 = 44; x2 < W - 3; x2 += 7) { b.rect(x2, 21, 2, 3, '#e8d8b8'); b.set(x2, 20, '#7a4a32'); }
      b.rect(42, 29, W - 46, 3, '#3a2a22'); for (var x3 = 44; x3 < W - 4; x3 += 3) b.rect(x3, 29, 1, 3, '#8a6a4a');
      for (var a = 0; a < 5; a++) puertaArco(b, 45 + a * 5, 44, 3, 6, '#2a2a3a');
      for (var r = 0; r < 3; r++) for (var w = 0; w < 6; w++) ventana(b, 72 + w * 4, 36 + r * 6, 2, 3);
      for (var w3 = 0; w3 < 5; w3++) ventana(b, 44 + w3 * 5, 48, 2, 3);
    }],
    santa_maria_campana: [5, 6, function (b, W, H) {
      // Foto de la ficha municipal: fachada de ladrillo con frontón entre dos torres
      // desiguales (la derecha, más alta, con chapitel de azulejos), y portada
      // de dos cuerpos en blanco y almagra con el reloj sobre la puerta.
      var lad = '#c79a74', ll = light(lad, .12), ls = dark(lad, .16), cal = '#f6efe2', alm = '#b8453a', az = '#3a6ab8';
      // alas laterales encaladas con fajas de almagra
      [[0, 14], [W - 14, 14]].forEach(function (a, k) {
        b.rect(a[0], 58, a[1], H - 58, cal); b.rect(a[0], 58, a[1], 2, alm); b.rect(a[0], 66, a[1], 1, alm);
        b.rect(k ? a[0] : a[0] + a[1] - 2, 60, 2, H - 60, alm);
        b.rect(k ? a[0] + 10 : a[0] + 2, 54, 2, 4, alm); b.set(k ? a[0] + 10 : a[0] + 2, 53, cal);
        b.ellipse(a[0] + 7, 63, 2, 2, alm); b.set(a[0] + 7, 63, cal);
      });
      // cuerpo de ladrillo
      b.rect(14, 38, W - 28, H - 38, lad);
      for (var j = 40; j < H; j += 3) for (var i = 15 + (j % 6 ? 2 : 0); i < W - 14; i += 4) b.set(i, j, ls);
      b.rect(13, 37, W - 26, 2, ll);
      [[18, 44], [61, 44]].forEach(function (p) { b.ellipse(p[0], p[1], 2, 2, cal); b.set(p[0], p[1], ls); });
      [[19, 50], [59, 50]].forEach(function (p) { b.rect(p[0], p[1], 2, 4, '#3a2e2a'); b.rect(p[0] - 1, p[1] - 1, 4, 1, cal); });
      // frontón triangular
      for (var y = 0; y < 13; y++) { var pw = 2 + y * 4; b.rect(40 - pw / 2, 25 + y, pw, 1, lad); b.set(40 - pw / 2, 25 + y, ll); b.set(40 + pw / 2 - 1, 25 + y, ll); }
      b.ellipse(40, 32, 2, 2, ll); b.rect(39, 22, 2, 3, ll);;
      b.rect(26, 33, 2, 2, cal); b.rect(52, 33, 2, 2, cal);
      // torre izquierda (más baja y estrecha) con cupulín
      piedra(b, 16, 22, 10, 16, lad); b.rect(15, 22, 12, 2, ll); b.rect(15, 30, 12, 1, ll);
      puertaArco(b, 21, 30, 4, 6, '#2e2622'); b.rect(20, 27, 2, 2, '#c9902a');
      b.ellipse(21, 20, 4, 2, ls); b.rect(19, 15, 4, 5, lad); b.ellipse(21, 15, 2, 2, ll); b.rect(21, 11, 1, 3, '#5a4a40');
      // torre derecha (más alta) con chapitel de azulejos azules y blancos
      piedra(b, 50, 14, 15, 24, lad); b.rect(49, 14, 17, 2, ll); b.rect(49, 26, 17, 1, ll);
      b.rect(52, 16, 2, 10, cal); b.rect(61, 16, 2, 10, cal);
      puertaArco(b, 57.5, 26, 5, 8, '#2e2622'); b.rect(56, 21, 3, 3, '#c9902a');
      for (var t = 0; t < 8; t++) { var w2 = 12 - t * 1.3; b.rect(57.5 - w2 / 2, 13 - t, w2, 1, t % 2 ? az : cal); }
      b.rect(57, 3, 1, 3, '#5a4a40'); b.rect(56, 4, 3, 1, '#5a4a40');
      b.rect(51, 12, 1, 2, cal); b.rect(64, 12, 1, 2, cal);
      // portada, cuerpo alto: hornacina con el reloj y balconcillo
      b.rect(28, 46, 24, 24, cal); b.ellipse(40, 47, 12, 6, cal);
      b.ellipse(40, 47, 9, 4, alm); b.ellipse(40, 47, 7, 3, cal);
      b.rect(30, 50, 3, 20, alm); b.rect(47, 50, 3, 20, alm);
      b.rect(26, 48, 2, 22, alm); b.rect(52, 48, 2, 22, alm);
      b.rect(34, 51, 12, 13, alm); b.rect(35, 52, 10, 12, cal);
      b.ellipse(40, 57, 4, 4, '#3a3a40'); b.ellipse(40, 57, 3, 3, '#ffffff'); b.rect(40, 55, 1, 3, '#2a2a30'); b.rect(40, 57, 2, 1, '#2a2a30');
      b.rect(34, 64, 12, 1, alm); for (var r2 = 35; r2 < 46; r2 += 2) b.rect(r2, 65, 1, 3, '#7a3a30'); b.rect(33, 68, 14, 1, alm);
      [26, 53].forEach(function (x) { b.rect(x, 43, 1, 3, cal); b.set(x, 42, alm); });
      // cornisa y cuerpo bajo: columnas de almagra pareadas y arco de medio punto
      b.rect(22, 70, 36, 3, cal); b.rect(22, 72, 36, 1, dark(cal, .15));
      b.rect(23, 73, 34, 19, cal);
      [24, 28, 49, 53].forEach(function (x) { b.rect(x, 74, 3, 18, alm); b.rect(x, 74, 1, 18, light(alm, .2)); b.rect(x - 1, 73, 5, 1, dark(cal, .12)); });
      puertaArco(b, 40, 92, 13, 19, '#b9a48a'); puertaArco(b, 40, 92, 10, 17, '#5a3a24');
      b.rect(40, 77, 1, 15, '#3e2818'); for (var d = 80; d < 92; d += 3) b.rect(35, d, 10, 1, '#4a3020');
      b.rect(21, 92, 38, 4, '#ddd2bf'); b.rect(21, 92, 38, 1, '#ffffff');
    }],
    torre_homenaje: [3, 5, function (b, W, H) {
      // Torre del Homenaje de Estepa (foto del alcázar): prisma alto y liso de
      // sillería caliza clara, con una moldura bajo el remate, sin almenas, y una
      // ventanita alta; a sus pies, lienzos arruinados y peñascos del cerro.
      var c = '#d9d0bc', cl = light(c, .1), cs = dark(c, .16), roca = '#bdb39c';
      piedra(b, 9, 6, 28, 62, c); b.rect(9, 6, 5, 62, cs); b.rect(33, 6, 4, 62, cl);
      for (var j = 9; j < 68; j += 4) b.rect(14, j, 19, 1, light(c, .05));
      b.rect(8, 4, 30, 2, cl); b.rect(8, 10, 30, 1, cs); b.rect(9, 6, 28, 1, cl);
      b.rect(21, 18, 3, 5, '#3a3430'); b.rect(26, 18, 3, 5, '#3a3430'); b.rect(20, 23, 10, 1, cl);
      b.rect(23, 44, 2, 4, '#3a3430');
      // muro arruinado a la derecha y peñascos al pie
      piedra(b, 36, 40, 12, 28, dark(c, .06)); [[36, 38], [39, 36], [43, 39], [46, 41]].forEach(function (q) { b.rect(q[0], q[1], 2, 40 - q[1] + 1, dark(c, .06)); });
      for (var x = 0; x < W; x++) { var y = 64 + Math.round(Math.sin(x / 4) * 2 + hash(x, 9, 2) * 3); b.rect(x, y, 1, H - y, roca); }
      [[6, 70, 6], [24, 73, 8], [42, 70, 6]].forEach(function (m) { b.ellipse(m[0], m[1], m[2], m[2] - 2, light(roca, .1)); b.ellipse(m[0] + 1, m[1] + 2, m[2] - 2, m[2] - 4, dark(roca, .12)); });
    }],
    iglesia: [5, 6, function (b, W, H, o) {
      var cal = o.cal || '#f6f1e6', oc = o.ocre || '#d9a441';
      b.rect(6, 34, W - 12, H - 34, cal); tejado(b, 10, 28, W - 20, 6, '#c0583a');
      b.rect(W / 2 - 12, 6, 24, H - 6, cal); b.rect(W / 2 - 12, 6, 24, 3, oc); b.rect(W / 2 - 12, 6, 2, H - 6, oc); b.rect(W / 2 + 10, 6, 2, H - 6, oc);
      // espadaña con campana
      b.rect(W / 2 - 7, 0, 14, 8, cal); b.ellipse(W / 2, 4, 3, 3, '#2a2a3a'); b.rect(W / 2 - 1, 3, 3, 3, '#d9a441');
      b.ellipse(W / 2, 22, 4, 4, '#6a4a8a'); b.ellipse(W / 2, 22, 2, 2, '#e0c060');
      puertaArco(b, W / 2, H, 12, 22, '#5a3018'); b.rect(W / 2 - 8, H - 24, 16, 2, oc);
      ventana(b, 14, 44, 4, 10); ventana(b, W - 18, 44, 4, 10);
    }],
    torre_barroca: [2, 7, function (b, W, H) {
      var c = '#e8b07a'; b.rect(6, 40, W - 12, H - 40, c); b.rect(6, 40, 2, H - 40, dark(c, .15));
      b.rect(4, 26, W - 8, 16, '#f4efe0'); for (var i = 0; i < 3; i++) b.rect(7 + i * 7, 29, 4, 9, '#2a2a3a'); b.rect(11, 33, 2, 3, '#d9a441');
      for (var j = 0; j < 4; j++) for (var k = 0; k < 6; k++) b.set(5 + k * 4 + (j % 2) * 2, 18 + j * 2, '#2a5aa8');
      b.rect(6, 16, W - 12, 10, '#f4efe0'); for (var m = 0; m < 5; m++) b.rect(7 + m * 4, 18 + (m % 2) * 3, 2, 2, m % 2 ? '#2a5aa8' : '#f2c14e');
      b.rect(10, 6, W - 20, 10, '#2a7ab8'); b.rect(11, 7, 2, 8, '#4a9ad8'); b.rect(14, 0, 4, 7, '#d9a441'); b.rect(15, -1, 2, 2, '#f2c14e');
      b.rect(10, 60, W - 20, 12, '#3a2618');
    }],
    // Tres campanarios de Écija, cada uno según su foto de referencia
    torre_san_juan: [2, 7, function (b, W, H) {
      // San Juan: caña de ladrillo rosado con una ventana de marco labrado y tres
      // cuerpos que se estrechan, cubiertos de cerámica blanca y azul, con
      // pináculos en las esquinas y veleta.
      var lad = '#e4b494', ll = light(lad, .12), ls = dark(lad, .16), bl = '#f6f0e4', az = '#2f5fae', os = '#2e2622';
      b.rect(7, 58, 18, H - 58, lad); b.rect(7, 58, 3, H - 58, ls);
      for (var j = 61; j < H; j += 3) for (var i = 9 + (j % 6 ? 2 : 0); i < 25; i += 4) b.set(i, j, ls);
      // ventana con marco blanco labrado a media caña
      b.rect(12, 76, 8, 13, bl); b.rect(13, 74, 6, 2, bl); b.set(16, 72, bl); b.set(15, 73, bl); b.set(16, 73, bl);
      b.rect(14, 79, 4, 7, os); b.rect(13, 88, 6, 2, bl); b.set(12, 90, az); b.set(19, 90, az); b.rect(15, 90, 2, 3, bl);
      // primer cuerpo de campanas, con dos arcos por cara
      b.rect(5, 55, 22, 3, bl); b.rect(5, 57, 22, 1, az);
      b.rect(6, 35, 20, 20, lad);
      [10, 18].forEach(function (x) { b.rect(x - 3, 37, 7, 16, bl); puertaArco(b, x + .5, 52, 4, 12, os); b.set(x, 47, '#c9902a'); b.set(x + 1, 47, '#c9902a'); });
      for (var y = 37; y < 54; y += 2) { b.set(6, y, az); b.set(25, y, az); b.set(15, y + 1, az); b.set(16, y, az); }
      b.rect(5, 33, 22, 2, bl); for (var k = 6; k < 26; k += 2) b.rect(k, 30, 1, 3, bl); b.rect(5, 29, 22, 1, bl);
      [5, 25].forEach(function (x) { b.rect(x, 25, 2, 4, bl); b.set(x, 24, az); });
      // segundo cuerpo
      b.rect(9, 18, 14, 11, lad); b.rect(12, 19, 8, 9, bl); puertaArco(b, 16, 28, 4, 8, os);
      for (var y2 = 19; y2 < 29; y2 += 2) { b.set(9, y2, az); b.set(22, y2, az); }
      b.rect(8, 17, 16, 1, bl); b.set(8, 15, bl); b.set(23, 15, bl); b.set(8, 16, az); b.set(23, 16, az);
      // linterna, cupulín y veleta
      b.rect(12, 9, 8, 8, bl); b.rect(14, 11, 4, 5, os); b.rect(12, 9, 8, 1, az);
      b.ellipse(16, 8, 4, 2, lad); b.ellipse(16, 6, 2, 2, ll); b.rect(16, 0, 1, 5, '#4a4048'); b.rect(14, 2, 4, 1, '#4a4048');
    }],
    torre_santa_cruz: [2, 7, function (b, W, H) {
      // Santa Cruz: caña alta y lisa de ladrillo claro con huecos pequeños,
      // cinturón de balaustres blancos, cuerpo de campanas con arcos, jarrones en
      // las esquinas y un segundo cuerpo pequeño con cupulín.
      var lad = '#d8c49c', ll = light(lad, .12), ls = dark(lad, .14), bl = '#f2ece0', os = '#2e2622', br = '#4f7a52', rj = '#b98660', rl = light(rj, .12), rs = dark(rj, .16); // la parte alta es de ladrillo más rojizo
      b.rect(7, 50, 18, H - 50, lad); b.rect(7, 50, 3, H - 50, ls);
      for (var j = 54; j < H; j += 6) b.rect(10, j, 15, 1, ll);
      b.rect(10, 96, 15, 4, light(lad, .2)); b.rect(12, 70, 12, 3, light(lad, .2));
      b.rect(13, 60, 4, 4, bl); b.rect(14, 61, 2, 2, os); b.ellipse(15, 80, 2, 2, bl); b.set(15, 80, os); b.ellipse(15, 92, 2, 2, ls);
      // cinturón de balaustres
      b.rect(5, 46, 22, 4, bl); for (var k = 6; k < 26; k += 2) b.set(k, 48, ls); b.rect(5, 49, 22, 1, ls);
      // cuerpo de campanas
      b.rect(7, 30, 18, 16, rj); b.rect(7, 30, 2, 16, rs);
      [11, 19].forEach(function (x) { puertaArco(b, x + .5, 45, 5, 13, bl); puertaArco(b, x + .5, 45, 3, 12, os); b.rect(x, 39, 2, 3, br); });
      b.rect(15, 32, 2, 13, rl);
      b.rect(5, 27, 22, 3, bl); b.rect(5, 29, 22, 1, ls);
      [5, 25].forEach(function (x) { b.rect(x, 23, 2, 4, rj); b.ellipse(x + 1, 22, 1, 1, rj); b.set(x + 1, 20, rs); });
      // segundo cuerpo y cupulín
      b.rect(10, 16, 12, 11, rj); puertaArco(b, 16, 26, 5, 9, bl); puertaArco(b, 16, 26, 3, 8, os); b.rect(15, 21, 2, 2, br);
      b.rect(9, 14, 14, 2, bl); b.set(9, 12, rj); b.set(22, 12, rj);
      b.ellipse(16, 12, 5, 3, rs); b.ellipse(16, 11, 3, 2, rl); b.rect(15, 6, 2, 3, rj); b.rect(16, 1, 1, 5, '#4a4048'); b.rect(14, 3, 5, 1, '#4a4048');
    }],
    torre_santa_maria_ecija: [2, 7, function (b, W, H) {
      // Santa María: caña de ladrillo crema con ventanas de marco barroco y
      // balconcillo, cuerpo de campanas con fajas de azulejo azul y blanco entre
      // los arcos, balaustrada y cuerpo octogonal con cúpula y cruz.
      var lad = '#e2cfa8', ll = light(lad, .12), ls = dark(lad, .15), bl = '#f6f0e4', az = '#24489a', os = '#2e2622';
      b.rect(7, 52, 18, H - 52, lad); b.rect(7, 52, 3, H - 52, ls);
      for (var j = 55; j < H; j += 3) for (var i = 9 + (j % 6 ? 2 : 0); i < 25; i += 4) b.set(i, j, ls);
      [62, 88].forEach(function (y) {
        b.rect(12, y, 8, 11, bl); b.set(16, y - 2, bl); b.rect(14, y - 1, 4, 1, bl);
        b.rect(14, y + 3, 4, 5, os); b.rect(11, y + 9, 10, 1, '#3a3438'); for (var r = 12; r < 21; r += 2) b.set(r, y + 10, '#3a3438');
        b.rect(13, y + 11, 6, 2, bl); b.set(16, y + 13, bl);
      });
      // cornisa y cuerpo de campanas con fajas de azulejo
      b.rect(5, 50, 22, 2, bl); b.rect(5, 52, 22, 1, ls);
      b.rect(6, 32, 20, 18, bl);
      [9.5, 16, 22.5].forEach(function (x) { puertaArco(b, x, 49, 3, 13, os); });
      [6, 12, 18, 24].forEach(function (x) { for (var y = 33; y < 50; y++) { b.set(x, y, (y + x) % 2 ? az : bl); b.set(x + 1, y, (y + x) % 2 ? bl : az); } });
      b.rect(6, 32, 20, 1, az);
      b.rect(5, 29, 22, 3, bl); for (var k = 6; k < 26; k += 2) b.set(k, 30, ls);
      [5, 25].forEach(function (x) { b.rect(x, 25, 2, 4, bl); b.set(x, 24, az); b.set(x + 1, 24, az); });
      // cuerpo octogonal, cúpula, linterna y cruz
      b.rect(9, 17, 14, 12, lad); b.rect(9, 17, 2, 12, bl); b.rect(21, 17, 2, 12, bl);
      puertaArco(b, 16, 28, 5, 9, bl); puertaArco(b, 16, 28, 3, 8, os);
      b.rect(8, 16, 16, 1, bl);
      b.ellipse(16, 15, 6, 4, ls); for (var t = 0; t < 4; t++) b.rect(12 + t * 2, 12, 1, 4, t % 2 ? az : bl);
      b.rect(14, 8, 4, 4, bl); b.rect(15, 9, 2, 2, os); b.ellipse(16, 7, 2, 1, ls);
      b.rect(16, 0, 1, 6, '#4a4048'); b.rect(14, 2, 5, 1, '#4a4048');
    }],
    santa_maria_estepa: [5, 6, function (b, W, H) {
      // Santa María la Mayor, en lo alto del cerro de San Cristóbal (foto de su
      // ficha): torre de ladrillo con fajas de piedra, cuerpo de campanas,
      // balaustrada y cuerpo octogonal con chapitel, junto a la nave de
      // sillarejo con hastial y el cuerpo alto de ladrillo del crucero.
      var lad = '#b98a5e', ll = light(lad, .12), ls = dark(lad, .18), pi = '#cbbfa6', pl = light(pi, .14), ps = dark(pi, .16), teja = '#9a5a40', os = '#2e2622';
      // cuerpo alto del crucero, de ladrillo
      b.rect(34, 46, 32, 20, lad); for (var y = 0; y < 12; y++) b.rect(50 - 2 - y * 1.4, 34 + y, 4 + y * 2.8, 1, y ? lad : ll);
      b.rect(32, 45, 36, 2, ls); b.rect(34, 46, 3, 20, pi); b.rect(63, 46, 3, 20, pi);
      // tejados de la nave
      b.rect(20, 60, 18, 5, teja); for (var k = 21; k < 38; k += 3) b.set(k, 62, dark(teja, .25));
      // hastial de sillarejo
      for (var y2 = 0; y2 < 16; y2++) b.rect(58 - 2 - y2 * 1.25, 50 + y2, 4 + y2 * 2.5, 1, pi);
      b.rect(38, 66, 40, H - 66, pi); b.rect(20, 65, 18, H - 65, pi);
      for (var j = 52; j < H; j += 3) for (var i = 21 + (j % 6 ? 3 : 0); i < 78; i += 6) if (j >= 65 || Math.abs(i - 58) < (j - 50) * 1.25) b.rect(i, j, 4, 1, (i + j) % 4 ? pl : ps);
      b.line(38, 66, 58, 50, light(pi, .25)); b.line(58, 50, 78, 66, ps);
      ventana(b, 44, 80, 3, 4); ventana(b, 30, 78, 3, 4); b.rect(57, 58, 2, 2, os);
      puertaArco(b, 66, H, 7, 13, ps); puertaArco(b, 66, H, 5, 12, '#7a3a2a');
      // torre: caña de ladrillo con fajas de piedra
      b.rect(4, 40, 17, H - 40, lad); b.rect(4, 40, 3, H - 40, ls);
      for (var j2 = 43; j2 < H; j2 += 3) for (var i2 = 7 + (j2 % 6 ? 2 : 0); i2 < 21; i2 += 4) b.set(i2, j2, ls);
      [50, 64, 78, 92].forEach(function (y) { b.rect(3, y, 19, 2, pl); });
      b.rect(2, 37, 21, 3, pl); b.rect(2, 39, 21, 1, ps);
      // cuerpo de campanas
      b.rect(5, 22, 15, 15, lad); b.rect(5, 22, 2, 15, ls); b.rect(18, 22, 2, 15, ll);
      puertaArco(b, 12.5, 35, 6, 11, pl); puertaArco(b, 12.5, 35, 4, 10, os); b.rect(11, 29, 3, 3, '#c9902a');
      // balaustrada y pináculos
      b.rect(3, 19, 19, 3, pl); for (var k2 = 4; k2 < 22; k2 += 2) b.set(k2, 20, ps);
      [3, 20].forEach(function (x) { b.rect(x, 15, 2, 4, pl); b.set(x, 14, ps); });
      // cuerpo octogonal y chapitel
      b.rect(7, 9, 11, 10, lad); b.rect(7, 9, 2, 10, ls); puertaArco(b, 12.5, 18, 3, 7, os);
      b.rect(6, 8, 13, 1, pl);
      for (var t = 0; t < 7; t++) b.rect(12.5 - (5 - t * .7), 7 - t, 2 * (5 - t * .7), 1, t % 2 ? ls : lad);
      b.rect(12, 0, 1, 2, '#4a4048');
    }],
    arco_rosa: [5, 4, function (b, W, H) {
      // Arco de la Rosa o Puerta de Sevilla de Marchena (foto de referencia): dos
      // torres cuadradas con merlones de remate piramidal, el paño central más
      // bajo y retranqueado con el arco de medio punto y una hornacina encima, y
      // la muralla que sigue a la derecha con cipreses recortados.
      var c = '#d2ad6c', cl = light(c, .12), cs = dark(c, .18);
      function picos(x, y, w, col) { for (var i = 0; i + 3 <= w; i += 6) { b.rect(x + i, y - 4, 4, 4, col); b.rect(x + i + 1, y - 6, 2, 2, col); } }
      piedra(b, 62, 22, W - 62, H - 22, cs); b.rect(62, 22, W - 62, 1, c);
      [[66, 34], [74, 30]].forEach(function (q) { b.rect(q[0], q[1], 4, H - q[1], '#2f5a2a'); b.rect(q[0] + 1, q[1] - 1, 2, 1, '#2f5a2a'); b.rect(q[0], q[1] + 3, 1, H - q[1] - 3, '#3f7234'); });
      piedra(b, 33, 18, 15, H - 18, dark(c, .1)); picos(34, 18, 14, dark(c, .1));
      [[16, 8, 18], [47, 10, 16]].forEach(function (t, k) {
        piedra(b, t[0], t[1], t[2], H - t[1], c); picos(t[0], t[1], t[2], c);
        b.rect(k ? t[0] + t[2] - 3 : t[0], t[1], 3, H - t[1], k ? cl : cs);
        b.rect(t[0] + (k ? 6 : 9), t[1] + 10, 1, 3, '#3a2a22');
      });
      // hornacina con azulejo sobre el arco
      b.rect(38, 30, 5, 7, cs); b.rect(39, 31, 3, 5, '#e8dcc0'); b.set(40, 33, '#2a5aa8'); b.rect(36, 37, 9, 1, cl);
      // arco de medio punto con rosca y escalones
      puertaArco(b, 40.5, H - 4, 11, 22, cl); puertaArco(b, 40.5, H - 4, 8, 20, '#3a2a22');
      b.rect(37, H - 12, 7, 8, '#d8a050');
      for (var e = 0; e < 4; e++) b.rect(35 - e, H - 4 + e, 11 + e * 2, 1, e % 2 ? '#b8b0a0' : '#d0c8b8');
    }],
    palacio: [5, 4, function (b, W, H) {
      b.rect(2, 12, W - 4, H - 12, '#f0e4cc'); tejas(b, 0, 6, W, 7, '#b8503a'); b.rect(2, H - 4, W - 4, 4, '#a85a3a');
      b.rect(W / 2 - 12, 12, 24, H - 12, '#c8783a'); b.rect(W / 2 - 10, 14, 20, 2, '#f2c14e');
      ventana(b, W / 2 - 4, 20, 8, 10, true); b.rect(W / 2 - 8, 30, 16, 2, '#1a1a22');
      puertaArco(b, W / 2, H, 12, 20, '#4a2614'); ventana(b, 8, 22, 6, 10, true); ventana(b, W - 14, 22, 6, 10, true);
      b.rect(W / 2 - 2, 8, 4, 5, '#f2c14e');
    }],
    puerta: [5, 4, function (b, W, H, o) {
      var c = o.piedra || '#c8a26a'; piedra(b, 0, 12, W, H - 12, c); almenas(b, 0, 12, W, c);
      piedra(b, 0, 2, 18, H - 2, light(c, .1)); almenas(b, 0, 2, 18, light(c, .1)); piedra(b, W - 18, 2, 18, H - 2, light(c, .1)); almenas(b, W - 18, 2, 18, light(c, .1));
      puertaArco(b, W / 2, H, 20, 34, '#2a1a10'); b.rect(W / 2 - 11, H - 34, 22, 2, dark(c, .3));
      for (var i = -1; i <= 1; i++) b.rect(W / 2 + i * 6, H - 26, 1, 26, '#4a3424');
    }],
    necropolis: [3, 2, function (b, W, H) {
      for (var i = 0; i < 3; i++) { var x = 3 + i * 15; b.rect(x, 10, 11, 18, '#a8a090'); b.rect(x, 10, 11, 2, '#c8c0b0'); b.rect(x + 3, 14, 5, 8, '#5a5248'); }
      b.rect(0, 28, W, 4, '#8a8272');
    }],
    fuente: [2, 2, function (b, W, H) {
      b.ellipse(W / 2, 22, 14, 7, '#d0c4ac'); b.ellipse(W / 2, 21, 11, 5, '#3a7fd0'); b.ellipse(W / 2 - 3, 20, 4, 1, '#8ac4f4');
      b.rect(W / 2 - 2, 6, 4, 14, '#e0d4bc'); b.ellipse(W / 2, 7, 6, 2, '#d0c4ac'); b.rect(W / 2 - 1, 1, 2, 5, '#8ac4f4'); b.set(W / 2 - 3, 3, '#8ac4f4'); b.set(W / 2 + 3, 3, '#8ac4f4');
    }],
    almazara: [4, 3, function (b, W, H) {
      b.rect(2, 14, W - 4, H - 14, '#f2ead8'); tejas(b, 0, 6, W, 9, '#b8603a');
      b.rect(W / 2 - 5, H - 16, 10, 16, '#5a3a24');
      for (var i = 0; i < 3; i++) { var x = 6 + i * 6; b.ellipse(x + 2, H - 6, 3, 5, '#b8703a'); b.rect(x, H - 12, 4, 2, '#8a4a24'); }
      ventana(b, W - 16, 24, 8, 8, true);
    }],
    universidad: [7, 5, function (b, W, H) {
      var c = '#e8d8b8'; b.rect(14, 20, W - 28, H - 20, c); b.rect(14, 20, W - 28, 3, '#c8a26a');
      [0, W - 22].forEach(function (x) { b.rect(x, 12, 22, H - 12, c); b.ellipse(x + 11, 12, 10, 8, '#2a6ab8'); for (var k = 0; k < 8; k++) b.set(x + 4 + k * 2, 8 + (k % 2) * 2, '#f4efe0'); b.rect(x + 10, 0, 2, 5, '#d9a441'); ventana(b, x + 8, 30, 6, 10, true); });
      for (var i = 0; i < 5; i++) ventana(b, 24 + i * 14, 30, 6, 10, true);
      puertaArco(b, W / 2, H, 14, 24, '#4a2614'); b.rect(W / 2 - 10, H - 28, 20, 3, '#c8a26a');
    }],
    colegiata: [6, 6, function (b, W, H) {
      var c = '#c89a62'; piedra(b, 4, 24, W - 8, H - 24, c); tejado(b, 10, 16, W - 20, 8, '#a8503a');
      piedra(b, W - 26, 2, 20, H - 2, light(c, .1)); b.rect(W - 22, 8, 12, 10, '#2a2a3a'); b.rect(W - 18, 10, 4, 4, '#d9a441'); almenas(b, W - 26, 2, 20, light(c, .1));
      puertaArco(b, W / 2 - 8, H, 16, 28, '#4a2614'); b.ellipse(W / 2 - 8, 32, 5, 5, '#6a4a8a');
    }],
    molino: [4, 3, function (b, W, H, o, f) {
      b.rect(16, 10, W - 18, H - 10, '#e8d8b8'); tejas(b, 14, 4, W - 14, 8, '#b8603a'); ventana(b, 34, 22, 6, 8, true); b.rect(24, H - 14, 8, 14, '#5a3a24');
      var cx = 12, cy = 28, r = 12, a0 = (f || 0) * .4;
      b.ellipse(cx, cy, r, r, '#7a5a3a'); b.ellipse(cx, cy, r - 3, r - 3, null);
      for (var y = -r + 3; y <= r - 3; y++) for (var x = -r + 3; x <= r - 3; x++) if (x * x + y * y < (r - 3) * (r - 3)) b.clear(cx + x, cy + y);
      for (var k = 0; k < 8; k++) { var a = a0 + k / 8 * Math.PI * 2; b.line(cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, '#5a3a24'); b.rect(cx + Math.cos(a) * r - 1, cy + Math.sin(a) * r - 1, 3, 3, '#8a6a4a'); }
      b.rect(0, H - 6, 24, 6, '#3a7fd0'); b.rect(2 + (f || 0) % 4 * 4, H - 4, 4, 1, '#8ac4f4');
    }],
    anfiteatro: [8, 5, function (b, W, H) {
      b.ellipse(W / 2, H / 2 + 4, W / 2 - 1, H / 2 - 5, '#b8956a');
      for (var k = 0; k < 4; k++) b.ellipse(W / 2, H / 2 + 4, W / 2 - 4 - k * 6, H / 2 - 8 - k * 4, k % 2 ? '#c8a57a' : '#a8855a');
      b.ellipse(W / 2, H / 2 + 4, W / 2 - 30, H / 2 - 24, '#e8d29a');
      for (var a = 0; a < 24; a++) { var t = a / 24 * Math.PI * 2; b.rect(W / 2 + Math.cos(t) * (W / 2 - 3), H / 2 + 4 + Math.sin(t) * (H / 2 - 7), 2, 3, '#7a5a3a'); }
      b.rect(W / 2 - 4, H - 8, 8, 8, '#3a2618');
    }],
    columnas: [3, 3, function (b, W, H) {
      b.rect(0, H - 6, W, 6, '#c8c0b0');
      [4, 18, 32].forEach(function (x, i) { var h = [30, 38, 22][i]; b.rect(x, H - 6 - h, 8, h, '#e8e2d4'); b.rect(x, H - 6 - h, 2, h, '#c8c0b0'); b.rect(x - 1, H - 8 - h, 10, 3, '#f4efe4'); });
      b.rect(2, H - 46, 26, 4, '#e8e2d4');
    }],
    giralda: [3, 9, function (b, W, H) {
      var c = '#d8a070', cs = dark(c, .15);
      b.rect(8, 50, W - 16, H - 50, c); b.rect(8, 50, 3, H - 50, cs);
      for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) { var x = 13 + i * 6, y = 60 + j * 18; b.rect(x, y, 4, 8, '#b87a50'); b.ellipse(x + 2, y, 2, 2, '#b87a50'); }
      for (var m = 0; m < 3; m++) ventana(b, W / 2 - 2, 80 + m * 20, 4, 8);
      b.rect(6, 34, W - 12, 18, '#f0e4cc'); for (var k = 0; k < 4; k++) puertaArco(b, 11 + k * 9, 50, 5, 12, '#2a2a3a');
      b.rect(10, 22, W - 20, 13, '#f0e4cc'); b.rect(12, 25, 4, 8, '#2a2a3a'); b.rect(W - 16, 25, 4, 8, '#2a2a3a'); b.rect(10, 22, W - 20, 2, '#d9a441');
      b.rect(14, 12, W - 28, 11, '#f0e4cc'); b.rect(17, 14, 3, 6, '#2a2a3a'); b.rect(W - 20, 14, 3, 6, '#2a2a3a');
      b.ellipse(W / 2, 11, 5, 3, '#d9a441'); b.rect(W / 2 - 1, 2, 2, 8, '#a87a2a');
      b.rect(W / 2 - 3, 0, 6, 4, '#f2c14e'); b.rect(W / 2 + 2, 1, 3, 2, '#e8d48a'); // giraldillo
    }],
    torre_oro: [3, 5, function (b, W, H) {
      var c = '#e0b860'; b.rect(4, 30, W - 8, H - 30, c); b.rect(4, 30, 3, H - 30, dark(c, .15)); almenas(b, 4, 30, W - 8, c);
      b.rect(10, 14, W - 20, 17, light(c, .1)); almenas(b, 10, 14, W - 20, light(c, .1)); b.rect(14, 18, 3, 6, '#2a2a3a'); b.rect(W - 17, 18, 3, 6, '#2a2a3a');
      b.ellipse(W / 2, 10, 6, 4, '#e8c870'); b.rect(W / 2 - 1, 0, 2, 7, '#a87a2a');
      ventana(b, W / 2 - 2, 44, 4, 8); ventana(b, 10, 56, 3, 6); ventana(b, W - 13, 56, 3, 6); puertaArco(b, W / 2, H, 10, 14, '#3a2618');
    }],
    alcazar: [6, 4, function (b, W, H) {
      b.rect(0, 12, W, H - 12, '#f0e4cc'); b.rect(0, 12, W, 4, '#c8783a'); almenas(b, 0, 12, W, '#f0e4cc');
      for (var i = 0; i < 5; i++) { var x = 10 + i * 18; puertaArco(b, x, H, 12, 30, '#3a2a2a'); for (var k = 0; k < 6; k++) b.set(x - 6 + k * 2, H - 30 + (k % 2), '#2a5aa8'); }
      for (var j = 0; j < W; j += 4) b.rect(j, 18, 2, 2, '#2a5aa8');
    }],
    plaza_espana: [9, 5, function (b, W, H) {
      var c = '#c8683a';
      for (var i = 0; i < W - 20; i++) { var t = i / (W - 20), y = 26 - Math.round(Math.sin(t * Math.PI) * 12); b.rect(10 + i, y, 1, H - y, c); b.set(10 + i, y, '#e0884a'); if (i % 8 < 4 && i % 8 > 0) b.rect(10 + i, y + 6, 1, 6, '#2a2a3a'); }
      [0, W - 14].forEach(function (x) { b.rect(x, 4, 14, H - 4, c); b.rect(x + 3, 0, 8, 6, '#e0884a'); b.rect(x + 5, 10, 4, 8, '#2a2a3a'); b.rect(x + 2, 24, 10, 3, '#f4efe0'); });
      for (var k = 0; k < W - 28; k += 6) { b.rect(14 + k, H - 8, 5, 8, '#f4efe0'); b.rect(15 + k, H - 7, 3, 3, '#2a5aa8'); }
      b.rect(0, H - 2, W, 2, '#3a7fd0');
    }],
    alfareria: [3, 3, function (b, W, H) {
      b.rect(2, 14, W - 4, H - 14, '#f6f1e6'); tejas(b, 0, 6, W, 9, '#c0583a');
      for (var i = 0; i < 4; i++) { b.ellipse(8 + i * 10, 22, 4, 4, ['#2a5aa8', '#e0a020', '#3a9a4a', '#2a5aa8'][i]); b.ellipse(8 + i * 10, 22, 2, 2, '#f4efe0'); }
      b.rect(W / 2 - 4, H - 14, 8, 14, '#6a3a24'); b.ellipse(8, H - 5, 3, 4, '#c0623a'); b.ellipse(W - 8, H - 5, 3, 4, '#c0623a');
    }],
    puesto: [2, 2, function (b, W, H, o) {
      var c = o.toldo || '#d83a3a'; b.rect(2, 4, W - 4, 8, c); for (var i = 0; i < W - 4; i += 6) b.rect(2 + i, 4, 3, 8, '#f4efe0');
      b.rect(3, 12, 2, 18, '#6a4a2a'); b.rect(W - 5, 12, 2, 18, '#6a4a2a'); b.rect(2, 20, W - 4, 8, '#8a5a36');
      for (var k = 0; k < 4; k++) b.ellipse(7 + k * 6, 19, 2, 2, o.genero || '#f09a2a');
    }],
    campana: [3, 4, function (b, W, H) {
      // espadaña encalada con una gran campana de bronce
      b.rect(4, 10, W - 8, H - 10, '#f6f1e6'); b.rect(4, 10, W - 8, 2, '#d9a441'); b.rect(4, H - 4, W - 8, 4, '#d8cdb8');
      b.rect(W / 2 - 10, 2, 20, 10, '#f6f1e6'); b.rect(W / 2 - 3, 0, 6, 3, '#f6f1e6'); b.rect(W / 2 - 1, 0, 2, 2, '#d9a441');
      b.rect(W / 2 - 8, 14, 16, 22, '#2a2a3a');
      b.rect(W / 2 - 2, 15, 4, 3, '#8a5a1a'); b.ellipse(W / 2, 22, 5, 5, '#c9902a'); b.rect(W / 2 - 7, 22, 14, 9, '#c9902a');
      b.rect(W / 2 - 8, 30, 16, 3, '#a8701a'); b.rect(W / 2 - 4, 21, 2, 8, '#f2c14e'); b.ellipse(W / 2, 34, 2, 2, '#6a4a1a');
      puertaArco(b, W / 2, H, 10, 12, '#5a3018');
    }],
    observatorio: [3, 3, function (b, W, H) {
      // caseta de madera para observar aves, sobre pilotes
      b.rect(6, H - 10, 3, 10, '#6a4a2a'); b.rect(W - 9, H - 10, 3, 10, '#6a4a2a');
      b.rect(3, 14, W - 6, H - 22, '#9a6a3a'); for (var x = 3; x < W - 3; x += 4) b.rect(x, 14, 1, H - 22, '#7a5028');
      tejado(b, 1, 8, W - 2, 6, '#5a7a3a');
      b.rect(8, 20, W - 16, 4, '#2a1a10'); b.rect(10, 21, 3, 2, '#ffe28a'); b.rect(W - 14, 21, 3, 2, '#ffe28a');
      b.rect(W / 2 - 4, H - 12, 8, 4, '#d9c08a');
    }],
    ermita: [3, 3, function (b, W, H) {
      b.rect(6, 16, W - 12, H - 16, '#f6f1e6'); tejado(b, 10, 10, W - 20, 6, '#c0583a'); b.rect(W / 2 - 4, 2, 8, 9, '#f6f1e6'); b.rect(W / 2 - 1, 4, 2, 3, '#d9a441'); puertaArco(b, W / 2, H, 8, 14, '#5a3018');
    }]
  };

  var cacheB = {};
  function edificio(tipo, opt, f) {
    opt = opt || {}; var key = tipo + JSON.stringify(opt) + ':' + (f || 0);
    if (cacheB[key]) return cacheB[key];
    var d = EDIF[tipo] || EDIF.casa, W = d[0] * T, H = d[1] * T, b = new Buf(W, H);
    d[2](b, W, H, opt, f || 0); b.outline();
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; b.toCanvas(cv, 0, 0);
    return (cacheB[key] = { canvas: cv, w: d[0], h: d[1] });
  }

  /* ---------- Objetos: cofre (4 fotogramas de apertura), objeto brillante, corazón ---------- */
  function cofre(f, rareza) {
    var b = new Buf(T, T), c = rareza === 'legendaria' ? '#f2c14e' : rareza === 'epica' ? '#9a6be0' : '#a8642e', m = '#f2c14e';
    b.rect(2, 8, 12, 7, c); b.rect(2, 13, 12, 2, dark(c, .3)); b.rect(7, 8, 2, 7, m);
    var lift = [0, 2, 4, 5][f || 0];
    b.rect(2, 4 - lift, 12, 4, light(c, .1)); b.rect(2, 4 - lift, 12, 1, light(c, .3)); b.rect(7, 4 - lift, 2, 4, m);
    if (f) { b.rect(3, 8 - lift + 3, 10, 1, '#2a1a10'); if (f >= 2) { b.rect(5, 6, 6, 2, '#ffe28a'); } if (f === 3) { b.set(4, 2, '#ffffff'); b.set(11, 1, '#ffe28a'); b.set(8, 0, '#ffffff'); } }
    b.rect(7, 10, 2, 2, '#3a2a10'); b.outline(); return b;
  }
  function brillo(f, color) { var b = new Buf(T, T), c = color || '#ffe28a', r = [2, 3, 4, 3][f % 4]; b.rect(8 - r, 8, 2 * r + 1, 1, c); b.rect(8, 8 - r, 1, 2 * r + 1, c); b.set(8, 8, '#ffffff'); if (f % 2) { b.set(5, 5, c); b.set(11, 11, c); } return b; }
  function aCanvas(b) { var cv = document.createElement('canvas'); cv.width = b.w; cv.height = b.h; b.toCanvas(cv, 0, 0); return cv; }
  var cacheO = {};
  function objeto(tipo, f, extra) { var k = tipo + f + (extra || ''); if (!cacheO[k]) cacheO[k] = aCanvas(tipo === 'cofre' ? cofre(f, extra) : brillo(f, extra)); return cacheO[k]; }

  /* ---------- Vecinos (NPC): paletas para el mismo motor de personajes ---------- */
  var VECINOS = {
    maestra:   { skin: '#efc19b', hair: '#4a2a1a', pelo: 'melena', coat: '#3a6ab8', shirt: '#f4efe6', vestido: true, shoes: '#2a1d1d', acc: '#f2c14e', gafas: true, magia: '#fff' },
    alarife:   { skin: '#d9a27a', hair: '#3a2a20', pelo: 'corto', hat: 'gorro', hatC: '#8a6a3a', coat: '#8a5a36', shirt: '#e9dcc0', pants: '#4a3a2a', shoes: '#2a1d1d', acc: '#d9a441', barba: '#3a2a20', magia: '#fff' },
    abuela:    { skin: '#f0c6a2', hair: '#e8e4dc', pelo: 'mono', coat: '#2a2a34', shirt: '#f4efe6', vestido: true, shoes: '#1a1a20', acc: '#a8a8b8', magia: '#fff' },
    agricultor:{ skin: '#c8875a', hair: '#2a2020', pelo: 'corto', hat: 'boina', hatC: '#3a3a2a', coat: '#6a8a4a', shirt: '#e9dcc0', pants: '#4a5a7a', shoes: '#3a2418', acc: '#d9a441', magia: '#fff' },
    alumna:    { skin: '#f2c8aa', hair: '#6a3a1a', pelo: 'rizos', coat: '#d84a5a', shirt: '#ffffff', pants: '#2a3a6a', shoes: '#f4f4f4', acc: '#f2c14e', magia: '#fff' },
    alumno:    { skin: '#c48a5f', hair: '#1a1414', pelo: 'rizado', coat: '#3a9a5a', shirt: '#ffffff', pants: '#3a3a4a', shoes: '#f4f4f4', acc: '#f2c14e', magia: '#fff' },
    guardia:   { skin: '#efc19b', hair: '#3a2a20', pelo: 'corto', hat: 'gorro', hatC: '#5a5a6a', coat: '#7a7a8a', shirt: '#c8c8d0', pants: '#4a4a5a', shoes: '#1a1a20', acc: '#d83a3a', magia: '#fff' },
    alfarero:  { skin: '#d9a27a', hair: '#2a1a14', pelo: 'corto', coat: '#e8dcc0', shirt: '#2a5aa8', pants: '#6a4a2a', shoes: '#2a1d1d', acc: '#2a5aa8', barba: '#2a1a14', magia: '#fff' },
    molinera:  { skin: '#f0c4a0', hair: '#8a5a2a', pelo: 'largo', coat: '#e8e0c8', shirt: '#ffffff', vestido: true, shoes: '#5a3a24', acc: '#d83a3a', magia: '#fff' },
    romano:    { skin: '#d9a27a', hair: '#2a2020', pelo: 'corto', coat: '#f4efe6', shirt: '#f4efe6', vestido: true, shoes: '#8a5a32', acc: '#a83a3a', diadema: '#6a9a3a', magia: '#fff' },
    jardinero: { skin: '#c8875a', hair: '#e8e4dc', pelo: 'corto', hat: 'boina', hatC: '#2a5a3a', coat: '#3a7a4a', shirt: '#f4efe6', pants: '#5a4a3a', shoes: '#2a1d1d', acc: '#f09a2a', magia: '#fff' },
    pastelera: { skin: '#efc19b', hair: '#5a3a2a', pelo: 'mono', coat: '#f4efe6', shirt: '#f4efe6', vestido: true, shoes: '#5a3a24', acc: '#e0a020', magia: '#fff' }
  };
  function hojaVecino(id) { return S.hojaHeroe('vecino:' + id, VECINOS[id] || VECINOS.alumno); }

  root.GaloisEscenarios = { T: T, TILES: TILES, solido: solido, saltable: saltable, tile: tile, EDIF: EDIF, edificio: edificio, objeto: objeto, VECINOS: VECINOS, hojaVecino: hojaVecino };
})(window);
