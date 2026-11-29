# Prompts para las ilustraciones de Galois Legacy

Estas imágenes son **opcionales**: si una carta o un mundo no tiene ilustración, el juego sigue dibujando su pixel art por código. Se pueden ir añadiendo poco a poco.

## Cómo usarlas

1. Pega en ChatGPT el **prompt de estilo** (una vez por conversación) y después, de una en una, las peticiones de cada carta o fondo. Así todas salen con el mismo estilo.
2. Formatos:
   - **Cartas**: vertical **1024 × 1536** (proporción 2:3; el juego la recorta un poco a 9:10). Solo la ilustración: el marco de rareza, las estrellas y el número de mundo los pone el juego.
   - **Fondos de combate**: horizontal **1536 × 1024**. El tercio inferior debe ser suelo despejado: ahí se colocan el héroe y el enemigo.
3. Guarda cada imagen con su nombre: `campina-1-1.png` para las cartas y `mundo-1.png` para los fondos.
4. Lo más cómodo: **pásame las imágenes** y las reduzco (WebP de unos 100 KB), las coloco en `assets/galois/cartas/` y `assets/galois/fondos/` y las apunto en `assets/galois/imagenes.js`.
   Si lo haces a mano, añade cada una a esa lista, por ejemplo `cartas: { 'campina-1-1': 'campina-1-1.png' }` y `fondos: { 1: 'mundo-1.png' }`.

> Las imágenes se ven compuestas con su marco al abrir el juego desde GitHub Pages. Abriendo los archivos con doble clic (`file://`) el navegador no deja componerlas y se muestra la ilustración sola.

## Prompt de estilo (pégalo primero)

```
Vas a crear ilustraciones para un videojuego educativo de Matemáticas ambientado en pueblos de la campiña de Sevilla (Andalucía). Estilo para TODAS las imágenes: Pixel art de 16 bits muy detallado, como la ilustración de una carta coleccionable de un RPG clásico de consola: píxeles nítidos y visibles, contornos oscuros, paleta cálida andaluza (ocres, cal blanca, azul cielo, verde olivo, dorado), luz suave de atardecer, mucha profundidad y pequeños detalles. Sin texto, sin letras, sin números, sin marcos, sin bordes, sin logotipos, sin marcas de agua. Cuando te pida una carta, haz una imagen vertical de 1024×1536 con el motivo centrado y bien visible, dejando aire arriba y abajo. Cuando te pida un fondo de combate, haz una imagen horizontal de 1536×1024: escenario panorámico con cielo amplio y capas de profundidad, y el tercio inferior de suelo llano y despejado, sin personajes ni objetos, porque ahí se colocarán el héroe y el enemigo. Responde solo con la imagen.
```

## Fondos de combate (13)

Prompt base: *Pixel art de 16 bits muy detallado, escenario panorámico para la pantalla de combate de un RPG clásico de consola: píxeles nítidos, paleta cálida andaluza, cielo amplio, capas de profundidad (fondo, plano medio y suelo). El tercio inferior de la imagen es suelo llano y despejado (tierra, empedrado o hierba) donde se colocarán los personajes: no pongas personajes, animales grandes ni objetos en ese tercio inferior. Sin texto, sin letras, sin marcos, sin interfaz, sin logotipos, sin marcas de agua.*

