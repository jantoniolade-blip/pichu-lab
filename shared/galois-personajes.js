/* =====================================================================
   GALOIS LEGACY · La medida del silencio · sprites de los personajes
   ---------------------------------------------------------------------
   Personajes del guion dibujados por código a escala de juego (32×44 los
   humanos, 44×52 la Sombra). Toman la lámina de reparto como referencia
   de silueta y color, sin recortarla: la lámina solo se usa como
   ilustración de escena (assets/galois/la-medida-del-silencio/retratos).

   API (window.GaloisPersonajes):
     tiene(id)                 -> ¿hay sprite propio?
     hoja(id, {fase})          -> hoja compatible con GaloisSprites.pintar
     ficha(id)                 -> {nombre, retrato, descripcion}
   Animaciones: idle, move (= walk), attack, hurt, defeat y, en los
   humanos, también las del héroe (walk, run, cast, victory...).
   ===================================================================== */
(function (root) {
  'use strict';
  var S = root.GaloisSprites;
  var RET = '../assets/galois/la-medida-del-silencio/retratos/';

  var FICHAS = {
    mascara_carrera: { nombre: 'La Máscara de la Carrera', retrato: RET + 'mascara.webp', descripcion: 'Colcha color vino, cara de trapo y cesta de mimbre. Finge cojear hasta que huye.' },
    sombra_aljibe: { nombre: 'La Sombra del Aljibe', retrato: RET + 'sombra.webp', descripcion: 'Un reflejo vertical con una escala de aforo torcida. Guarda la altura que alcanzó el agua.' },
    alonso_florindo: { nombre: 'Alonso Ruiz Florindo', retrato: RET + 'alonso.webp', descripcion: 'El eco del alarife: delantal de lino, mangas recogidas y una plomada de latón.' },
    leonor: { nombre: 'Leonor Rojas', retrato: null, descripcion: 'Una alumna con chaqueta corta e hilo rojo en la muñeca.' },
    dama_blanco: { nombre: 'La Dama de Blanco de Benamejí', retrato: RET + 'dama.webp', descripcion: 'Falda marfil y cinta azul anudada.' },
    octava_sombra: { nombre: 'La Octava Sombra', retrato: RET + 'octava.webp', descripcion: 'Siluetas de polvo superpuestas y una lazada de hilo rojo.' },
    mateo_aforador: { nombre: 'Mateo Rojas, el Aforador', retrato: RET + 'mateo.webp', descripcion: 'Abrigo verde oliva, libro cosido al forro y marcas de agua en el bajo.' }
  };

  /* Paletas de base (mismo dibujante que los matemáticos) */
  var PAL = {
    mascara_carrera: { skin: '#e9dcc4', hair: '#7a1f3a', pelo: 'mono', coat: '#7a1f3a', shirt: '#d9b36a', pants: '#4a2f4a', shoes: '#6a4a2a', acc: '#f08a2a', magia: '#f08a2a' },
    alonso_florindo: { skin: '#d9a27a', hair: '#4a3626', pelo: 'corto', barba: '#4a3626', coat: '#a8742c', shirt: '#efe4cc', pants: '#5a3a24', shoes: '#2a1d1d', acc: '#d9a441', magia: '#e8c46a' },
    leonor: { skin: '#e3b48e', hair: '#3a2418', pelo: 'rizos', coat: '#3f4c78', shirt: '#efe6d4', vestido: true, shoes: '#d8d0c0', acc: '#c8323a', magia: '#c8323a' },
    mateo_aforador: { skin: '#e0c0a0', hair: '#d8d4cc', pelo: 'corto', barba: '#c8c4bc', coat: '#5a6a34', shirt: '#d8ccb0', pants: '#3a3a2a', shoes: '#1a1a14', acc: '#d9a441', magia: '#9ab0c0' }
  };

  function bbox(b, pred) {
    var x0 = 99, y0 = 99, x1 = -1, y1 = -1;
    for (var y = 0; y < b.h; y++) for (var x = 0; x < b.w; x++) { var c = b.p[y * b.w + x]; if (c && pred(c)) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; } }
    return x1 < 0 ? null : { x0: x0, y0: y0, x1: x1, y1: y1, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  }
  function lado(dir) { return dir === 'left' ? -1 : dir === 'right' ? 1 : 0; }

  /* Detalles propios sobre el cuerpo base */
  var DETALLE = {
    mascara_carrera: function (b, P, anim, f, dir) {
      var piel = function (c) { return c === P.skin || c === S.dark(P.skin, .18); }, tope = bbox(b, piel), L = lado(dir);
      var cara = tope && bbox({ w: b.w, h: Math.min(b.h, tope.y0 + 10), p: b.p }, piel);
      if (cara && dir !== 'up') {
        // cara de trapo: tela con costuras y dos ojos
        b.rect(cara.x0, cara.y0, cara.w, cara.h, '#e9dcc4');
        for (var i = 0; i < cara.w; i += 3) b.set(cara.x0 + i, cara.y0 + cara.h - 1, '#b8a888');
        var ox = L ? (L < 0 ? cara.x0 + 2 : cara.x1 - 3) : cara.x0 + 2;
        b.rect(ox, cara.y0 + 4, 2, 2, '#2a1a24'); if (!L) b.rect(cara.x1 - 3, cara.y0 + 4, 2, 2, '#2a1a24');
        b.rect(cara.x0 + Math.floor(cara.w / 2) - 1, cara.y0 + 8, 2, 1, '#8a6a5a');
      }
      // gorro de pico con borla
      if (cara) { b.rect(cara.x0, cara.y0 - 2, cara.w, 3, '#7a1f3a'); b.line(cara.x0 + 2, cara.y0 - 2, cara.x0 + (L > 0 ? -2 : 8), cara.y0 - 6, '#a83a4a', 2); b.rect(cara.x0 + (L > 0 ? -3 : 8), cara.y0 - 7, 2, 2, '#f08a2a'); }
      // colcha vino sobre el hombro abultado (joroba)
      var cuerpo = bbox(b, function (c) { return c === P.coat || c === S.dark(P.coat, .28) || c === S.light(P.coat, .18); });
      if (cuerpo) {
        var hx = L > 0 ? cuerpo.x0 - 2 : L < 0 ? cuerpo.x1 - 3 : cuerpo.x1 - 5, hy = cuerpo.y0 - 2;
        b.ellipse(hx + 3, hy + 3, 4, 3, '#7a1f3a'); b.rect(hx, hy + 2, 7, 1, '#f08a2a'); b.rect(hx + 1, hy + 4, 5, 1, '#d9b36a');
        b.rect(cuerpo.x0, cuerpo.y0 + 3, cuerpo.w, 1, '#f08a2a');
        // cesta de mimbre con entornaos
        var bx = L < 0 ? cuerpo.x0 - 5 : cuerpo.x1 + 1, by = cuerpo.y0 + 6 + (anim === 'walk' ? (f % 2) : 0);
        if (anim !== 'defeat') { b.rect(bx, by, 6, 4, '#a8783a'); b.rect(bx, by, 6, 1, '#d8a85a'); b.line(bx, by, bx + 3, by - 3, '#8a5a2a'); b.line(bx + 3, by - 3, bx + 5, by, '#8a5a2a'); b.set(bx + 1, by + 1, '#f08a2a'); b.set(bx + 3, by + 1, '#f08a2a'); }
      }
    },
    alonso_florindo: function (b, P, anim, f, dir, fase) {
      var cuerpo = bbox(b, function (c) { return c === P.coat || c === S.dark(P.coat, .28) || c === S.light(P.coat, .18); }), L = lado(dir);
      if (!cuerpo) return;
      // delantal de lino
      if (dir !== 'up') { var ax = L < 0 ? cuerpo.x0 : L > 0 ? cuerpo.x0 + 2 : cuerpo.x0 + 2, aw = L ? cuerpo.w - 2 : cuerpo.w - 4; b.rect(ax + 1, cuerpo.y0 + 5, aw - 2, cuerpo.h, '#efe8d8'); b.rect(ax + 1, cuerpo.y0 + 5, aw - 2, 1, '#c8bca0'); b.line(ax + 1, cuerpo.y0 + 1, ax + 1, cuerpo.y0 + 5, '#c8bca0'); }
      // plomada de latón: la cuerda cuelga de la mano; oscila en la fase 2 y cae en la 3
      var mx = L < 0 ? cuerpo.x0 - 2 : cuerpo.x1 + 2, my = cuerpo.y0 + 6, osc = fase === 2 ? [-2, 0, 2, 0][f % 4] : 0, largo = fase === 3 ? 12 : 8;
      if (anim !== 'defeat') { b.line(mx, my, mx + osc, my + largo, '#c8b890'); b.rect(mx + osc - 1, my + largo, 3, 3, '#d9a441'); b.set(mx + osc, my + largo + 3, '#8a6a2a'); }
      // mangas recogidas
      var piel = bbox(b, function (c) { return c === P.skin; }); if (piel && dir !== 'up') b.rect(cuerpo.x0, cuerpo.y0 + 2, 1, 2, '#efe4cc');
    },
    leonor: function (b, P, anim, f, dir) {
      var cuerpo = bbox(b, function (c) { return c === P.coat || c === S.dark(P.coat, .28) || c === S.light(P.coat, .18); });
      if (!cuerpo) return;
      // la chaqueta es corta: por debajo, falda oscura
      for (var y = cuerpo.y0 + 9; y <= cuerpo.y1; y++) for (var x = cuerpo.x0 - 2; x <= cuerpo.x1 + 2; x++) { var c = b.get(x, y); if (c === P.coat || c === S.dark(P.coat, .28) || c === S.light(P.coat, .18)) b.set(x, y, y === cuerpo.y1 ? '#2a1828' : '#3a2236'); }
      // hilo rojo en la muñeca (también de espaldas)
      var L = lado(dir), wx = L < 0 ? cuerpo.x0 + 1 : L > 0 ? cuerpo.x1 - 1 : cuerpo.x0 - 1;
      b.rect(wx, cuerpo.y0 + 7, 2, 1, '#e0303a');
      // cal en las manos
      b.set(wx, cuerpo.y0 + 9, '#f4f0e8');
    },
    mateo_aforador: function (b, P, anim, f, dir) {
      var cuerpo = bbox(b, function (c) { return c === P.coat || c === S.dark(P.coat, .28) || c === S.light(P.coat, .18); });
      if (!cuerpo) return;
      for (var x = cuerpo.x0 - 1; x <= cuerpo.x1 + 1; x++) b.rect(x, cuerpo.y1 + 1, 1, 3, x % 3 ? '#5a6a34' : '#1a1a1a'); // bajo con marcas de agua
      if (dir !== 'up') b.rect(cuerpo.x0 + 2, cuerpo.y0 + 3, 3, 4, '#8a6a3a'); // libro cosido al forro
    }
  };

  var ANIM = Object.assign({}, S.ANIM_HEROE, { move: S.ANIM_HEROE.walk, attack: S.ANIM_HEROE.cast });
  var cache = {};
  function hojaHumano(id, fase) {
    var P = PAL[id], names = Object.keys(S.ANIM_HEROE), FW = 32, FH = 44, filas = {}, row = 0;
    var cv = document.createElement('canvas'); cv.width = FW * 8; cv.height = FH * names.length * S.DIRS.length;
    names.forEach(function (a) {
      S.DIRS.forEach(function (d) {
        filas[a + '-' + d] = row;
        for (var f = 0; f < S.ANIM_HEROE[a].n; f++) {
          var b = S.dibujarHeroe(P, a, f, d);
          if (DETALLE[id]) DETALLE[id](b, P, a, f, d, fase);
          // la Máscara finge cojear al andar; Alonso hinca la rodilla en la fase 3
          if (id === 'mascara_carrera' && a === 'walk' && f % 4 === 1) { var nb = new S.Buf(b.w, b.h); nb.paste(b, 0, 1); b = nb; }
          if (id === 'alonso_florindo' && fase === 3 && a === 'idle') { var kb = new S.Buf(b.w, b.h); kb.paste(b, 0, 2); b = kb; }
          b.toCanvas(cv, f * FW, row * FH);
        }
        row++;
      });
    });
    // en el juego, «move» es andar y «attack» es el gesto (cesta, plomada, libro), sin el compás del héroe
    Object.keys(filas).forEach(function (k) { if (k.indexOf('walk-') === 0) filas['move-' + k.slice(5)] = filas[k]; if (k.indexOf('cast-') === 0) filas['attack-' + k.slice(5)] = filas[k]; });
    return { canvas: cv, fw: FW, fh: FH, filas: filas, anims: ANIM, pie: 42 };
  }

  /* La Sombra del Aljibe: reflejo vertical, escala de aforo torcida y gotas */
  function dibujarSombra(anim, f, fase) {
    var Wd = 44, Hd = 52, b = new S.Buf(Wd, Hd), cx = 20, base = Hd - 3;
    var q = { oy: 0, sx: 1, tint: null, dis: 0, gotas: 1 };
    if (anim === 'idle') q.oy = [0, -1, -2, -1][f];
    if (anim === 'move') q.oy = [0, -2, -3, -1][f];
    if (anim === 'attack') { q.oy = [0, -4, -6, -2, 0, 0][f]; q.gotas = -1; }
    if (anim === 'hurt') { q.tint = ['#ffffff', '#9ad8ff', null][f]; q.sx = [1.15, .9, 1][f]; }
    if (anim === 'defeat') { q.dis = [0, .15, .3, .5, .7, .85][f]; q.gotas = 1; }
    var agua = fase === 3 ? '#3a6a8a' : fase === 2 ? '#3f8aa0' : '#4aa0b0', clara = S.light(agua, .35), osc = S.dark(agua, .3);
    // cuerpo ondulado (cabeza, torso, cola de agua)
    b.ellipse(cx, 10 + q.oy, 5, 6, agua);
    for (var y = 15; y < base; y++) {
      var t = (y - 15) / (base - 15), w = Math.round((3 + Math.sin(t * Math.PI) * 4) * q.sx), off = Math.round(Math.sin(y / 3 + f) * 2 * t);
      b.rect(cx - w + off, y + Math.round(q.oy * (1 - t)), w * 2, 1, (y + f) % 6 === 0 ? clara : agua);
    }
    b.rect(cx - 9, base - 1, 18, 2, osc);
    // pelo como agua que cae
    for (var k = 0; k < 4; k++) b.line(cx - 4 + k * 3, 5 + q.oy, cx - 6 + k * 3 + (f % 2), 17 + q.oy, clara);
    // ojos claros
    b.rect(cx - 3, 9 + q.oy, 2, 2, '#e8fbff'); b.rect(cx + 1, 9 + q.oy, 2, 2, '#e8fbff');
    // brazo extendido hacia la escala
    b.line(cx + 3, 20 + q.oy, cx + 12, 24 + q.oy, agua, 2);
    // escala de aforo de latón, torcida
    var ex = cx + 14, ey = 12 + q.oy;
    for (var j = 0; j < 26; j++) { var dx = Math.round(j * .18); b.rect(ex + dx, ey + j, 4, 1, '#c8963a'); if (j % 4 === 0) b.rect(ex + dx + 4, ey + j, 2, 1, '#f2d07a'); }
    b.rect(ex + 1, ey + 8 + (fase === 3 ? 6 : 0), 3, 2, '#e0303a'); // marca alta
    b.outline();
    // gotas: suben al repetir la lectura falsa y caen al reconstruir la correcta
    for (var g = 0; g < 5; g++) { var gy = ((g * 9 + f * 3 * q.gotas) % 40 + 40) % 40; b.rect(4 + g * 8, (q.gotas > 0 ? gy : 40 - gy) + 2, 1, 2, '#bfefff'); }
    if (q.tint) b.map(function (c) { return S.mix(c, q.tint, .6); });
    if (q.dis) b.map(function (c, i) { return S.hash(i % Wd, (i / Wd) | 0, 5) < q.dis ? null : c; });
    return b;
  }
  function hojaSombra(fase) {
    var names = Object.keys(S.ANIM_ENEMIGO), Wd = 44, Hd = 52, filas = {};
    var cv = document.createElement('canvas'); cv.width = Wd * 6; cv.height = Hd * names.length;
    names.forEach(function (a, r) { filas[a + '-left'] = r; for (var f = 0; f < S.ANIM_ENEMIGO[a].n; f++) dibujarSombra(a, f, fase).toCanvas(cv, f * Wd, r * Hd); });
    return { canvas: cv, fw: Wd, fh: Hd, filas: filas, anims: S.ANIM_ENEMIGO, pie: Hd - 3 };
  }

  function hoja(id, opt) {
    var fase = (opt && opt.fase) || 1, k = id + ':' + fase;
    if (cache[k]) return cache[k];
    return (cache[k] = id === 'sombra_aljibe' ? hojaSombra(fase) : hojaHumano(id, fase));
  }
  function tiene(id) { return !!(PAL[id] || id === 'sombra_aljibe'); }
  function ficha(id) { return FICHAS[id] || null; }

  root.GaloisPersonajes = { tiene: tiene, hoja: hoja, ficha: ficha, FICHAS: FICHAS };
})(window);
