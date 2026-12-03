/* =====================================================================
   GALOIS LEGACY · música chiptune original (Web Audio, sin archivos)
   ---------------------------------------------------------------------
   La música de exploración se compone aquí por reglas (motivos que se
   repiten y varían sobre progresiones de acordes), con sabor andaluz en
   varios mundos (modo frigio con tercera mayor y cadencia andaluza).
   Los combates y el jefe tienen temas escritos nota a nota (TEMAS), al
   estilo de las batallas de las RPG de consola portátil. Todas las
   melodías son originales: no se usa ninguna existente.

   API (window.GaloisMusica):
     tocar(pista, {mundo, fase})   pistas: campina, mundo, reto, combate,
                                   jefe, victoria, derrota
     fase(n)       intensifica la música del jefe (1-3)
     peligro(0..1, jefe)  capas de tensión sobre la música del mundo cuando
                   un enemigo está en pantalla (más cerca → más intensas)
     aviso(jefe)   acorde corto cuando un enemigo entra en pantalla
     misterio(bool, jefe)  la música del pueblo se apaga y entra un velo
                   misterioso (zumbido grave, tritono, campanitas de escala
                   de tonos enteros con eco y latido lento) mientras un
                   enemigo aparece; se quita sola al empezar el combate
     parar()       detiene con un fundido
     activar(bool), activa(), volumen(0..1), desbloquear()
   El navegador solo permite sonar tras un toque o una tecla: la pista
   pedida se guarda y empieza en la primera interacción.
   ===================================================================== */