| Archivo | Petición para ChatGPT |
|---|---|
| `mundo-1.png` | Fondo de combate. Fuentes de Andalucía: plaza con una fuente de piedra, casas encaladas con rejas, una iglesia barroca de ladrillo con espadaña y, al fondo, trigales dorados, el perfil de un castillo medieval y la central solar Gemasolar: una torre alta con la cima brillando como un sol, rodeada por un gran círculo de miles de espejos (heliostatos) que reflejan el cielo. |
| `mundo-2.png` | Fondo de combate. Carmona: gran puerta fortificada de piedra dorada en la muralla, alcázar sobre la colina y la vega verde extendiéndose al fondo bajo un cielo de tarde. |
| `mundo-3.png` | Fondo de combate. Écija: horizonte de torres barrocas con azulejos de colores, palacios señoriales y el río Genil al fondo, bajo un sol intenso de verano. |
| `mundo-4.png` | Fondo de combate. Marchena: arco de la antigua muralla, iglesia gótico-mudéjar y un mar de olivos en hileras hasta el horizonte. |
| `mundo-5.png` | Fondo de combate. Estepa: el cerro de San Cristóbal con la torre del homenaje y una iglesia en lo alto, olivares en las laderas y la campiña vista desde arriba como un balcón. |
| `mundo-6.png` | Fondo de combate. Osuna: la fachada de la antigua Universidad renacentista en lo alto de la colina, la Colegiata y portadas barrocas de piedra en la calle. |
| `mundo-7.png` | Fondo de combate. Triana: la orilla del Guadalquivir con un puente de hierro de arcos, casas de colores, talleres de cerámica con azulejos y barcas en el río. |
| `mundo-8.png` | Fondo de combate. Alcalá de Guadaíra: el río Guadaíra con molinos harineros de piedra, pinares en la ribera y un castillo almohade en la colina. |
| `mundo-9.png` | Fondo de combate. Itálica: ruinas romanas con columnas, mosaicos en el suelo y las gradas de un gran anfiteatro al fondo, con cipreses y luz dorada. |
| `mundo-10.png` | Fondo de combate. Sevilla: la Giralda y la catedral gótica al fondo, naranjos, los arcos de un palacio mudéjar con jardines y el río con la Torre del Oro. |
| `mundo-11.png` | Fondo de combate. La Luisiana: pueblo de la Ilustración con calles rectas en cuadrícula, casas blancas iguales y ordenadas, una iglesia sobria en la plaza, un antiguo camino real con una casa de postas y parcelas de cultivo rectangulares al fondo. |
| `mundo-12.png` | Fondo de combate. La Campana: espadaña blanca con una gran campana de bronce brillando al sol, torre de la iglesia sobre los tejados y campos de cereal y girasol de secano con cortijos en las lomas. |
| `mundo-13.png` | Fondo de combate. Lantejuela: lagunas de la campiña con orillas blancas de sal, flamencos rosas y aves acuáticas a lo lejos, juncos, un observatorio de aves de madera y olivares alrededor, con el pueblo blanco al fondo. |

## Cartas (78)

Para cada carta, escribe: **«Carta `id`: …»** con el texto de la tabla. Las legendarias (★★★★) pueden pedirse «con luz dorada y más épica».

