/* Añade (o actualiza) los mundos 11-13 en coleccion/datos.js: La Luisiana, La Campana y Lantejuela.
   Uso: node herramientas/mundos-nuevos.js   (idempotente: se puede ejecutar varias veces)
   Los textos culturales son generales y contrastables; conviene que el profesorado los revise. */
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '../coleccion/datos.js');
global.window = {};
require(f);
const D = window.GALOIS_CAMPINA;
const FASES = ['Descubrir la regla matemática', 'Resolver el desafío', 'Explicar y transferir a otro problema'];
const TIPOS = ['Exploración', 'Combate matemático', 'Construcción', 'Minijefe', 'Jefe'];

function mundo(id, o) {
  return {
    id, nombre: o.nombre, lugar: o.lugar, tema: o.tema, enemigos: o.enemigos, x: o.x, y: o.y, sinopsis: o.sinopsis,
    aventuras: o.aventuras.map((a, i) => ({ id: id + '-' + (i + 1), etapa: i + 1, nombre: a[0], objetivo: o.tema, tipo: TIPOS[i], historia: a[1], reto: a[2], mecanica: a[3], carta: 'campina-' + id + '-' + (i + 1) })),
    jefe: o.enemigos[1], cartaLegendaria: 'campina-' + id + '-6', jefeFases: FASES
  };
}
const RAR = ['comun', 'comun', 'rara', 'rara', 'epica', 'legendaria'];
function cartas(id, color, lista) { return lista.map((c, i) => ({ id: 'campina-' + id + '-' + (i + 1), mundo: id, etapa: i + 1, nombre: c[0], categoria: c[1], descripcion: c[2], rareza: RAR[i], color })); }

const NUEVOS = [
  mundo(11, {
    nombre: 'Las Suertes de los Colonos', lugar: 'La Luisiana', tema: 'Perímetros y áreas', enemigos: ['cuadradon', 'perimetrax'], x: 72, y: 28,
    sinopsis: 'Perímetrax ha arrancado las estacas que marcaban las suertes de tierra de los colonos y nadie sabe ya cuánto mide cada parcela.',
    aventuras: [
      ['Las calles en cuadrícula', 'Recorre la traza en cuadrícula de La Luisiana y recoge las estacas de los agrimensores.', 'Calcula el perímetro de una manzana rectangular de 60 m × 40 m.', 'Recorrer el contorno de las manzanas'],
      ['Las suertes de tierra', 'Cuadradón mezcla los metros con los metros cuadrados para quedarse con las parcelas.', 'Calcula el área de una parcela rectangular de 12 m × 7 m.', 'Elegir la parcela con el área correcta'],
      ['La casa de postas', 'Reconstruye la casa de postas del Camino Real midiendo sus fachadas y frontones.', 'Calcula el área de un frontón triangular de base 10 m y altura 6 m.', 'Completar la fachada pieza a pieza'],
      ['El huerto del colono', 'Cuadradón ha juntado varias parcelas en un huerto con forma de L.', 'Calcula el área de una figura en L descomponiéndola en dos rectángulos.', 'Descomponer figuras compuestas'],
      ['La plaza mayor de la colonia', 'Perímetrax encierra la plaza en un laberinto de lindes.', 'Distingue perímetro y área, resuelve una figura compuesta y calcula el coste de vallar una parcela.', 'Combate en tres fases: regla, cálculo y transferencia']
    ]
  }),
  mundo(12, {
    nombre: 'El Campanario de las Medidas', lugar: 'La Campana', tema: 'Medida: sistema métrico decimal', enemigos: ['centimetrin', 'unidad_perdida'], x: 53, y: 18,
    sinopsis: 'Unidad Perdida ha desafinado la gran campana mezclando metros, litros y kilos. Solo quien sepa cambiar de unidad podrá volver a tocarla.',
    aventuras: [
      ['Las pesas del mercado', 'Recupera las pesas de la balanza del campanario y ordena las masas del mercado.', '¿Cuántos gramos son 2,5 kg?', 'Ordenar pesas en la balanza'],
      ['El cordel del campanero', 'Centimetrín corta el cordel de la campana en trozos de unidades distintas.', 'Expresa 3,4 m en centímetros.', 'Elegir el trozo de cordel correcto'],
      ['La espadaña', 'Reconstruye la espadaña sumando medidas expresadas en unidades diferentes.', 'Calcula 1,2 km + 350 m en metros.', 'Apilar sillares con medidas convertidas'],
      ['Las tinajas de aceite', 'Centimetrín vacía las tinajas del cortijo y mezcla litros con mililitros.', '¿Cuántos litros son 2 500 ml?', 'Llenar tinajas sin derramar'],
      ['El toque de campana', 'Unidad Perdida desafina el toque de la gran campana.', 'Descubre que cada unidad es diez veces la siguiente, convierte medidas mezcladas y aplica las unidades de superficie.', 'Combate en tres fases: regla, cálculo y transferencia']
    ]
  }),
  mundo(13, {
    nombre: 'Las Lagunas Escondidas', lugar: 'Lantejuela', tema: 'Números decimales', enemigos: ['decimalin', 'coma_flotante'], x: 71, y: 62,
    sinopsis: 'Coma Flotante ha movido las comas de las mediciones de las lagunas: ya nadie sabe cuánta agua queda ni cuántas aves han llegado.',
    aventuras: [
      ['Las libretas de la guarda', 'Recupera las hojas de las libretas de la reserva y ordena las mediciones.', 'Ordena 2,35; 2,5 y 2,305 de menor a mayor.', 'Ordenar marcas en la regla del nivel'],
      ['El nivel del agua', 'Decimalín sube y baja el nivel de la laguna a su antojo.', 'Si el agua mide 1,45 m y baja 0,38 m, ¿cuánto mide ahora?', 'Sumar y restar alineando las comas'],
      ['El observatorio de aves', 'Reconstruye el observatorio con tablones medidos en decimales.', 'Calcula 3,07 × 100 y 45,2 : 10.', 'Mover la coma para cortar tablones'],
      ['El censo de flamencos', 'Decimalín revuelve las cuentas del censo de aves.', 'Multiplica 2,4 × 1,5 y redondea 3,476 a las décimas.', 'Contar aves con prismáticos'],
      ['La gran laguna', 'Coma Flotante se esconde en medio de la gran laguna.', 'Descubre la regla para mover la coma, opera con decimales y resuelve un problema de la reserva.', 'Combate en tres fases: regla, cálculo y transferencia']
    ]
  })
];

