/* =====================================================================
   GALOIS LEGACY · La medida del silencio · datos narrativos
   ---------------------------------------------------------------------
   Fuente: docs/la-medida-del-silencio/BIBLIA_NARRATIVA.md y
   RETOS_Y_COMBATES.md. Los IDs de mundo y aventura no cambian, así que el
   guardado anterior sigue siendo legible.
     rivales[mundo][etapa]  -> {id, nombre}: presentación del enemigo
     antes[mundo-etapa]     -> líneas previas al encuentro (sin revelaciones)
     victoria[mundo-etapa]  -> diálogo tras el premio, solo la primera vez
                               (se puede releer en el cuaderno)
     pistas[mundo]          -> pista troncal del capítulo (cuaderno)
   ===================================================================== */
(function (root) {
  'use strict';
  var TITULO = 'La medida del silencio';

  var rivales = {
    1: {
      2: { id: 'mascara_carrera', nombre: 'La Máscara de la Carrera' },
      4: { id: 'sombra_aljibe', nombre: 'La Sombra del Aljibe' },
      5: { id: 'alonso_florindo', nombre: 'Alonso Ruiz Florindo' }
    }
  };

  /* Ambiente de cada escena sobre la ilustración del mundo (tinte del combate) */
  var ambiente = {
    '1-1': 'rgba(70,30,60,.30)',   // aula al atardecer
    '1-2': 'rgba(120,30,50,.18)',  // plaza: manta vino y naranja de entornao
    '1-4': 'rgba(40,70,100,.50)',  // fuente fría, gris azulado
    '1-5': 'rgba(90,30,20,.38)'    // ladrillo almagra de la Monclova
  };

  var capitulos = {
    1: 'La silla, la cesta y el ladrillo'
  };

  var antes = {
    '1-2': [
      { quien: '', txt: '[Suena un golpe de caja. Alguien cruza la calle con una colcha a ras del suelo.]', sonido: 'caja' },
      { quien: 'La Máscara de la Carrera', txt: '¡Adiós, que no me conoces! (en falsete)' },
      { quien: 'La Máscara de la Carrera', txt: 'Anda. Que yo tampoco. (con su voz de siempre)' },
      { quien: 'La Máscara de la Carrera', txt: 'Cuatro cestas, cuatro bandejas en cada una, cuatro entornaos en cada bandeja. Dime cuántos llevo sin contarlos de uno en uno.' }
    ],
    '1-3': [
      { quien: 'Cobertizo de la plaza', txt: 'Faltan tejas en el cobertizo. Las piezas llegan en lotes de 2⁴ y el tejado admite 2³ lotes.' }
    ],
    '1-4': [
      { quien: '', txt: '[Bajo el pilón de la Fuente de la Reina se abre una galería. Gotea.]' },
      { quien: 'La Sombra del Aljibe', txt: 'El agua llegó hasta aquí. O hasta aquí. Mide las losas y dime dónde estaba.' }
    ],
    '1-5': [
      { quien: 'Alonso Ruiz Florindo', txt: 'Si el dibujo y la pared no casan, agáchate y mira la pared.' },
      { quien: 'Alonso Ruiz Florindo', txt: 'Tres pruebas: distinguir la huella, montar la traza y explicar por qué casa. Coge la plomada.' }
    ]
  };

  var victoria = {
    '1-1': [
      { quien: 'Profesora Florinda', txt: 'El Compás de los Alarifes. Guárdalo de canto. De frente parece que las dos puntas se tocan.' },
      { quien: '', txt: '[Al enfocar la silla vacía, las puntas del Compás se separan. Un arco sigue lo que dicen los registros; el otro, la huella de lo que estuvo allí.]' },
      { quien: 'Cuaderno', txt: 'Galois ha dejado la primera anotación: «Cambia el orden. Mira qué permanece».' }
    ],
    '1-2': [
      { quien: 'La Máscara de la Carrera', txt: 'Sesenta y cuatro. Me salían once en el libro. Seguí haciendo doce.' },
      { quien: '', txt: '[La Máscara separa un entornao entero de su alforja y lo deja en una ventana.]' },
      { quien: 'La Máscara de la Carrera', txt: 'Ese era pa ella.' },
      { quien: '', txt: '[En la madera del alféizar hay una L grabada.]' }
    ],
    '1-3': [
      { quien: '', txt: '[Desde el tejado se ven dos arcos de ladrillo con el mismo dibujo. El segundo solo aparece a través del Compás.]' },
      { quien: 'Cuaderno', txt: 'El segundo arco apunta al camino de la Fuente de la Reina.' }
    ],
    '1-4': [
      { quien: '', txt: '[Las pasarelas se alinean. La Sombra se queda quieta en la marca alta.]' },
      { quien: '', txt: '[En el borde de la plataforma hay alguien. Solo se distingue un hilo rojo en la muñeca.]' },
      { quien: 'Cuaderno', txt: 'La marca alta tiene un signo de desnivel que no sé leer todavía. Quizá en Écija.' }
    ],
    '1-5': [
      { quien: '', txt: '[La dovela encaja. Un ladrillo cae hacia fuera: en el reverso hay una L y dos rayas a distinto nivel.]' },
      { quien: '', txt: '[Al tocar la rejilla del fondo con el Compás: dos golpes. Luego, una respuesta baja, de metal.]', sonido: 'golpes' },
      { quien: 'Alonso Ruiz Florindo', txt: 'Esa señal viene de dentro.' },
      { quien: 'Cuaderno', txt: 'El arco abre la cámara exterior de la Monclova. El camino a Carmona sigue en el mapa.' }
    ]
  };

  /* Pista troncal de cada capítulo (lo que descubre el jugador al vencer al rival principal) */
  var pistas = {
    1: 'En el reverso del ladrillo aparecen una L y dos rayas a distinto nivel. Tras una rejilla de la Monclova, alguien responde con dos golpes.',
    2: 'Un reparto en lotes iguales revela una ficha que figura entre las devueltas en un conteo y entre las entregadas en el otro.',
    3: 'Hay un camino practicable por debajo del umbral. La cinta de la Dama marca la misma cota que el ladrillo de Fuentes.',
    4: 'Al comparar recipientes equivalentes aparece una parte del caudal que se envió fuera del reparto oficial.',
    5: 'Las entregas crecen en la misma proporción: el destino omitido recibía suministros de forma regular.',
    6: 'Una letra del cuaderno representa el caudal de reserva. La copia oficial la sustituyó por un cero fijo.',
    7: 'El peso borrado de un platillo reaparece en una tablilla de alfarería.',
    8: 'La gráfica muestra dos cambios: hubo un desvío antes del cierre de la compuerta.',
    9: 'Las tablillas conservan el número completo de hogares. En el resumen se excluyó una fila entera.',
    10: 'La ruta del censo se dejó fuera del sorteo: si una salida no está en la urna, jamás sale elegida.',
    11: 'El camino de las familias cabe en uno de los planos de igual perímetro: el área permite reconocerlo.',
    12: 'Expresadas en la misma unidad, dos lecturas independientes marcan la misma maniobra.',
    13: 'Comparar las lecturas decimales da la profundidad a la que la derivación sigue activa.'
  };

  function rival(m, e) { return (rivales[m] && rivales[m][e]) || null; }
  root.GaloisSilencio = { TITULO: TITULO, rivales: rivales, capitulos: capitulos, antes: antes, ambiente: ambiente, victoria: victoria, pistas: pistas, rival: rival };
  if (typeof module !== 'undefined') module.exports = root.GaloisSilencio;
})(typeof window !== 'undefined' ? window : globalThis);