### Mundo 1 · Fuentes de Andalucía

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-1-1.png` | ★ | Carta. «Castillo de la Monclova» (Fuentes de Andalucía). Fortaleza de origen medieval situada en el término de Fuentes de Andalucía, en plena campiña. Sus muros recuerdan siglos de frontera y vigilancia de los caminos. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Fuentes de Andalucía alrededor. |
| `campina-1-2.png` | ★ | Carta. Paso procesional de palio con la imagen vista de lejos entre velas y flores, ambiente de Semana Santa o romería, con respeto y sin detalles de rostro. Inspirado en: «Virgen de las Nieves» (Fuentes de Andalucía). Advocación mariana presente en la tradición religiosa andaluza, cuya festividad se celebra el 5 de agosto. Aparece aquí como parte del patrimonio artístico y cultural del pueblo. |
| `campina-1-3.png` | ★★ | Carta. «Alarifes Ruiz Florindo» (Fuentes de Andalucía). Familia de alarifes (maestros de obras) de Fuentes de Andalucía que trabajó en el barroco del siglo XVIII. El instituto de la localidad, punto de partida de esta aventura, lleva su nombre. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Fuentes de Andalucía alrededor. |
| `campina-1-4.png` | ★★ | Carta. «Campos de cereal» (Fuentes de Andalucía). La campiña sevillana es tierra de secano, de suelos fértiles y suaves lomas. El trigo, la cebada y el girasol se alternan con el olivar según la estación. En el horizonte, entre los trigales, se alza la central solar Gemasolar: una torre alta con la cima brillando como un pequeño sol y un enorme círculo de espejos a su alrededor. |
| `campina-1-5.png` | ★★★ | Carta. «Iglesia de San José» (Fuentes de Andalucía). Templo del patrimonio religioso de Fuentes de Andalucía. Como otras iglesias de la villa, muestra la arquitectura andaluza de la Edad Moderna, con ladrillo, cal y torre. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Fuentes de Andalucía alrededor. |
| `campina-1-6.png` | ★★★★ | Carta. «Casa Fernández Peñaranda» (Fuentes de Andalucía). Casa señorial de Fuentes de Andalucía. Las portadas, rejas y patios de este tipo de casas reflejan la riqueza de la arquitectura civil de la villa. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Fuentes de Andalucía alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 2 · Carmona

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-2-1.png` | ★ | Carta. «Puerta de Sevilla» (Carmona). Puerta fortificada de origen romano, reformada en época islámica y cristiana. Es uno de los símbolos de Carmona y la entrada histórica desde el camino de Sevilla. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Carmona alrededor. |
| `campina-2-2.png` | ★ | Carta. «Murallas de Carmona» (Carmona). Recinto defensivo que protegió la ciudad desde la Antigüedad. Se conservan tramos de muralla y varias puertas monumentales. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Carmona alrededor. |
| `campina-2-3.png` | ★★ | Carta. «Puerta de Córdoba» (Carmona). Puerta de origen romano, reformada en la Edad Moderna con aspecto clásico. Se abría al camino que llevaba hacia Córdoba. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Carmona alrededor. |
| `campina-2-4.png` | ★★ | Carta. «Necrópolis romana» (Carmona). Cementerio de época romana con tumbas excavadas en la roca, como la Tumba de Servilia o la del Elefante. Es uno de los conjuntos arqueológicos más importantes de Andalucía. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Carmona alrededor. |
| `campina-2-5.png` | ★★★ | Carta. Homenaje al fútbol sevillano: un futbolista anónimo, visto de espaldas o de lejos (sin rostro reconocible), con una equipación de colores parecidos a los de su club, en un estadio lleno al atardecer. Inspirado en: «Sergio Ramos» (Carmona). Futbolista nacido en Camas en 1986 que debutó en el Sevilla FC. Fue campeón del mundo con la selección española en 2010. No copies escudos ni patrocinadores reales. |
| `campina-2-6.png` | ★★★★ | Carta. «Alcázar de la Puerta de Sevilla» (Carmona). Fortaleza levantada sobre la Puerta de Sevilla de Carmona. Desde su torre se domina la vega y los caminos que llegaban a la ciudad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Carmona alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 3 · Écija

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-3-1.png` | ★ | Carta. «Torre de San Juan» (Écija). Campanario barroco del siglo XVIII, decorado con azulejos de colores. Es una de las torres más admiradas del horizonte de Écija. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Écija alrededor. |
| `campina-3-2.png` | ★ | Carta. «Torre de Santa Cruz» (Écija). Torre de la iglesia de Santa Cruz, parte de la ruta de las torres ecijanas. Sus campanas y remates forman parte del perfil barroco de la ciudad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Écija alrededor. |
| `campina-3-3.png` | ★★ | Carta. «Plaza de España de Écija» (Écija). Plaza mayor de Écija, conocida popularmente como «el Salón». Es el centro de la vida de la ciudad y bajo ella se han hallado restos de su pasado. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Écija alrededor. |
| `campina-3-4.png` | ★★ | Carta. «Mosaicos de Astigi» (Écija). En época romana Écija se llamaba Astigi y fue una ciudad muy importante de la Bética. Muchos de sus mosaicos se exponen en el museo histórico de la ciudad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Écija alrededor. |
| `campina-3-5.png` | ★★★ | Carta. Homenaje al fútbol sevillano: un futbolista anónimo, visto de espaldas o de lejos (sin rostro reconocible), con una equipación de colores parecidos a los de su club, en un estadio lleno al atardecer. Inspirado en: «José Antonio Reyes» (Écija). Futbolista nacido en Utrera en 1983 que debutó muy joven en el Sevilla FC y jugó en clubes como el Arsenal. Ganó varias competiciones europeas con el Sevilla; falleció en 2019. No copies escudos ni patrocinadores reales. |
| `campina-3-6.png` | ★★★★ | Carta. «Ruta de las once torres» (Écija). Itinerario por los campanarios barrocos que dan a Écija el nombre de «ciudad de las torres». Recorrerlo es mirar la ciudad hacia arriba. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Écija alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 4 · Marchena

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-4-1.png` | ★ | Carta. «Puerta de Sevilla de Marchena» (Marchena). Puerta de la antigua muralla de Marchena, también conocida como Arco de la Rosa. Da paso al casco histórico de la villa. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Marchena alrededor. |
| `campina-4-2.png` | ★ | Carta. «Murallas de Marchena» (Marchena). Restos del recinto amurallado medieval que protegía Marchena. Sus tramos y puertas recuerdan la importancia de la villa en la campiña. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Marchena alrededor. |
| `campina-4-3.png` | ★★ | Carta. «Olivos de la Campiña» (Marchena). El olivar ocupa buena parte de la campiña sevillana. De la aceituna se obtienen aceite y aceituna de mesa, de la que la provincia de Sevilla es gran productora. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Marchena alrededor. |
| `campina-4-4.png` | ★★ | Carta. «Almazara tradicional» (Marchena). En la almazara se lava, muele y prensa la aceituna para obtener el aceite de oliva. Antes se usaban molinos de piedra y prensas de viga; hoy, máquinas modernas. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Marchena alrededor. |
| `campina-4-5.png` | ★★★ | Carta. «Azulejo de la cosecha» (Marchena). Pieza inventada para el juego, inspirada en los azulejos andaluces. Representa la cosecha repartida en partes iguales, como una fracción. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Marchena alrededor. |
| `campina-4-6.png` | ★★★★ | Carta. «Trigal compartido» (Marchena). Carta legendaria inventada para el juego. Simboliza el trabajo compartido en el campo: un todo que se reparte en partes. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Marchena alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 5 · Estepa

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-5-1.png` | ★ | Carta. «Torre del Homenaje» (Estepa). Torre del castillo medieval de Estepa, en lo alto del Cerro de San Cristóbal. Desde allí se domina un amplio paisaje de campiña y sierra. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Estepa alrededor. |
| `campina-5-2.png` | ★ | Carta. «Cerro de San Cristóbal» (Estepa). Cerro sobre el que se asentó la Estepa histórica, con su castillo y su iglesia. Por sus vistas, a Estepa la llaman «el Balcón de Andalucía». Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Estepa alrededor. |
| `campina-5-3.png` | ★★ | Carta. «Mantecados de Estepa» (Estepa). Dulce navideño de manteca, harina y azúcar, famoso en toda España. Su elaboración es una tradición artesanal e industrial muy importante en Estepa. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Estepa alrededor. |
| `campina-5-4.png` | ★★ | Carta. «Polvorones» (Estepa). Dulce de la misma familia que el mantecado, con almendra y forma ovalada, que se deshace al morderlo. Se envuelve tradicionalmente en papel de seda. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Estepa alrededor. |
| `campina-5-5.png` | ★★★ | Carta. «Olivares de Estepa» (Estepa). Los olivares rodean Estepa y forman terrazas en sus lomas. El aceite de la comarca tiene fama por su calidad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Estepa alrededor. |
| `campina-5-6.png` | ★★★★ | Carta. «Plano del castillo» (Estepa). Plano inventado para el juego. Sirve para practicar escalas: cada centímetro del papel representa una distancia real. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Estepa alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 6 · Osuna

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-6-1.png` | ★ | Carta. «Antigua Universidad de Osuna» (Osuna). Universidad fundada en el siglo XVI por el conde de Ureña. Su edificio, con torres en las esquinas y patio central, domina Osuna desde lo alto. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Osuna alrededor. |
| `campina-6-2.png` | ★ | Carta. «Colegiata de Osuna» (Osuna). Gran templo renacentista del siglo XVI, junto a la antigua universidad. Guarda obras de arte y el panteón de los duques de Osuna. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Osuna alrededor. |
| `campina-6-3.png` | ★★ | Carta. «Calle San Pedro» (Osuna). Calle de Osuna famosa por sus palacios y portadas barrocas. Pasear por ella es recorrer la arquitectura señorial de la villa. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Osuna alrededor. |
| `campina-6-4.png` | ★★ | Carta. «Canteras de Osuna» (Osuna). Antiguas canteras de piedra explotadas desde época romana. Sus paredes talladas forman hoy un paisaje singular junto a la localidad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Osuna alrededor. |
| `campina-6-5.png` | ★★★ | Carta. «Villa ducal» (Osuna). Osuna fue sede del ducado del mismo nombre, uno de los más poderosos de España. Sus palacios e iglesias recuerdan aquella época. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Osuna alrededor. |
| `campina-6-6.png` | ★★★★ | Carta. «Pergamino de la incógnita» (Osuna). Objeto inventado para el juego. Esconde expresiones algebraicas: letras que guardan números desconocidos. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Osuna alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 7 · Triana (Sevilla)

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-7-1.png` | ★ | Carta. «Puente de Isabel II» (Triana (Sevilla)). Inaugurado en 1852, fue el primer puente fijo de hierro sobre el Guadalquivir en Sevilla. Une el barrio de Triana con el centro de la ciudad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Triana (Sevilla) alrededor. |
| `campina-7-2.png` | ★ | Carta. Paso procesional de palio con la imagen vista de lejos entre velas y flores, ambiente de Semana Santa o romería, con respeto y sin detalles de rostro. Inspirado en: «Esperanza de Triana» (Triana (Sevilla)). Advocación mariana de la Hermandad de la Esperanza de Triana, muy vinculada a los marineros del barrio. Procesiona en la Madrugada del Viernes Santo. |
| `campina-7-3.png` | ★★ | Carta. Paso procesional de palio con la imagen vista de lejos entre velas y flores, ambiente de Semana Santa o romería, con respeto y sin detalles de rostro. Inspirado en: «Virgen de la Estrella» (Triana (Sevilla)). Advocación de la Hermandad de la Estrella, del barrio de Triana. Procesiona el Domingo de Ramos y es muy querida en el barrio. |
| `campina-7-4.png` | ★★ | Carta. «Cerámica de Triana» (Triana (Sevilla)). Triana es desde hace siglos un gran centro alfarero. Sus talleres han dado azulejos, platos y piezas de cerámica que decoran toda Sevilla. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Triana (Sevilla) alrededor. |
| `campina-7-5.png` | ★★★ | Carta. Homenaje al fútbol sevillano: un futbolista anónimo, visto de espaldas o de lejos (sin rostro reconocible), con una equipación de colores parecidos a los de su club, en un estadio lleno al atardecer. Inspirado en: «Joaquín Sánchez» (Triana (Sevilla)). Futbolista nacido en El Puerto de Santa María en 1981, símbolo del Real Betis Balompié. Se retiró en 2023, con más de 40 años. No copies escudos ni patrocinadores reales. |
| `campina-7-6.png` | ★★★★ | Carta. Homenaje al fútbol sevillano: un futbolista anónimo, visto de espaldas o de lejos (sin rostro reconocible), con una equipación de colores parecidos a los de su club, en un estadio lleno al atardecer. Inspirado en: «Rafael Gordillo» (Triana (Sevilla)). Futbolista nacido en Almendralejo en 1957, referente histórico del Real Betis Balompié. También jugó en el Real Madrid y en la selección española. No copies escudos ni patrocinadores reales. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 8 · Alcalá de Guadaíra

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-8-1.png` | ★ | Carta. «Castillo de Alcalá» (Alcalá de Guadaíra). Castillo de origen almohade, uno de los mayores recintos fortificados de la provincia. Se alza sobre el río Guadaíra. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Alcalá de Guadaíra alrededor. |
| `campina-8-2.png` | ★ | Carta. «Molinos del Guadaíra» (Alcalá de Guadaíra). Durante siglos, decenas de molinos harineros aprovecharon la corriente del Guadaíra. Molían el trigo con el que se hacía el famoso pan de Alcalá. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Alcalá de Guadaíra alrededor. |
| `campina-8-3.png` | ★★ | Carta. «Río Guadaíra» (Alcalá de Guadaíra). Afluente del Guadalquivir que atraviesa Alcalá de Guadaíra. Sus orillas, con pinares y molinos, forman un paisaje muy valioso. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Alcalá de Guadaíra alrededor. |
| `campina-8-4.png` | ★★ | Carta. «Puente del Dragón» (Alcalá de Guadaíra). Puente moderno de Alcalá de Guadaíra cuya estructura, recubierta de cerámica, recuerda a un dragón. Es uno de los iconos contemporáneos de la ciudad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Alcalá de Guadaíra alrededor. |
| `campina-8-5.png` | ★★★ | Carta. «Pan de Alcalá» (Alcalá de Guadaíra). A Alcalá se la conoció como «Alcalá de los Panaderos» porque abastecía de pan a Sevilla. La tradición panadera sigue viva en el pueblo. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Alcalá de Guadaíra alrededor. |
| `campina-8-6.png` | ★★★★ | Carta. «Rueda del molino» (Alcalá de Guadaíra). Rueda inspirada en los molinos hidráulicos. El agua mueve la rueda y la rueda mueve la piedra que muele el grano. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Alcalá de Guadaíra alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 9 · Itálica (Santiponce)

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-9-1.png` | ★ | Carta. «Anfiteatro de Itálica» (Itálica (Santiponce)). Uno de los mayores anfiteatros del Imperio romano, con capacidad para unos 25 000 espectadores. Se usaba para espectáculos de gladiadores. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Itálica (Santiponce) alrededor. |
| `campina-9-2.png` | ★ | Carta. «Mosaico romano» (Itálica (Santiponce)). Los suelos de las casas de Itálica se decoraban con mosaicos de teselas: figuras geométricas, aves y escenas mitológicas. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Itálica (Santiponce) alrededor. |
| `campina-9-3.png` | ★★ | Carta. «Teatro de Itálica» (Itálica (Santiponce)). Teatro romano de Itálica, donde se representaban obras para el público de la ciudad. Sus gradas siguen en pie en el actual Santiponce. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Itálica (Santiponce) alrededor. |
| `campina-9-4.png` | ★★ | Carta. «Trajano» (Itálica (Santiponce)). Marco Ulpio Trajano nació en Itálica en el año 53 y fue el primer emperador romano nacido fuera de Italia. Bajo su gobierno el Imperio alcanzó su mayor extensión. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Itálica (Santiponce) alrededor. |
| `campina-9-5.png` | ★★★ | Carta. «Adriano» (Itálica (Santiponce)). Emperador romano muy ligado a Itálica, de donde procedía su familia. Embelleció la ciudad con nuevos barrios y edificios. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Itálica (Santiponce) alrededor. |
| `campina-9-6.png` | ★★★★ | Carta. «Santiponce histórico» (Itálica (Santiponce)). Localidad sevillana junto a la que se conservan las ruinas de Itálica. También alberga el monasterio de San Isidoro del Campo. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Itálica (Santiponce) alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 10 · Sevilla

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-10-1.png` | ★ | Carta. Paso procesional de palio con la imagen vista de lejos entre velas y flores, ambiente de Semana Santa o romería, con respeto y sin detalles de rostro. Inspirado en: «Esperanza Macarena» (Sevilla). Advocación mariana de la Hermandad de la Macarena, cuya basílica está junto a las murallas de Sevilla. Procesiona en la Madrugada del Viernes Santo. |
| `campina-10-2.png` | ★ | Carta. Paso procesional de palio con la imagen vista de lejos entre velas y flores, ambiente de Semana Santa o romería, con respeto y sin detalles de rostro. Inspirado en: «Virgen de los Reyes» (Sevilla). Patrona de Sevilla y de su archidiócesis, venerada en la Catedral. Su procesión del 15 de agosto es una de las tradiciones más antiguas de la ciudad. |
| `campina-10-3.png` | ★★ | Carta. «La Giralda» (Sevilla). Antiguo alminar almohade del siglo XII, al que en el siglo XVI se añadió el campanario renacentista. Mide unos 100 metros y la corona el Giraldillo. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Sevilla alrededor. |
| `campina-10-4.png` | ★★ | Carta. «Real Alcázar» (Sevilla). Conjunto de palacios y jardines usado por los reyes durante siglos, con arte mudéjar. Es Patrimonio de la Humanidad junto con la Catedral y el Archivo de Indias. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Sevilla alrededor. |
| `campina-10-5.png` | ★★★ | Carta. Homenaje al fútbol sevillano: un futbolista anónimo, visto de espaldas o de lejos (sin rostro reconocible), con una equipación de colores parecidos a los de su club, en un estadio lleno al atardecer. Inspirado en: «Jesús Navas» (Sevilla). Futbolista nacido en Los Palacios y Villafranca en 1985, capitán y leyenda del Sevilla FC. Fue campeón del mundo con la selección española en 2010. No copies escudos ni patrocinadores reales. |
| `campina-10-6.png` | ★★★★ | Carta. «Plaza de España» (Sevilla). Obra del arquitecto Aníbal González para la Exposición Iberoamericana de 1929. Sus bancos de azulejos representan las provincias de España. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Sevilla alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 11 · La Luisiana

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-11-1.png` | ★ | Carta. «Traza en cuadrícula» (La Luisiana). La Luisiana se trazó en el siglo XVIII con calles rectas que se cruzan en ángulo recto. Es un urbanismo planificado, propio del espíritu de la Ilustración. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Luisiana alrededor. |
| `campina-11-2.png` | ★ | Carta. «Colonos de Centroeuropa» (La Luisiana). Las Nuevas Poblaciones de Andalucía se fundaron en tiempos de Carlos III con familias llegadas de Centroeuropa. Cada familia recibió una «suerte»: un lote de tierra para cultivar. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Luisiana alrededor. |
| `campina-11-3.png` | ★★ | Carta. «El Camino Real» (La Luisiana). La colonia se levantó junto al antiguo Camino Real que unía Madrid con Sevilla y Cádiz. Poblarlo hacía el viaje más seguro y daba servicio a los viajeros. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Luisiana alrededor. |
| `campina-11-4.png` | ★★ | Carta. «Pablo de Olavide» (La Luisiana). Ilustrado nacido en Lima, asistente de Sevilla y superintendente de las Nuevas Poblaciones. Dirigió la fundación de las colonias de Sierra Morena y Andalucía. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Luisiana alrededor. |
| `campina-11-5.png` | ★★★ | Carta. «Iglesia parroquial» (La Luisiana). Templo de la época de la colonización, de líneas sobrias, que preside el centro del pueblo. Como el resto de la colonia, se pensó con orden y simetría. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Luisiana alrededor. |
| `campina-11-6.png` | ★★★★ | Carta. «El Campillo» (La Luisiana). Aldea del término de La Luisiana que también nació como Nueva Población. Sus calles y parcelas recuerdan el reparto ordenado de la tierra entre los colonos. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Luisiana alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 12 · La Campana

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-12-1.png` | ★ | Carta. «La gran campana» (La Campana). El nombre del pueblo evoca las campanas, que durante siglos marcaron las horas y el trabajo en el campo. Una campana es también un prodigio de medida: su tamaño decide su sonido. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. |
| `campina-12-2.png` | ★ | Carta. «Torre parroquial» (La Campana). La torre de la iglesia parroquial sobresale entre los tejados de La Campana y se ve desde los campos de alrededor. Desde ella se tocaban las campanas del pueblo. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. |
| `campina-12-3.png` | ★★ | Carta. «Campanas y relojes» (La Campana). Antes de los relojes de bolsillo, las campanas avisaban de las horas, de las fiestas y de los peligros. Cada toque tenía un significado que todo el pueblo conocía. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. |
| `campina-12-4.png` | ★★ | Carta. «Pesos y medidas antiguas» (La Campana). Antes del sistema métrico se usaban la vara, la arroba o la fanega, que cambiaban de una comarca a otra. En España el sistema métrico decimal se hizo oficial en 1849. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. |
| `campina-12-5.png` | ★★★ | Carta. «Campiña de secano» (La Campana). Entre La Campana y Fuentes se extienden campos de cereal, girasol y olivar, con cortijos en lo alto de las lomas. Sus parcelas se miden hoy en hectáreas. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. |
| `campina-12-6.png` | ★★★★ | Carta. «El toque manual de campanas» (La Campana). Los toques manuales de campana son un patrimonio sonoro. En 2022 la UNESCO los reconoció en España como Patrimonio Cultural Inmaterial de la Humanidad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 13 · Lantejuela

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-13-1.png` | ★ | Carta. «Lagunas endorreicas» (Lantejuela). Son lagunas sin salida al mar: el agua de lluvia se acumula en hondonadas y se evapora en verano. Al secarse dejan una costra blanca de sal. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-2.png` | ★ | Carta. «Aves acuáticas» (Lantejuela). En invierno y primavera las lagunas de la campiña reciben flamencos, cigüeñuelas, patos y otras aves. Muchas se detienen aquí durante sus migraciones. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-3.png` | ★★ | Carta. «Reserva natural» (Lantejuela). Las lagunas de Lantejuela están protegidas como reserva natural por su valor para las aves. Es un humedal raro en plena campiña de secano. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-4.png` | ★★ | Carta. «Olivar de la campiña» (Lantejuela). El olivar rodea el pueblo y marca el paisaje en hileras ordenadas. La aceituna se pesa en kilos con decimales cuando llega a la cooperativa. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-5.png` | ★★★ | Carta. «Plaza e iglesia» (Lantejuela). La iglesia parroquial y la plaza son el corazón de Lantejuela. A su alrededor se celebran las fiestas y la vida diaria del pueblo. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-6.png` | ★★★★ | Carta. «El observatorio de aves» (Lantejuela). Desde los observatorios se cuentan las aves con prismáticos sin molestarlas. Los censos usan números decimales y porcentajes para seguir su evolución año a año. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

---
Generado con `node herramientas/prompts-imagenes.js` a partir de `coleccion/datos.js`.