const CARTAS = [].concat(
  cartas(11, '#7fb0d8', [
    ['Traza en cuadrícula', 'patrimonio', 'La Luisiana se trazó en el siglo XVIII con calles rectas que se cruzan en ángulo recto. Es un urbanismo planificado, propio del espíritu de la Ilustración.'],
    ['Colonos de Centroeuropa', 'historia', 'Las Nuevas Poblaciones de Andalucía se fundaron en tiempos de Carlos III con familias llegadas de Centroeuropa. Cada familia recibió una «suerte»: un lote de tierra para cultivar.'],
    ['El Camino Real', 'historia', 'La colonia se levantó junto al antiguo Camino Real que unía Madrid con Sevilla y Cádiz. Poblarlo hacía el viaje más seguro y daba servicio a los viajeros.'],
    ['Pablo de Olavide', 'historia', 'Ilustrado nacido en Lima, asistente de Sevilla y superintendente de las Nuevas Poblaciones. Dirigió la fundación de las colonias de Sierra Morena y Andalucía.'],
    ['Iglesia parroquial', 'patrimonio', 'Templo de la época de la colonización, de líneas sobrias, que preside el centro del pueblo. Como el resto de la colonia, se pensó con orden y simetría.'],
    ['El Campillo', 'campina', 'Aldea del término de La Luisiana que también nació como Nueva Población. Sus calles y parcelas recuerdan el reparto ordenado de la tierra entre los colonos.']
  ]),
  cartas(12, '#c8a050', [
    ['La gran campana', 'tradicion', 'El nombre del pueblo evoca las campanas, que durante siglos marcaron las horas y el trabajo en el campo. Una campana es también un prodigio de medida: su tamaño decide su sonido.'],
    ['Torre parroquial', 'patrimonio', 'La torre de la iglesia parroquial sobresale entre los tejados de La Campana y se ve desde los campos de alrededor. Desde ella se tocaban las campanas del pueblo.'],
    ['Campanas y relojes', 'tradicion', 'Antes de los relojes de bolsillo, las campanas avisaban de las horas, de las fiestas y de los peligros. Cada toque tenía un significado que todo el pueblo conocía.'],
    ['Pesos y medidas antiguas', 'historia', 'Antes del sistema métrico se usaban la vara, la arroba o la fanega, que cambiaban de una comarca a otra. En España el sistema métrico decimal se hizo oficial en 1849.'],
    ['Campiña de secano', 'campina', 'Entre La Campana y Fuentes se extienden campos de cereal, girasol y olivar, con cortijos en lo alto de las lomas. Sus parcelas se miden hoy en hectáreas.'],
    ['El toque manual de campanas', 'tradicion', 'Los toques manuales de campana son un patrimonio sonoro. En 2022 la UNESCO los reconoció en España como Patrimonio Cultural Inmaterial de la Humanidad.']
  ]),
  cartas(13, '#5ab8b0', [
    ['Lagunas endorreicas', 'campina', 'Son lagunas sin salida al mar: el agua de lluvia se acumula en hondonadas y se evapora en verano. Al secarse dejan una costra blanca de sal.'],
    ['Aves acuáticas', 'campina', 'En invierno y primavera las lagunas de la campiña reciben flamencos, cigüeñuelas, patos y otras aves. Muchas se detienen aquí durante sus migraciones.'],
    ['Reserva natural', 'patrimonio', 'Las lagunas de Lantejuela están protegidas como reserva natural por su valor para las aves. Es un humedal raro en plena campiña de secano.'],
    ['Olivar de la campiña', 'campina', 'El olivar rodea el pueblo y marca el paisaje en hileras ordenadas. La aceituna se pesa en kilos con decimales cuando llega a la cooperativa.'],
    ['Plaza e iglesia', 'patrimonio', 'La iglesia parroquial y la plaza son el corazón de Lantejuela. A su alrededor se celebran las fiestas y la vida diaria del pueblo.'],
    ['El observatorio de aves', 'campina', 'Desde los observatorios se cuentan las aves con prismáticos sin molestarlas. Los censos usan números decimales y porcentajes para seguir su evolución año a año.']
  ])
);

