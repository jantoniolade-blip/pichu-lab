/* Genera assets/galois/PROMPTS-IMAGENES.md con los prompts para crear las
   ilustraciones de las cartas y los fondos de combate con ChatGPT (u otro generador).
   Uso: node herramientas/prompts-imagenes.js */
const fs = require('fs'), path = require('path');
global.window = {};
require('../coleccion/datos.js');
const D = window.GALOIS_CAMPINA;

const ESTILO = 'Pixel art de 16 bits muy detallado, como la ilustración de una carta coleccionable de un RPG clásico de consola: píxeles nítidos y visibles, contornos oscuros, paleta cálida andaluza (ocres, cal blanca, azul cielo, verde olivo, dorado), luz suave de atardecer, mucha profundidad y pequeños detalles. Sin texto, sin letras, sin números, sin marcos, sin bordes, sin logotipos, sin marcas de agua.';
const FONDO = 'Pixel art de 16 bits muy detallado, escenario panorámico para la pantalla de combate de un RPG clásico de consola: píxeles nítidos, paleta cálida andaluza, cielo amplio, capas de profundidad (fondo, plano medio y suelo). El tercio inferior de la imagen es suelo llano y despejado (tierra, empedrado o hierba) donde se colocarán los personajes: no pongas personajes, animales grandes ni objetos en ese tercio inferior. Sin texto, sin letras, sin marcos, sin interfaz, sin logotipos, sin marcas de agua.';

const ESCENA_FONDO = {
  1: 'Fuentes de Andalucía: plaza con una fuente de piedra, casas encaladas con rejas, una iglesia barroca de ladrillo con espadaña y, al fondo, trigales dorados, el perfil de un castillo medieval y la central solar Gemasolar: una torre alta con la cima brillando como un sol, rodeada por un gran círculo de miles de espejos (heliostatos) que reflejan el cielo.',
  2: 'Carmona: gran puerta fortificada de piedra dorada en la muralla, alcázar sobre la colina y la vega verde extendiéndose al fondo bajo un cielo de tarde.',
  3: 'Écija: horizonte de torres barrocas con azulejos de colores, palacios señoriales y el río Genil al fondo, bajo un sol intenso de verano.',
  4: 'Marchena: arco de la antigua muralla, iglesia gótico-mudéjar y un mar de olivos en hileras hasta el horizonte.',
  5: 'Estepa: el cerro de San Cristóbal con la torre del homenaje y una iglesia en lo alto, olivares en las laderas y la campiña vista desde arriba como un balcón.',
  6: 'Osuna: la fachada de la antigua Universidad renacentista en lo alto de la colina, la Colegiata y portadas barrocas de piedra en la calle.',
  7: 'Triana: la orilla del Guadalquivir con un puente de hierro de arcos, casas de colores, talleres de cerámica con azulejos y barcas en el río.',
  8: 'Alcalá de Guadaíra: el río Guadaíra con molinos harineros de piedra, pinares en la ribera y un castillo almohade en la colina.',
  9: 'Itálica: ruinas romanas con columnas, mosaicos en el suelo y las gradas de un gran anfiteatro al fondo, con cipreses y luz dorada.',
  10: 'Sevilla: la Giralda y la catedral gótica al fondo, naranjos, los arcos de un palacio mudéjar con jardines y el río con la Torre del Oro.',
  11: 'La Luisiana: pueblo de la Ilustración con calles rectas en cuadrícula, casas blancas iguales y ordenadas, una iglesia sobria en la plaza, un antiguo camino real con una casa de postas y parcelas de cultivo rectangulares al fondo.',
  12: 'La Campana: espadaña blanca con una gran campana de bronce brillando al sol, torre de la iglesia sobre los tejados y campos de cereal y girasol de secano con cortijos en las lomas.',
  13: 'Lantejuela: lagunas de la campiña con orillas blancas de sal, flamencos rosas y aves acuáticas a lo lejos, juncos, un observatorio de aves de madera y olivares alrededor, con el pueblo blanco al fondo.'
};

function escenaCarta(c, w) {
  if (c.id === 'campina-1-4') return `«${c.nombre}» (${w.lugar}). ${c.descripcion} En el horizonte, entre los trigales, se alza la central solar Gemasolar: una torre alta con la cima brillando como un pequeño sol y un enorme círculo de espejos a su alrededor.`;
  const base = `«${c.nombre}» (${w.lugar}). ${c.descripcion}`;
  if (c.categoria === 'futbol') return `Homenaje al fútbol sevillano: un futbolista anónimo, visto de espaldas o de lejos (sin rostro reconocible), con una equipación de colores parecidos a los de su club, en un estadio lleno al atardecer. Inspirado en: ${base} No copies escudos ni patrocinadores reales.`;
  if (c.categoria === 'devocion') return `Paso procesional de palio con la imagen vista de lejos entre velas y flores, ambiente de Semana Santa o romería, con respeto y sin detalles de rostro. Inspirado en: ${base}`;
  return `${base} Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de ${w.lugar} alrededor.`;
}