(function (root) {
  'use strict';
  var CLAVE = 'galoisLegacy.musica', CLAVE_VOL = 'galoisLegacy.musica.vol';
  var AC = null, master = null, bus = null, ruido = null;
  var activa = leer(CLAVE, '1') === '1', vol = Math.max(0, Math.min(1, +leer(CLAVE_VOL, '0.5')));
  var actual = null, pedida = null, paso = 0, siguiente = 0, timer = null, faseJefe = 1;
  var alerta = 0, alertaObj = 0, alertaJefe = false;
  var miste = 0, misteObj = 0, misteJefe = false, eco = null;   // velo de misterio (0 nada · 1 pleno)   // tensión de exploración (0 tranquilo · 1 enemigo encima)
  function leer(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- Azar con semilla (cada mundo suena siempre igual) ---------- */
  function semilla(s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  /* ---------- Escalas y progresiones ---------- */
  var ESC = {
    mayor: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10], dorico: [0, 2, 3, 5, 7, 9, 10],
    andaluz: [0, 1, 4, 5, 7, 8, 10], mixolidio: [0, 2, 4, 5, 7, 9, 10], lidio: [0, 2, 4, 6, 7, 9, 11]
  };
  // grados (0 = tónica) por compás
  var PROG = {
    luminosa: [0, 4, 5, 3, 0, 4, 3, 4], cadencia: [3, 2, 1, 0, 3, 2, 1, 0], // cadencia andaluza (Lam-Sol-Fa-Mi) sobre el modo andaluz desde Mi
    epica: [0, 5, 3, 4, 0, 5, 6, 4], viaje: [0, 3, 4, 0, 5, 3, 4, 4], tension: [0, 0, 5, 4, 0, 0, 1, 0]
  };
  // carácter de cada mundo: escala, raíz MIDI, tempo, progresión, ritmo del bajo
  var MUNDOS = {
    1: ['mayor', 62, 104, 'luminosa'],   // Fuentes: alegre, campos de cereal
    2: ['dorico', 57, 100, 'viaje'],     // Carmona: murallas antiguas
    3: ['andaluz', 64, 112, 'cadencia'], // Écija: calor y torres
    4: ['mixolidio', 60, 98, 'luminosa'],// Marchena: olivares
    5: ['mayor', 65, 108, 'viaje'],      // Estepa: dulce y luminoso
    6: ['dorico', 62, 96, 'epica'],      // Osuna: universidad, misterio
    7: ['andaluz', 64, 118, 'cadencia'], // Triana: aire flamenco
    8: ['lidio', 60, 102, 'viaje'],      // Alcalá: agua y molinos
    9: ['menor', 57, 94, 'epica'],       // Itálica: ruinas romanas
    10: ['andaluz', 62, 110, 'cadencia'], // Sevilla
    11: ['mayor', 60, 100, 'luminosa'],  // La Luisiana: calles rectas, aire ilustrado
    12: ['mixolidio', 65, 106, 'viaje'], // La Campana: campanas y secano
    13: ['lidio', 62, 92, 'luminosa']    // Lantejuela: lagunas y aves
  };

  function nota(esc, raiz, grado, oct) {
    var n = esc.length, o = Math.floor(grado / n), g = ((grado % n) + n) % n;
    return raiz + esc[g] + 12 * (o + (oct || 0));
  }
  function acorde(esc, raiz, g) { return [nota(esc, raiz, g), nota(esc, raiz, g + 2), nota(esc, raiz, g + 4)]; }

  /* ---------- Compositor: motivo de 2 compases, forma A A' B A'' ---------- */
  var RITMOS = [
    [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0], [1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0],
    [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0], [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0]
  ];
  function componer(cfg) {
    var r = semilla(cfg.seed), esc = ESC[cfg.escala], raiz = cfg.raiz, prog = PROG[cfg.prog], compases = prog.length;
    function frase(base, variar) {
      var notas = [], g = base, rit1 = RITMOS[Math.floor(r() * RITMOS.length)], rit2 = RITMOS[Math.floor(r() * RITMOS.length)];
      for (var c = 0; c < 2; c++) {
        var rit = c ? rit2 : rit1;
        for (var s = 0; s < 16; s++) {
          if (!rit[s]) { notas.push(null); continue; }
          var fuerte = s % 4 === 0;
          if (fuerte) { var tonos = [0, 2, 4, 7]; g = base + tonos[Math.floor(r() * tonos.length)]; }
          else g += [-1, 1, 1, -2, 2, -1][Math.floor(r() * 6)];
          g = Math.max(-2, Math.min(9, g));
          notas.push(g + (variar && s > 11 && c === 1 ? 1 : 0));
        }
      }
      if (variar === 'cierre') notas[notas.length - 4] = 0;
      return notas;
    }
    var A = frase(0), A2 = frase(0, true), B = frase(3), A3 = A.slice(0, 16).concat(frase(0, 'cierre').slice(16));
    var mel = A.concat(A2, B, A3).slice(0, compases * 16);
    return { esc: esc, raiz: raiz, prog: prog, mel: mel, bpm: cfg.bpm, compases: compases };
  }

  /* ---------- Temas de combate escritos nota a nota ----------
     Melodías originales con el carácter de las batallas de las RPG de consola
     portátil: entrada de encuentro, tempo alto, bajo galopante en octavas,
     arpegios rápidos y un estribillo heroico que se queda en la cabeza.
     Cada compás tiene 16 semicorcheas; [nota MIDI o null, duración]. */
  var ACORDES = { Am: [57, 60, 64], F: [53, 57, 60], G: [55, 59, 62], E: [52, 56, 59], Dm: [50, 53, 57], C: [48, 52, 55] };
  var TEMAS = {
    combate: {
      bpm: 168,
      intro: [
        { a: 'Am', bajo: 'trem', m: [81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66].map(function (n) { return [n, 1]; }) },
        { a: 'E', bajo: 'golpes', golpes: [0, 2, 4, 8, 10], m: [[64, 1], [null, 1], [64, 1], [null, 1], [64, 1], [null, 3], [76, 1], [null, 1], [76, 1], [null, 1], [71, 2], [68, 2]] },
        { a: 'E', bajo: 'trem', redoble: true, m: [[69, 1], [71, 1], [72, 1], [74, 1], [76, 1], [77, 1], [79, 1], [80, 1], [81, 8]] }
      ],
      bucle: [
        { a: 'Am', m: [[76, 3], [81, 3], [79, 2], [81, 4], [76, 2], [72, 2]] },
        { a: 'Am', m: [[74, 3], [76, 3], [72, 2], [69, 6], [null, 2]] },
        { a: 'F', m: [[72, 3], [77, 3], [76, 2], [77, 2], [79, 2], [81, 4]] },
        { a: 'G', m: [[79, 3], [74, 3], [71, 2], [74, 4], [79, 2], [77, 2]] },
        { a: 'Am', m: [[76, 3], [81, 3], [79, 2], [81, 4], [83, 2], [84, 2]] },
        { a: 'Am', m: [[83, 3], [81, 3], [79, 2], [76, 6], [null, 2]] },
        { a: 'F', m: [[77, 2], [76, 2], [77, 2], [81, 2], [79, 2], [77, 2], [76, 2], [74, 2]] },
        { a: 'E', redoble: true, m: [[76, 6], [71, 2], [68, 4], [71, 2], [74, 2]] },
        { a: 'Dm', m: [[74, 6], [77, 2], [81, 6], [79, 2]] },
        { a: 'Dm', m: [[77, 4], [76, 2], [74, 2], [77, 8]] },
        { a: 'Am', m: [[76, 6], [72, 2], [76, 6], [81, 2]] },
        { a: 'Am', m: [[79, 4], [77, 2], [76, 2], [72, 8]] },
        { a: 'F', m: [[72, 2], [77, 2], [81, 2], [84, 2], [83, 2], [81, 2], [79, 2], [77, 2]] },
        { a: 'G', m: [[79, 2], [83, 2], [86, 2], [83, 2], [79, 2], [74, 2], [71, 2], [74, 2]] },
        { a: 'E', m: [[80, 8], [76, 4], [80, 4]] },
        { a: 'E', redoble: true, m: [[83, 4], [80, 2], [76, 2], [71, 2], [74, 2], [76, 2], [80, 2]] }
      ]
    },
    jefe: {
      bpm: 176,
      intro: [
        { a: 'E', bajo: 'trem', m: [[null, 8], [76, 1], [77, 1], [76, 1], [77, 1], [76, 1], [77, 1], [76, 1], [77, 1]] },
        { a: 'F', bajo: 'trem', m: [88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73].map(function (n) { return [n, 1]; }) },
        { a: 'E', bajo: 'golpes', golpes: [0, 3, 6, 10, 12, 14], redoble: true, m: [[64, 2], [null, 1], [64, 2], [null, 1], [64, 2], [null, 2], [76, 2], [77, 2], [80, 2]] }
      ],
      bucle: [
        { a: 'E', m: [[76, 2], [76, 1], [77, 1], [76, 2], [71, 2], [72, 2], [71, 2], [68, 2], [71, 2]] },
        { a: 'F', m: [[77, 2], [77, 1], [80, 1], [77, 2], [72, 2], [69, 4], [null, 2], [72, 2]] },
        { a: 'E', m: [[76, 2], [80, 2], [83, 2], [84, 2], [83, 2], [80, 2], [76, 2], [77, 2]] },
        { a: 'F', m: [[76, 6], [74, 2], [72, 4], [71, 4]] },
        { a: 'Dm', m: [[74, 2], [77, 2], [81, 2], [77, 2], [74, 2], [72, 2], [74, 4]] },
        { a: 'E', m: [[76, 2], [80, 2], [83, 4], [84, 2], [83, 2], [80, 4]] },
        { a: 'F', m: [[84, 3], [83, 3], [81, 2], [80, 3], [77, 3], [76, 2]] },
        { a: 'E', redoble: true, m: [[76, 8], [null, 4], [71, 1], [72, 1], [74, 1], [75, 1]] },
        { a: 'Am', m: [[81, 4], [80, 2], [81, 2], [84, 4], [83, 4]] },
        { a: 'E', m: [[80, 4], [77, 2], [76, 2], [74, 8]] },
        { a: 'F', m: [[77, 4], [76, 2], [77, 2], [81, 4], [80, 4]] },
        { a: 'E', m: [[76, 12], [null, 4]] },
        { a: 'Dm', m: [[74, 2], [74, 2], [77, 2], [74, 2], [81, 2], [74, 2], [80, 2], [74, 2]] },
        { a: 'E', m: [[76, 2], [76, 2], [80, 2], [76, 2], [83, 2], [76, 2], [84, 2], [83, 2]] },
        { a: 'F', m: [[81, 2], [84, 2], [89, 4], [88, 2], [84, 2], [81, 4]] },
        { a: 'E', redoble: true, m: [[80, 2], [83, 2], [88, 6], [87, 1], [86, 1], [85, 1], [84, 1], [83, 1], [82, 1]] }
      ]
    }
  };
  // Despliega compases en pasos de semicorchea: nota que empieza, su duración y el acorde del compás
  function desplegar(compases, tr) {
    var pasos = [];
    compases.forEach(function (c) {
      var tot = 0; c.m.forEach(function (n) { tot += n[1]; }); if (tot !== 16) throw Error('Compás de ' + tot + ' semicorcheas');
      var b = 0;
      c.m.forEach(function (n) { for (var i = 0; i < n[1]; i++) pasos.push({ n: i === 0 && n[0] != null ? n[0] + tr : null, d: n[1], b: b + i, c: c }); b += n[1]; });
    });
    return pasos;
  }
  function partitura(nombre, tr) {
    var T = TEMAS[nombre];
    return { partitura: true, bpm: T.bpm, intro: desplegar(T.intro, tr), bucle: desplegar(T.bucle, tr), tr: tr, raiz: 57 + tr, jefe: nombre === 'jefe' };
  }

  /* ---------- Pistas ---------- */
  var cache = {};
  function pista(nombre, op) {
    var k = nombre + (op && op.mundo || '');
    if (cache[k]) return cache[k];
    var t;
    if (nombre === 'campina') t = Object.assign(componer({ seed: 1811, escala: 'mayor', raiz: 62, bpm: 92, prog: 'viaje' }), { arpegio: true, bateria: 'suave', bajo: 'largo' });
    else if (nombre === 'mundo' || nombre === 'reto') {
      var m = MUNDOS[(op && op.mundo) || 1];
      t = componer({ seed: 1000 + ((op && op.mundo) || 1) * 37, escala: m[0], raiz: m[1], bpm: m[2], prog: m[3] });
      t.bateria = m[0] === 'andaluz' ? 'palmas' : 'paseo'; t.bajo = 'paseo'; t.arpegio = nombre === 'reto';
      if (nombre === 'reto') { t.bpm = Math.round(t.bpm * .9); t.soloEco = true; }
    }
    else if (nombre === 'combate') t = partitura('combate', [0, -2, 2, -3, 1][((op && op.mundo) || 0) % 5]);   // cada pueblo, en otra tonalidad
    else if (nombre === 'jefe') t = partitura('jefe', 0);
    else if (nombre === 'victoria') t = { jingle: [[72, 1], [76, 1], [79, 1], [84, 3], [null, 1], [79, 1], [84, 4]], bpm: 150 };
    else if (nombre === 'derrota') t = { jingle: [[67, 2], [66, 2], [65, 2], [64, 6]], bpm: 110 };
    return (cache[k] = t);
  }

  /* ---------- Síntesis ---------- */
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function iniciarAudio() {
    if (AC) return true;
    try { AC = new (root.AudioContext || root.webkitAudioContext)(); } catch (e) { return false; }
    master = AC.createGain(); master.gain.value = activa ? vol * .5 : 0;
    var comp = AC.createDynamicsCompressor(); master.connect(comp); comp.connect(AC.destination);
    bus = master;
    eco = AC.createDelay(1); eco.delayTime.value = .42;
    var ecoFb = AC.createGain(), ecoF = AC.createBiquadFilter(), ecoOut = AC.createGain();
    ecoFb.gain.value = .5; ecoF.type = 'lowpass'; ecoF.frequency.value = 2200; ecoOut.gain.value = .6;
    eco.connect(ecoF); ecoF.connect(ecoFb); ecoFb.connect(eco); ecoF.connect(ecoOut); ecoOut.connect(master);
    var len = AC.sampleRate * .5, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    ruido = buf; return true;
  }
  // Ondas de pulso estrechas (12,5 % y 25 %): el timbre de las consolas portátiles de 8 bits
  var PULSOS = {};
  function pulso(d) {
    if (PULSOS[d] && PULSOS[d].ac === AC) return PULSOS[d].w;
    var N = 32, re = new Float32Array(N), im = new Float32Array(N);
    for (var n = 1; n < N; n++) re[n] = 2 / (n * Math.PI) * Math.sin(n * Math.PI * d);
    var w = AC.createPeriodicWave(re, im); PULSOS[d] = { ac: AC, w: w }; return w;
  }
  function osc(tipo, m, t, dur, v, desliz, vibrato) {
    var o = AC.createOscillator(), g = AC.createGain();
    if (tipo === 'p12' || tipo === 'p25') o.setPeriodicWave(pulso(tipo === 'p12' ? .125 : .25)); else o.type = tipo;
    o.frequency.setValueAtTime(hz(m), t); if (desliz) o.frequency.exponentialRampToValueAtTime(hz(m + desliz), t + dur);
    if (vibrato && dur > .28) { var l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(18, t + Math.min(.35, dur * .6)); l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(t + dur + .02); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.setValueAtTime(v, t + dur * .6); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + .02);
  }
  function golpe(tipo, t, v) {
    if (tipo === 'bombo') { var o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + .12); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .14); o.connect(g); g.connect(bus); o.start(t); o.stop(t + .16); return; }
    var s = AC.createBufferSource(), f = AC.createBiquadFilter(), g2 = AC.createGain();
    s.buffer = ruido; f.type = tipo === 'charles' ? 'highpass' : 'bandpass'; f.frequency.value = tipo === 'charles' ? 7000 : tipo === 'palma' ? 1500 : 1800;
    var d = tipo === 'charles' ? .04 : tipo === 'palma' ? .07 : .12;
    g2.gain.setValueAtTime(v, t); g2.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(f); f.connect(g2); g2.connect(bus); s.start(t); s.stop(t + d + .02);
  }
  var BAT = {
    suave:   { bombo: [0, 8], caja: [], charles: [4, 12], palma: [] },
    paseo:   { bombo: [0, 6, 8], caja: [4, 12], charles: [0, 2, 4, 6, 8, 10, 12, 14], palma: [] },
    palmas:  { bombo: [0, 8], caja: [], charles: [2, 6, 10, 14], palma: [0, 3, 6, 8, 10] }, // acento de 12 tiempos repartido (sabor flamenco)
    combate: { bombo: [0, 3, 6, 8, 11, 14], caja: [4, 12], charles: [0, 2, 4, 6, 8, 10, 12, 14], palma: [] },
    combatePalmas: { bombo: [0, 3, 6, 8, 11, 14], caja: [12], charles: [0, 2, 4, 6, 8, 10, 12, 14], palma: [0, 3, 6, 8, 10] }
  };

  function programarPartitura(P, t, s, dur16) {
    var enIntro = s < P.intro.length, st = enIntro ? s : (s - P.intro.length) % P.bucle.length;
    var x = enIntro ? P.intro[st] : P.bucle[st], b = x.b, c = x.c, ac = ACORDES[c.a].map(function (n) { return n + P.tr; });
    var f = P.jefe ? faseJefe : 1, raizB = ac[0] - 12;
    // melodía (pulso 25 %), con vibrato en las notas largas; en la fase 3 del jefe, doblada a la octava
    if (x.n != null) {
      osc('p25', x.n, t, dur16 * x.d * .9, .085, 0, true);
      if (f >= 3) osc('p12', x.n + 12, t, dur16 * x.d * .6, .028);
      else if (!enIntro) osc('p12', x.n, t + dur16 * .75, dur16 * x.d * .6, .018);   // eco suave: da cuerpo
    }
    // bajo (triangular)
    if (c.bajo === 'trem') { if (b % 2 === 0) osc('triangle', raizB, t, dur16 * 1.6, .17); }
    else if (c.bajo === 'golpes') { if (c.golpes.indexOf(b) >= 0) { osc('triangle', raizB, t, dur16 * 1.8, .2); osc('p12', ac[0], t, dur16 * 1.5, .05); osc('p12', ac[2], t, dur16 * 1.5, .04); } }
    else if (b % 2 === 0) osc('triangle', (b % 4 === 0 ? raizB : raizB + 12) + (b === 14 && !P.jefe ? 7 - 12 : 0), t, dur16 * 1.7, .17);   // galope en octavas
    if (P.jefe && f >= 2 && b % 4 === 0 && !enIntro) osc('sawtooth', raizB - 12, t, dur16 * 3.5, .035);
    // arpegio rápido (pulso 12,5 %) sobre el acorde
    if (!enIntro || c.bajo === 'trem') { var arp = [ac[0], ac[1], ac[2], ac[0] + 12]; osc('p12', arp[b % 4] + 12 + (f >= 2 && b % 8 >= 4 ? 12 : 0), t, dur16 * .7, P.jefe ? .02 + .008 * f : .022); }
    // batería: bombo, caja, charles y redobles de caja al final de frase
    if (c.bajo === 'golpes') { if (c.golpes.indexOf(b) >= 0) { golpe('bombo', t, .45); golpe('caja', t, .16); } return; }
    if (b === 0 || b === 8 || (b === 10 && !enIntro) || (P.jefe && b === 6)) golpe('bombo', t, .38);
    if (c.redoble && b >= 12) golpe('caja', t, .1 + .025 * (b - 12));
    else if (b === 4 || b === 12) golpe('caja', t, .16);
    if (b % 2 === 0 || f >= 3) golpe('charles', t, b % 4 === 2 ? .06 : .035);
    if (!enIntro && st === 0) golpe('caja', t, .2);   // golpe de platillo al volver al estribillo
  }
  function programarPaso(t, s) {
    var P = actual; if (!P) return;
    var dur16 = 60 / P.bpm / 4;
    if (P.partitura) { programarPartitura(P, t, s, dur16); return; }
    if (P.jingle) {
      var acc = 0; for (var i = 0; i < P.jingle.length; i++) { var j = P.jingle[i]; if (j[0] != null) { osc('square', j[0], t + acc * dur16 * 2, j[1] * dur16 * 2 * .95, .11); osc('triangle', j[0] - 12, t + acc * dur16 * 2, j[1] * dur16 * 2, .13); } acc += j[1]; }
      actual = null; if (pedida) pedida.hecha = true; return;
    }
    var total = P.compases * 16, st = s % total, comp = Math.floor(st / 16), b = st % 16;
    if (P.exploracion) { miste += (misteObj - miste) * .2; if (miste > .5) { velo(P, t, s, dur16); return; } }
    var grado = P.prog[comp], ac = acorde(P.esc, P.raiz - 12, grado), intens = P.jefe ? faseJefe : 1;
    // melodía
    var g = P.mel[st];
    if (g != null && !P.soloEco) {
      var largo = 1; while (largo < 4 && P.mel[(st + largo) % total] == null) largo++;
      osc('square', nota(P.esc, P.raiz, g), t, dur16 * largo * .92, .07);
      if (P.jefe && intens >= 3) osc('square', nota(P.esc, P.raiz, g) + 12, t, dur16 * largo * .5, .025);
    }
    if (P.soloEco && g != null && b % 4 === 0) osc('triangle', nota(P.esc, P.raiz, g) + 12, t, dur16 * 3, .05);
    // bajo
    var raizB = ac[0] - 12;
    if (P.bajo === 'largo' && b % 8 === 0) osc('triangle', raizB, t, dur16 * 7.5, .16);
    if (P.bajo === 'paseo' && b % 4 === 0) osc('triangle', b % 8 === 0 ? raizB : raizB + 7, t, dur16 * 3.5, .15);
    if (P.bajo === 'galope' && b % 2 === 0) osc('triangle', b % 4 === 0 ? raizB : raizB + 12, t, dur16 * 1.6, .16);
    // arpegio
    if (P.arpegio && (b % 2 === 0 || intens >= 2)) osc('square', ac[b % 3] + 12, t, dur16 * .8, P.jefe ? .025 + .01 * intens : .022);
    // batería
    var D = BAT[P.bateria] || BAT.suave;
    if (D.bombo.indexOf(b) >= 0) golpe('bombo', t, .35);
    if (D.caja.indexOf(b) >= 0) golpe('caja', t, .14);
    if (D.charles.indexOf(b) >= 0 || (intens >= 2 && b % 2)) golpe('charles', t, .05);
    if (D.palma.indexOf(b) >= 0) golpe('palma', t, .12);
    // capas de peligro en la exploración (solo sobre la música del mundo)
    if (P.exploracion) {
      alerta += (alertaObj - alerta) * .12;
      if (alerta > .2) { if (b === 0 || b === 3 || b === 8 || b === 11) golpe('bombo', t, .18 + .22 * alerta); }                 // latido
      if (alerta > .45 && b % 2 === 0) osc('triangle', raizB - 12 + (b % 4 ? 1 : 0), t, dur16 * 1.4, .06 + .08 * alerta);     // bajo inquieto con semitono
      if (alerta > .7 && b % 4 === 2) osc('square', ac[0] + 25, t, dur16 * .6, .018 + .02 * alerta);                        // pinchazo agudo disonante
      if (alerta > .85 && b % 2) golpe('charles', t, .04);
      if (alertaJefe && alerta > .3 && b === 0) osc('sawtooth', raizB - 12, t, dur16 * 15, .035 + .04 * alerta);           // zumbido grave del jefe
    }
  }
  /* Velo de misterio: sustituye a la melodía del pueblo mientras aparece un enemigo.
     Zumbido grave con tritono (el intervalo más inquietante), campanitas de la
     escala de tonos enteros (sin tónica clara, suena a 'algo no encaja') con eco,
     latido lento y un susurro de ruido filtrado. */
  var CAMP = [0, 2, 4, 6, 8, 10, 12, 10, 6, 4, 8, 2];
  function velo(P, t, s, dur16) {
    var b = s % 16, compas = Math.floor(s / 16), r = P.raiz - 12, j = misteJefe;
    if (b === 0 && compas % 2 === 0) {
      osc('triangle', r - 12, t, dur16 * 31, .12);                      // zumbido grave
      osc('p12', r - 6, t, dur16 * 31, .018);                           // tritono velado
      if (j) osc('sawtooth', r - 24, t, dur16 * 31, .03);                // el jefe: aún más grave
    }
    if (b === 0 || b === 5) golpe('bombo', t, b === 0 ? .26 : .16);     // latido lento
    if (b % 4 === 2 || (j && b === 13)) {                               // campanitas con eco
      var n = r + 24 + CAMP[(compas * 3 + (b >> 2)) % CAMP.length], g0 = bus; bus = eco;
      osc('triangle', n, t, dur16 * 3, .07); bus = g0; osc('triangle', n, t, dur16 * 2, .035);
    }
    if (b === 8 && compas % 2 === 1) {                                  // susurro
      var sr = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain();
      sr.buffer = ruido; sr.loop = true; fl.type = 'bandpass'; fl.Q.value = 6;
      fl.frequency.setValueAtTime(400, t); fl.frequency.exponentialRampToValueAtTime(1600, t + dur16 * 8);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + dur16 * 4); g.gain.linearRampToValueAtTime(0, t + dur16 * 8);
      sr.connect(fl); fl.connect(g); g.connect(bus); sr.start(t); sr.stop(t + dur16 * 8 + .05);
    }
  }
  function planificador() {
    if (!AC || !actual) return;
    var dur16 = 60 / (actual.bpm * (actual.jefe ? 1 + (faseJefe - 1) * .06 : 1)) / 4;
    while (siguiente < AC.currentTime + .15) { programarPaso(siguiente, paso); paso++; siguiente += dur16; if (!actual) break; }
  }

  function arrancar(nombre, op) {
    if (!iniciarAudio()) return;
    if (AC.state === 'suspended') AC.resume();
    actual = pista(nombre, op); paso = 0; siguiente = AC.currentTime + .08;
    actual.exploracion = nombre === 'mundo'; alerta = alertaObj = 0; alertaJefe = false; miste = misteObj = 0;
    if (nombre === 'jefe') faseJefe = 1;
    master.gain.cancelScheduledValues(AC.currentTime); master.gain.setValueAtTime(activa ? vol * .5 : 0, AC.currentTime);
    clearInterval(timer); timer = setInterval(planificador, 25);
  }

  var API = {
    tocar: function (nombre, op) {
      var clave = nombre + ':' + (op && op.mundo || '');
      if (pedida && pedida.clave === clave && actual && !actual.jingle) return; // ya suena
      pedida = { nombre: nombre, op: op, clave: clave };
      if (!AC || AC.state !== 'running') { if (AC) AC.resume().then(function () { arrancar(nombre, op); }).catch(function () {}); return; }
      arrancar(nombre, op);
    },
    fase: function (n) { faseJefe = Math.max(1, Math.min(3, n)); },
    peligro: function (n, jefe) { alertaObj = Math.max(0, Math.min(1, +n || 0)); alertaJefe = !!jefe; },
    nivelPeligro: function () { return alerta; },
    misterio: function (on, jefe) {
      var antes = misteObj; misteObj = on ? 1 : 0; misteJefe = !!jefe; if (on) miste = 1;
      if (!on || antes || !AC || AC.state !== 'running' || !activa || !actual || !actual.exploracion) return;
      var t = AC.currentTime + .02, r = actual.raiz;                       // entrada: acorde que cae y golpe sordo
      [0, -1, -6].forEach(function (d, i) { osc('p25', r + d, t + i * .16, .9 - i * .1, .045); });
      osc('triangle', r - 24, t, 1.6, .16, -5); golpe('bombo', t, .45);
    },
    aviso: function (jefe) {
      if (!AC || AC.state !== 'running' || !activa || !actual || !actual.exploracion) return;
      var t = AC.currentTime + .02, r = actual.raiz;
      if (jefe) { [0, 1, 6].forEach(function (d, i) { osc('sawtooth', r - 12 + d, t + i * .09, .7, .05); }); golpe('bombo', t, .5); }
      else { osc('square', r + 12, t, .12, .06); osc('square', r + 13, t + .1, .25, .06); golpe('caja', t, .12); }
    },
    parar: function () { pedida = null; if (!AC) return; master.gain.setTargetAtTime(0, AC.currentTime, .15); setTimeout(function () { if (!pedida) { actual = null; clearInterval(timer); } }, 500); },
    activar: function (on) { activa = !!on; guardar(CLAVE, activa ? '1' : '0'); if (master) master.gain.setTargetAtTime(activa ? vol * .5 : 0, AC.currentTime, .1); if (activa && pedida && !actual && !pedida.hecha) arrancar(pedida.nombre, pedida.op); },
    activa: function () { return activa; },
    volumen: function (v) { if (v == null) return vol; vol = Math.max(0, Math.min(1, +v)); guardar(CLAVE_VOL, String(vol)); if (master && activa) master.gain.setTargetAtTime(vol * .5, AC.currentTime, .1); },
    desbloquear: function () { if (!activa) return; if (!AC) { iniciarAudio(); } if (AC && AC.state === 'suspended') AC.resume(); if (pedida && !actual && !pedida.hecha) arrancar(pedida.nombre, pedida.op); },
    _pista: pista, _componer: componer,
    /* Render sin conexión para pruebas: devuelve el nivel RMS de la pista */
    _renderizar: function (nombre, op, seg) {
      var guard = [AC, master, bus, ruido, actual, activa, vol, faseJefe];
      var sr = 22050; AC = new OfflineAudioContext(1, Math.round(sr * seg), sr); master = null; activa = true; vol = 1; faseJefe = op && op.fase || 1;
      var oac = AC; master = AC.createGain(); master.gain.value = .5; master.connect(AC.destination); bus = master;
      var len = sr * .5, buf = AC.createBuffer(1, len, sr), d = buf.getChannelData(0); for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; ruido = buf;
      actual = pista(nombre, op); var t = 0, st = 0; var dur16 = 60 / actual.bpm / 4;
      while (t < seg && actual) { programarPaso(t, st++); t += dur16; }
      AC = guard[0]; master = guard[1]; bus = guard[2]; ruido = guard[3]; actual = guard[4]; activa = guard[5]; vol = guard[6]; faseJefe = guard[7];
      return oac.startRendering().then(function (b) { var x = b.getChannelData(0), sum = 0, pico = 0; for (var k = 0; k < x.length; k++) { sum += x[k] * x[k]; pico = Math.max(pico, Math.abs(x[k])); } return { rms: Math.sqrt(sum / x.length), pico: pico }; });
    }
  };
  // primera interacción: el navegador permite empezar a sonar
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { root.addEventListener(ev, function () { API.desbloquear(); }, { passive: true }); });
  root.document && document.addEventListener('visibilitychange', function () { if (!AC) return; if (document.hidden) AC.suspend(); else if (activa) AC.resume(); });
  root.GaloisMusica = API;
})(window);