D.mundos = D.mundos.filter(w => w.id <= 10).concat(NUEVOS);
D.cartas = D.cartas.filter(c => c.mundo <= 10).concat(CARTAS);
D.historiaCentral = 'Los planos de los alarifes de Fuentes se han fragmentado en trece piezas del Compás de la Campiña. Cada reino conserva una pieza y seis cartas culturales. Al recuperar las trece piezas y dominar los desafíos, se restaura el archivo de Galois.';
// Caminos de la Campiña (distancias aproximadas por carretera, en km). Desde Fuentes se puede ir a cualquier pueblo vecino.
D.caminos = [
  [1, 12, 13], [1, 11, 16], [1, 4, 19], [1, 13, 22],
  [11, 3, 13], [12, 2, 22], [4, 2, 28], [4, 13, 17], [13, 6, 15], [3, 6, 34], [6, 5, 24],
  [2, 8, 22], [2, 10, 33], [8, 10, 16], [10, 7, 2], [7, 9, 8]
];
// Posiciones en el mapa (%), según la geografía real (sin escala).
const POS = { 1: [58, 44], 2: [37, 50], 3: [87, 22], 4: [50, 71], 5: [93, 62], 6: [83, 83], 7: [11, 56], 8: [26, 80], 9: [12, 27], 10: [22, 59], 11: [72, 28], 12: [52, 17], 13: [70, 61] };
D.mundos.forEach(w => { w.x = POS[w.id][0]; w.y = POS[w.id][1]; });
D.version = 3;

fs.writeFileSync(f, '/* Galois Legacy · 13 mundos, 65 aventuras detalladas, 78 cartas culturales. */\nwindow.GALOIS_CAMPINA=' + JSON.stringify(D, null, 2) + ';\n');
console.log('mundos', D.mundos.length, 'cartas', D.cartas.length);