let md = `# Prompts para las ilustraciones de Galois Legacy

Estas imágenes son **opcionales**: si una carta o un mundo no tiene ilustración, el juego sigue dibujando su pixel art por código. Se pueden ir añadiendo poco a poco.

## Cómo usarlas

1. Pega en ChatGPT el **prompt de estilo** (una vez por conversación) y después, de una en una, las peticiones de cada carta o fondo. Así todas salen con el mismo estilo.
2. Formatos:
   - **Cartas**: vertical **1024 × 1536** (proporción 2:3; el juego la recorta un poco a 9:10). Solo la ilustración: el marco de rareza, las estrellas y el número de mundo los pone el juego.
   - **Fondos de combate**: horizontal **1536 × 1024**. El tercio inferior debe ser suelo despejado: ahí se colocan el héroe y el enemigo.
3. Guarda cada imagen con su nombre: \`campina-1-1.png\` para las cartas y \`mundo-1.png\` para los fondos.
4. Lo más cómodo: **pásame las imágenes** y las reduzco (WebP de unos 100 KB), las coloco en \`assets/galois/cartas/\` y \`assets/galois/fondos/\` y las apunto en \`assets/galois/imagenes.js\`.
   Si lo haces a mano, añade cada una a esa lista, por ejemplo \`cartas: { 'campina-1-1': 'campina-1-1.png' }\` y \`fondos: { 1: 'mundo-1.png' }\`.

> Las imágenes se ven compuestas con su marco al abrir el juego desde GitHub Pages. Abriendo los archivos con doble clic (\`file://\`) el navegador no deja componerlas y se muestra la ilustración sola.

## Prompt de estilo (pégalo primero)

\`\`\`
Vas a crear ilustraciones para un videojuego educativo de Matemáticas ambientado en pueblos de la campiña de Sevilla (Andalucía). Estilo para TODAS las imágenes: ${ESTILO} Cuando te pida una carta, haz una imagen vertical de 1024×1536 con el motivo centrado y bien visible, dejando aire arriba y abajo. Cuando te pida un fondo de combate, haz una imagen horizontal de 1536×1024: escenario panorámico con cielo amplio y capas de profundidad, y el tercio inferior de suelo llano y despejado, sin personajes ni objetos, porque ahí se colocarán el héroe y el enemigo. Responde solo con la imagen.
\`\`\`

## Fondos de combate (13)

Prompt base: *${FONDO}*

| Archivo | Petición para ChatGPT |
|---|---|
`;
D.mundos.forEach(w => { md += `| \`mundo-${w.id}.png\` | Fondo de combate. ${ESCENA_FONDO[w.id]} |\n`; });

md += `\n## Cartas (${D.cartas.length})\n\nPara cada carta, escribe: **«Carta \`id\`: …»** con el texto de la tabla. Las legendarias (★★★★) pueden pedirse «con luz dorada y más épica».\n`;
D.mundos.forEach(w => {
  md += `\n### Mundo ${w.id} · ${w.lugar}\n\n| Archivo | Rareza | Petición para ChatGPT |\n|---|---|---|\n`;
  D.cartas.filter(c => c.mundo === w.id).forEach(c => {
    const r = { comun: '★', rara: '★★', epica: '★★★', legendaria: '★★★★' }[c.rareza];
    md += `| \`${c.id}.png\` | ${r} | Carta. ${escenaCarta(c, w).replace(/\|/g, '/')}${c.rareza === 'legendaria' ? ' Versión legendaria: luz dorada, brillos y aire épico.' : ''} |\n`;
  });
});
md += `\n---\nGenerado con \`node herramientas/prompts-imagenes.js\` a partir de \`coleccion/datos.js\`.\n`;
fs.writeFileSync(path.join(__dirname, '../assets/galois/PROMPTS-IMAGENES.md'), md);
const lista = [];
D.mundos.forEach(w => {
  lista.push(`mundo-${w.id}.png · Fondo de combate (horizontal 1536×1024). ${ESCENA_FONDO[w.id]}`);
  D.cartas.filter(c => c.mundo === w.id).forEach(c => lista.push(`${c.id}.png · Carta (vertical 1024×1536). ${escenaCarta(c, w)}${c.rareza === 'legendaria' ? ' Versión legendaria: luz dorada, brillos y aire épico.' : ''}`));
});
lista.push('gemasolar.png · Carta especial (vertical 1024×1536). La central solar Gemasolar, en el término de Fuentes de Andalucía: una torre alta en el centro con la cima brillando como un sol y miles de espejos (heliostatos) formando un gran círculo sobre la campiña, al atardecer, con trigales alrededor. Versión legendaria: luz dorada, brillos y aire épico.');
const guion = `GUION PARA CHATGPT · GALOIS LEGACY (${lista.length} imágenes)\n\n` +
  'Vas a crear TODAS las ilustraciones de un videojuego educativo de Matemáticas ambientado en pueblos de la campiña de Sevilla (Andalucía). No me preguntes cuál empezar: hazlas en el orden de esta lista, UNA imagen por respuesta, empezando por la número 1. Al pie de cada imagen escribe solo su número y su nombre de archivo. Cuando yo escriba «siguiente», haz la siguiente de la lista. Si escribo «repite», vuelve a hacer la última con otra versión.\n\n' +
  'Estilo para TODAS: ' + ESTILO + '\n' +
  'Cartas: imagen vertical 1024×1536 con el motivo centrado y bien visible, dejando aire arriba y abajo. Fondos de combate: imagen horizontal 1536×1024, cielo amplio y capas de profundidad, y el tercio inferior de suelo llano y despejado, sin personajes ni objetos (ahí se colocan el héroe y el enemigo). Futbolistas y vírgenes: sin rostro reconocible y sin escudos ni logotipos.\n\nLISTA:\n' +
  lista.map((t, i) => (i + 1) + '. ' + t).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, '../assets/galois/GUION-CHATGPT.txt'), guion);
console.log('ok', md.length);
