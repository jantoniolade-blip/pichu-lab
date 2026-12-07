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

## Referencias de patrimonio para Claude

Usa la fotografía de la ficha enlazada como referencia para la silueta, las proporciones y el número de torres, vanos o cuerpos. Conserva la arquitectura de la época que se indique, aunque cambies la luz, la vegetación o la paleta. Si el mapa comprime distancias para jugar, describe el conjunto como una recreación. En los fondos que reúnan lugares separados, elige un encuadre real o declara el montaje como una vista imaginaria.

| Mundo | Referencia principal y rasgo que debe verse |
| --- | --- |
| 1 · Fuentes de Andalucía | **Monclova** (`campina-1-1`): la foto desde el jardín muestra tres piezas. A la izquierda está la capilla, con espadaña, portada de columnas blancas y balcón. En el centro, la torre del homenaje cuadrangular y almenada, con el tramo izquierdo más alto, un panel de azulejos arriba y una ventana en arco con balcón de forja. A la derecha, la galería de dos plantas: tres arcos sobre columnas abajo, cinco ventanas en arco arriba y un torreón con tejado a cuatro aguas. **San José** (`campina-1-5`): usar la fachada de la calle Hermanas Sevilla fotografiada en la ficha municipal. **Gemasolar**: torre con receptor y campo de heliostatos, en su entorno agrícola. [Castillo de la Monclova (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Castillo_de_la_Monclova.jpg) · [Guía provincial, pág. 96](https://www.turismosevilla.org/sites/default/files/2020-09/Sevilla_Guia_MuseosyCentrosdeInterpretacion_2016.pdf) · [Iglesias](https://turismofuentesdeandalucia.com/iglesias-y-conventos/) · [Gemasolar](https://www.group.sener/proyecto/gemasolar/) |
| 2 · Carmona | Hay tres monumentos distintos. **Puerta de Sevilla** (`campina-2-1`) y su **alcázar** (`campina-2-6`) forman un solo conjunto: una torre alta y estrecha a la izquierda, un muro en talud que baja hacia el acceso, un arco de herradura y la muralla almenada a la derecha, todo de sillares ocres sin relieves ni escudos. La carta 2-1 encuadra el acceso completo y la 2-6 se acerca a la torre. **Puerta de Córdoba** (`campina-2-3`): dos torreones semioctogonales con merlones en punta y, entre ellos, una portada neoclásica. La portada tiene un solo arco central entre columnas pareadas, hornacinas con frontoncillo y medallones a los lados, y encima una balaustrada con jarrones y un ático con ventana, escudo y frontón. **Alcázar de Arriba** o del Rey Don Pedro: torre y lienzos en ruina junto al largo edificio del Parador, sobre el escarpe que mira a la vega. Para la **Necrópolis** (`campina-2-4`), mostrar las tumbas excavadas en el alcor. [Puerta de Córdoba](https://commons.wikimedia.org/wiki/File:Cordoba_Gate_-_Carmona.jpg) · [Puerta de Sevilla](https://commons.wikimedia.org/wiki/File:Carmona-Puerta_de_Sevilla_(enderezada)-20110916.jpg) · [Alcázar del Rey Don Pedro](https://commons.wikimedia.org/wiki/File:Alc%C3%A1zar_de_Rey_Don_Pedro_(Carmona,_Sevilla).jpg) · [Monumentos](https://turismo.carmona.org/monumentos/) · [Folleto de la Puerta de Córdoba](https://turismo.carmona.org/wp-content/uploads/puerta_de_cordoba__folleto_cuadrado.pdf) |
| 3 · Écija | **Torre de San Juan** (`campina-3-1`), **Santa Cruz** (`campina-3-2`) y **Plaza de España** (`campina-3-3`): tomar una referencia distinta para cada motivo. Mantener las diferencias entre cuerpos y remates de los campanarios. [Turismo de Écija](https://www.spain.info/es/destino/ecija/) |
| 4 · Marchena | **Arco de la Rosa o Puerta de Sevilla** (`campina-4-1`): portillo monumental de la muralla de Marchena. Contrastar el arco y los torreones con la vista de su propio recinto. [Turismo provincial](https://www.turismosevilla.org/es/la-provincia-de-sevilla/nuestros-pueblos/marchena) |
| 5 · Estepa | **Cerro de San Cristóbal** (`campina-5-2`): en la meseta están la Torre del Homenaje y Santa María la Mayor. Usar la vista oficial para situar cada edificio y el perfil de la ladera. [Conjunto monumental](https://www.turismosevilla.org/es/que-ver-y-hacer/patrimonio/monumentos/conjunto-historico-cerro-de-san-cristobal) |
| 6 · Osuna | **Antigua Universidad** (`campina-6-1`) y **Colegiata** (`campina-6-2`): consultar el plano y elegir un encuadre que preserve la silueta propia de cada edificio. [Plano turístico municipal](https://turismodeosuna.es/wp-content/uploads/2025/11/Plano-de-Osuna.pdf) |
| 7 · Triana | **Puente de Isabel II** (`campina-7-1`): arcos de hierro. Si la vista se dirige hacia el Altozano, la Capilla del Carmen identifica el extremo de Triana. [Visita Sevilla](https://visitasevilla.es/puente-de-triana/) |
| 8 · Alcalá de Guadaíra | **Molino de Benarosa** (`campina-8-2`): edificio y cauce del Guadaíra. Para el exterior, seguir la ficha y la foto del molino. La rueda del reto es un motivo didáctico aparte. [Turismo municipal](https://www.turismoalcaladeguadaira.es/molino-de-benarosa/) |
| 9 · Itálica (Santiponce) | **Anfiteatro** (`campina-9-1`) y **Casa de los Pájaros** (`campina-9-2`): conservar la forma del recinto y su estado de ruina. Usar el mosaico de pájaros como motivo de la carta, en el contexto de la casa. [Modelos 3D de la Junta](https://www.juntadeandalucia.es/organismos/culturapatrimoniohistoricoydeporte/servicios/actualidad/noticias/detalle/426547.html) |
| 10 · Sevilla | **Giralda** (`campina-10-3`): fuste almohade, campanario renacentista y Giraldillo. Para un fondo de ribera, la **Torre del Oro** tiene dos cuerpos inferiores dodecagonales y remate superior cilíndrico con cúpula. [Giralda](https://www.legacy.visitasevilla.es/historia/la-giralda-y-su-historia) · [Torre del Oro](https://www.legacy.visitasevilla.es/monumentos-y-cultura/torre-del-oro) |
| 11 · La Luisiana | **Purísima Concepción** (`campina-11-5`): usar la visita de la parroquia de La Luisiana. Para **El Campillo** (`campina-11-6`), usar la ficha de su Iglesia de Nuestra Señora de los Dolores si aparece un templo en la escena. [La Luisiana](https://turismolaluisianayelcampillo.com/que-visitar/iglesia-purisima-concepcion/) · [El Campillo](https://turismolaluisianayelcampillo.com/que-visitar/iglesia-ntra-sra-de-los-dolores/) |
| 12 · La Campana | **Santa María la Blanca** (`campina-12-2`): la foto de la ficha municipal muestra una fachada alta de ladrillo con un frontón triangular entre dos torres desiguales. La torre izquierda es más baja y estrecha y tiene un cupulín. La derecha es más alta y tiene un chapitel de azulejos azules y blancos. La portada tiene dos cuerpos en blanco y almagra: abajo, un arco de medio punto entre columnas rojas pareadas; arriba, una hornacina con el reloj y un balconcillo. A los lados hay alas encaladas con fajas de almagra. La espadaña que se repara en el reto pertenece a la ficción del juego. No conviene que una iglesia de una sola torre ocupe el primer plano de las cartas de La Campana, porque se tomaría por la parroquia del pueblo. [Fachada en la ficha municipal](https://ayuntamientodelacampana.es/patrimonio/#santa-maria-la-blanca) |
| 13 · Lantejuela | **Laguna del Gobierno**: humedal cercano al casco urbano, apropiado para el fondo y la observación de aves. **Reserva natural** (`campina-13-3`): la Ballestera y Calderón Chica, ambas en el término de Osuna. **Plaza de España y Purísima Concepción** (`campina-13-5`): iglesia actual de 1964, de una sola nave y pequeño campanario. [Laguna](https://www.lantejuela.org/es/municipio/situacion-y-transportes/) · [Reserva](https://www.juntadeandalucia.es/medioambiente/portal/web/ventanadelvisitante/detalle-buscador-mapa/-/asset_publisher/Jlbxh2qB3NwR/content/complejo-endorreico-de-la-lantejuela) · [Iglesia](https://www.lantejuela.org/es/temas/turismo/monumentos/) |

Para integrar una ilustración, comprueba primero la comparación con la foto y el recorte del álbum o del combate. Los PNG que ya están en la rama son candidatos de ilustración. La revisión de sus referencias y la aprobación visual de cada PNG son pasos distintos; registra en `imagenes.js` solo las versiones revisadas. Los escenarios con arte propio de Monclova, Puerta de Córdoba y Santa María la Blanca se comparten entre el mapa y el dibujo de respaldo de sus cartas.

### Estado de la revisión (mundos 1, 2 y 12)

Revisión hecha con las fotos enlazadas arriba. Las cartas **registradas** están en `imagenes.js` como WebP de 512 × 768 y ya se ven en el álbum. Los PNG originales siguen en la rama como candidatos.

| Archivo | Estado | Motivo |
| --- | --- | --- |
| `campina-1-1` | Necesita nueva ilustración | Muestra la torre con murallas y una puerta, pero no la galería de dos plantas ni la capilla. |
| `campina-1-2`, `campina-1-3`, `campina-1-4` | Registradas | Son escenas temáticas sin un monumento concreto. La 1-4 sitúa bien Gemasolar entre los trigales. |
| `campina-1-5` | Pendiente de referencia | La ficha municipal de iglesias no respondía (error 500) y no se ha podido comparar la fachada. |
| `campina-1-6` | Pendiente de referencia | Retrata una casa concreta sin foto con la que compararla. |
| `campina-2-1` | Necesita nueva ilustración | Dibuja dos torres simétricas con relieves heráldicos y una arquería. La puerta real tiene una sola torre alta, el muro en talud y el arco de herradura. |
| `campina-2-2` | Registrada | Murallas genéricas, con la torre de San Pedro al fondo. |
| `campina-2-3` | Necesita nueva ilustración | El arco con columnas pareadas se parece, pero faltan los dos torreones semioctogonales, la balaustrada y el ático. |
| `campina-2-4` | Necesita nueva ilustración | Inventa fachadas de templo con relieves. Debe mostrar tumbas excavadas en el alcor. |
| `campina-2-5` | Necesita nueva ilustración | Incluye una copa del mundo reconocible, una marca registrada. El resto de la escena sirve. |
| `campina-2-6` | Necesita nueva ilustración | Es un castillo genérico con estandartes que no corresponde a la torre del alcázar de la Puerta de Sevilla. |
| `campina-12-1`, `campina-12-3` | Necesitan nueva ilustración | Una iglesia de una sola torre ocupa el primer plano y se confundiría con la parroquia. Se pueden repetir con la espadaña sola o con Santa María según la foto. |
| `campina-12-2` | Necesita nueva ilustración | Dibuja una sola torre, sin frontón ni reloj. |
| `campina-12-4`, `campina-12-5`, `campina-12-6` | Registradas | Escenas temáticas. La iglesia del fondo queda lejana y la espadaña de la 12-6 pertenece a la ficción del reto. |
| `mundo-1.png` | Necesita nueva ilustración | Gemasolar está bien, pero la iglesia de ladrillo del primer plano no se corresponde con ninguna referencia y el castillo del cerro no es la Monclova. |
| `mundo-2.png` | Necesita nueva ilustración | Muestra una puerta simétrica con estandartes y un castillo genérico. |
| `mundo-12.png` | Necesita nueva ilustración | Muestra una iglesia de una sola torre en lugar de Santa María la Blanca. |
| `gemasolar.png` | Sin registrar | No hay ninguna carta del juego con ese id. |

Mientras no haya ilustración aprobada, el juego dibuja por código los monumentos de estas fotos. Esos dibujos se comparten entre el mapa, la carta de respaldo y la silueta del combate: `monclova`, `puerta_sevilla`, `alcazar_puerta_sevilla`, `puerta_cordoba`, `alcazar_arriba` y `santa_maria_campana`, en `shared/galois-escenarios.js`.

Segunda pasada (comparando los dibujos por código con las fotos, en el mapa, el álbum y el combate):

- **Monclova**: la capilla y la galería bajan para que la torre del homenaje domine, como en la foto. La espadaña llega a tres cuartos de la torre.
- **Puerta de Sevilla** y **alcázar de la Puerta de Sevilla**: torre más estrecha, talud, bloque del arco más alto que el talud y ciprés junto al acceso.
- **Puerta de Córdoba**: la portada dorada se distingue de los torreones, más claros, y se leen las columnas pareadas y la rosca del arco.
- **Santa María la Blanca**: se reconoce sin cambios por las dos torres desiguales, el frontón y el reloj.
- **Combates**: el fondo muestra el monumento marcado con `fondo: true` en `aventura/mundos.js`, que es la Monclova en Fuentes y Santa María en La Campana. En Carmona es la Puerta de Sevilla, que es la obra del mundo. La obra ficticia del reto, como la espadaña de La Campana, sigue apareciendo en los combates de construcción.
- **Alcázar de Arriba**: no se ha podido descargar la foto (Wikimedia limitó las peticiones), así que el dibujo queda sin comparar en esta pasada.

### Estado de la revisión (mundos 3, 4 y 5)

Fotos usadas: [Torre de San Juan](https://commons.wikimedia.org/wiki/File:Torre_de_San_Juan_de_%C3%89cija.JPG) · [Santa Cruz](https://commons.wikimedia.org/wiki/File:Ecija_-_Iglesia_de_Santa_Cruz_04.JPG) · [Santa María de Écija](https://commons.wikimedia.org/wiki/File:%C3%89cija9.jpg) · [Arco de la Rosa](https://commons.wikimedia.org/wiki/File:Puerta_Sevilla_Marchena.jpg) · [Castillo de Estepa](https://commons.wikimedia.org/wiki/File:Castillo_de_Estepa.jpg) · [Santa María la Mayor de Estepa](https://commons.wikimedia.org/wiki/File:Santa_Maria_(Estepa).JPG), la foto de su ficha en Wikipedia.

| Archivo | Estado | Motivo |
| --- | --- | --- |
| `campina-3-1` | Necesita nueva ilustración | Torre crema con azulejos azules que no corresponde a San Juan. La de San Juan tiene la caña de ladrillo rosado y tres cuerpos de cerámica blanca y azul. |
| `campina-3-2` | Necesita nueva ilustración | La caña aparece decorada. La de Santa Cruz es alta y lisa, con la parte alta de ladrillo rojizo. |
| `campina-3-3` | Pendiente de referencia | No se ha podido consultar una foto actual del Salón. |
| `campina-3-4`, `campina-3-5` | Registradas | Escenas temáticas: un mosaico y un futbolista anónimo de espaldas. |
| `campina-3-6` | Necesita nueva ilustración | Repite una torre inventada. El dibujo por código combina las tres torres reales. |
| `campina-4-1` | Necesita nueva ilustración | Muestra un arco encalado con remate barroco. El Arco de la Rosa es de sillería, con dos torres de merlones en punta. |
| `campina-4-2` | Necesita nueva ilustración | Murallas genéricas presentadas como de Marchena. Se puede repetir con el lienzo y los cipreses de la foto del Arco de la Rosa. |
| `campina-4-3` a `campina-4-6` | Registradas | Escenas temáticas o inventadas para el juego (olivar, almazara, azulejo y trigal). |
| `campina-5-1`, `campina-5-2` | Necesitan nueva ilustración | Torre ocre almenada. La Torre del Homenaje es un prisma liso de caliza clara, sin almenas. En la 5-2 la iglesia tampoco es Santa María la Mayor. |
| `campina-5-3` a `campina-5-6` | Registradas | Dulces, olivar y un plano inventado para el juego. |
| `mundo-3.png` | Necesita nueva ilustración | Palacio y torres genéricos. Debe mostrar las torres reales. |
| `mundo-4.png` | Necesita nueva ilustración | El arco tiene decoración de ladrillo que no tiene el Arco de la Rosa. |
| `mundo-5.png` | Necesita nueva ilustración | Castillo almenado genérico. |

Dibujos por código que sustituyen a los genéricos: `torre_san_juan`, `torre_santa_cruz`, `torre_santa_maria_ecija`, `arco_rosa`, `torre_homenaje` (redibujada) y `santa_maria_estepa`. En los combates, Écija muestra San Juan, que es su obra. Marchena muestra el Arco de la Rosa y Estepa la Torre del Homenaje, ambos marcados con `fondo: true`.

## Fondos de combate (13)

Prompt base: *Pixel art de 16 bits muy detallado, escenario panorámico para la pantalla de combate de un RPG clásico de consola: píxeles nítidos, paleta cálida andaluza, cielo amplio, capas de profundidad (fondo, plano medio y suelo). El tercio inferior de la imagen es suelo llano y despejado (tierra, empedrado o hierba) donde se colocarán los personajes: no pongas personajes, animales grandes ni objetos en ese tercio inferior. Sin texto, sin letras, sin marcos, sin interfaz, sin logotipos, sin marcas de agua.*

| Archivo | Petición para ChatGPT |
|---|---|
| `mundo-1.png` | Fondo de combate. Fuentes de Andalucía: elegir una vista desde el jardín de la Monclova, con la torre almenada y la galería en dos plantas, o una vista rural de Gemasolar con su torre receptora y su campo de heliostatos. Usar la referencia de la tabla. |
| `mundo-2.png` | Fondo de combate. Carmona: vista del acceso occidental con el Alcázar de la Puerta de Sevilla como protagonista. Torre alta a la izquierda, muro en talud, arco de herradura y muralla almenada, sin estandartes ni torres simétricas. Para una vista de la vega desde lo alto, usar el Alcázar de Arriba como referencia independiente. |
| `mundo-3.png` | Fondo de combate. Écija: horizonte de torres barrocas con azulejos de colores, palacios señoriales y el río Genil al fondo, bajo un sol intenso de verano. |
| `mundo-4.png` | Fondo de combate. Marchena: el Arco de la Rosa y sus torreones según la vista del recinto amurallado. Encuadrar el acceso en primer plano con espacio para el combate. |
| `mundo-5.png` | Fondo de combate. Estepa: el cerro de San Cristóbal con la torre del homenaje y una iglesia en lo alto, olivares en las laderas y la campiña vista desde arriba como un balcón. |
| `mundo-6.png` | Fondo de combate. Osuna: la fachada de la antigua Universidad renacentista en lo alto de la colina, la Colegiata y portadas barrocas de piedra en la calle. |
| `mundo-7.png` | Fondo de combate. Triana: la orilla del Guadalquivir con un puente de hierro de arcos, casas de colores, talleres de cerámica con azulejos y barcas en el río. |
| `mundo-8.png` | Fondo de combate. Alcalá de Guadaíra: ribera del Guadaíra a la altura del Molino de Benarosa, con su edificio real y el cauce. Usar otro encuadre si el protagonista es el castillo. |
| `mundo-9.png` | Fondo de combate. Itálica: elegir el anfiteatro en su estado arqueológico actual y reservar el suelo de la arena para el combate. El mosaico de la Casa de los Pájaros se representa en su carta. |
| `mundo-10.png` | Fondo de combate. Sevilla: elegir una vista del Guadalquivir con la Torre del Oro desde la orilla opuesta o un encuadre de la Giralda y la Catedral. Respetar la silueta de los monumentos en el punto de vista elegido. |
| `mundo-11.png` | Fondo de combate. La Luisiana: plaza Pablo de Olavide y su entorno urbano. Para la parroquia, usar la fachada de la Purísima Concepción de la ficha turística. |
| `mundo-12.png` | Fondo de combate. La Campana: plaza de Andalucía con la fachada de ladrillo de Santa María la Blanca, su frontón, sus dos torres desiguales (la derecha más alta, con chapitel de azulejos) y el reloj sobre la portada blanca y almagra. Dejar el suelo de la plaza despejado. |
| `mundo-13.png` | Fondo de combate. Lantejuela: Laguna del Gobierno, con orilla baja y aves acuáticas a distancia, siguiendo la referencia local. Dejar libre el suelo del primer plano. |

## Cartas (78)

Para cada carta, escribe: **«Carta `id`: …»** con el texto de la tabla. Las legendarias (★★★★) pueden pedirse «con luz dorada y más épica».

### Mundo 1 · Fuentes de Andalucía

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-1-1.png` | ★ | Carta. «Castillo de la Monclova» (Fuentes de Andalucía), visto desde el jardín de césped. En el centro, la torre del homenaje cuadrangular de piedra parda, almenada, con el tramo izquierdo más alto, un panel de azulejos arriba a la izquierda y una ventana en arco con balcón de forja a media altura. A la izquierda, una capilla ocre con espadaña y campana, una portada de columnas blancas y una puerta en arco. A la derecha, la galería de dos plantas en ocre amarillo: tres arcos de medio punto sobre columnas finas abajo, cinco ventanas en arco arriba y un tejado de tejas, rematada por un torreón con tejado a cuatro aguas. Sin murallas ni puertas fortificadas. |
| `campina-1-2.png` | ★ | Carta. Paso procesional de palio con la imagen vista de lejos entre velas y flores, ambiente de Semana Santa o romería, con respeto y sin detalles de rostro. Inspirado en: «Virgen de las Nieves» (Fuentes de Andalucía). Advocación mariana presente en la tradición religiosa andaluza, cuya festividad se celebra el 5 de agosto. Aparece aquí como parte del patrimonio artístico y cultural del pueblo. |
| `campina-1-3.png` | ★★ | Carta. «Alarifes Ruiz Florindo» (Fuentes de Andalucía). Familia de alarifes (maestros de obras) de Fuentes de Andalucía que trabajó en el barroco del siglo XVIII. El instituto de la localidad, punto de partida de esta aventura, lleva su nombre. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Fuentes de Andalucía alrededor. |
| `campina-1-4.png` | ★★ | Carta. «Campos de cereal» (Fuentes de Andalucía). La campiña sevillana es tierra de secano, de suelos fértiles y suaves lomas. El trigo, la cebada y el girasol se alternan con el olivar según la estación. En el horizonte, entre los trigales, se alza la central solar Gemasolar: una torre alta con la cima brillando como un pequeño sol y un enorme círculo de espejos a su alrededor. |
| `campina-1-5.png` | ★★★ | Carta. «Iglesia de San José». Iglesia del antiguo convento mercedario de Fuentes de Andalucía. Juan Ruiz Florindo culminó la fachada en 1737. Usar el encuadre de la referencia oficial de la tabla. |
| `campina-1-6.png` | ★★★★ | Carta. «Casa Fernández Peñaranda» (Fuentes de Andalucía). Casa señorial de Fuentes de Andalucía. Las portadas, rejas y patios de este tipo de casas reflejan la riqueza de la arquitectura civil de la villa. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Fuentes de Andalucía alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 2 · Carmona

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-2-1.png` | ★ | Carta. «Puerta de Sevilla» (Carmona), vista desde la plaza exterior. A la izquierda, una torre muy alta, estrecha y almenada, de sillares ocres en hiladas. A su derecha, un muro en talud que baja en diagonal hasta el cuerpo del acceso, más bajo y almenado, con un arco de herradura oscuro. Más a la derecha sigue la muralla almenada. Sin escudos, relieves, estandartes ni torres gemelas. Cipreses junto al muro. |
| `campina-2-2.png` | ★ | Carta. «Murallas de Carmona» (Carmona). Recinto defensivo que protegió la ciudad desde la Antigüedad. Se conservan tramos de muralla y varias puertas monumentales. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Carmona alrededor. |
| `campina-2-3.png` | ★★ | Carta. «Puerta de Córdoba» (Carmona), vista frontal desde el camino que sube de la vega. Dos grandes torreones semioctogonales de piedra dorada con merlones en punta flanquean una portada neoclásica. La portada tiene un solo arco de medio punto entre columnas pareadas y, a cada lado, una hornacina con frontoncillo y un medallón redondo. Encima hay una cornisa, una balaustrada con jarrones y un ático central con ventana, escudo liso y frontón triangular. |
| `campina-2-4.png` | ★★ | Carta. «Necrópolis romana» (Carmona). Ladera baja del alcor con tumbas excavadas en la roca: pozos y entradas rectangulares que bajan a cámaras subterráneas, escalones tallados y senderos entre olivos. Al fondo, Carmona en lo alto. Sin fachadas de templo ni relieves inventados. |
| `campina-2-5.png` | ★★★ | Carta. Homenaje al fútbol sevillano: un futbolista anónimo, visto de espaldas o de lejos (sin rostro reconocible), con una equipación de colores parecidos a los de su club, en un estadio lleno al atardecer. Inspirado en: «Sergio Ramos» (Carmona). Futbolista nacido en Camas en 1986 que debutó en el Sevilla FC. Fue campeón del mundo con la selección española en 2010. No copies escudos ni patrocinadores reales. |
| `campina-2-6.png` | ★★★★ | Carta. «Alcázar de la Puerta de Sevilla» (Carmona), en encuadre vertical cercano. La torre más alta del conjunto ocupa casi toda la altura: estrecha, de sillares ocres en hiladas, almenada y con astas de bandera arriba. A su derecha, el muro en talud y, abajo, el arco de herradura del acceso. Sin estandartes, escudos ni torres simétricas. Versión legendaria: luz dorada, brillos y aire épico. |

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
| `campina-11-5.png` | ★★★ | Carta. «Purísima Concepción de La Luisiana». La parroquia de la Purísima Concepción fue la primera construcción de la colonia. Se inauguró en 1769. Usar el encuadre de la referencia oficial de la tabla. |
| `campina-11-6.png` | ★★★★ | Carta. «El Campillo» (La Luisiana). Aldea del término de La Luisiana que también nació como Nueva Población. Sus calles y parcelas recuerdan el reparto ordenado de la tierra entre los colonos. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Luisiana alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 12 · La Campana

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-12-1.png` | ★ | Carta. «La gran campana» (La Campana). El nombre del pueblo evoca las campanas, que durante siglos marcaron las horas y el trabajo en el campo. Una campana es también un prodigio de medida: su tamaño decide su sonido. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. En primer plano, una espadaña encalada con su campana y sin iglesia de una sola torre; si se ve una iglesia del pueblo, que sea Santa María la Blanca con sus dos torres desiguales. |
| `campina-12-2.png` | ★ | Carta. «Santa María la Blanca» (La Campana), vista frontal desde la plaza de Andalucía, con palmeras a los lados. La fachada es alta y de ladrillo visto, con un frontón triangular entre dos torres desiguales: la izquierda es más baja y estrecha, con cupulín; la derecha es más alta, con campanas y un chapitel de azulejos azules y blancos. La portada, en blanco y almagra, tiene abajo una puerta de madera en arco de medio punto entre columnas rojas pareadas y arriba una hornacina con un reloj redondo de esfera blanca sobre un balconcillo. A los lados hay alas bajas encaladas con fajas de almagra. |
| `campina-12-3.png` | ★★ | Carta. «Campanas y relojes» (La Campana). Antes de los relojes de bolsillo, las campanas avisaban de las horas, de las fiestas y de los peligros. Cada toque tenía un significado que todo el pueblo conocía. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. En primer plano, una espadaña encalada con su campana y sin iglesia de una sola torre; si se ve una iglesia del pueblo, que sea Santa María la Blanca con sus dos torres desiguales. |
| `campina-12-4.png` | ★★ | Carta. «Pesos y medidas antiguas» (La Campana). Antes del sistema métrico se usaban la vara, la arroba o la fanega, que cambiaban de una comarca a otra. En España el sistema métrico decimal se hizo oficial en 1849. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. |
| `campina-12-5.png` | ★★★ | Carta. «Campiña de secano» (La Campana). Entre La Campana y Fuentes se extienden campos de cereal, girasol y olivar, con cortijos en lo alto de las lomas. Sus parcelas se miden hoy en hectáreas. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. |
| `campina-12-6.png` | ★★★★ | Carta. «El toque manual de campanas» (La Campana). Los toques manuales de campana son un patrimonio sonoro. En 2022 la UNESCO los reconoció en España como Patrimonio Cultural Inmaterial de la Humanidad. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de La Campana alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

### Mundo 13 · Lantejuela

| Archivo | Rareza | Petición para ChatGPT |
|---|---|---|
| `campina-13-1.png` | ★ | Carta. «Lagunas endorreicas» (Lantejuela). Son lagunas sin salida al mar: el agua de lluvia se acumula en hondonadas y se evapora en verano. Al secarse dejan una costra blanca de sal. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-2.png` | ★ | Carta. «Aves acuáticas» (Lantejuela). En invierno y primavera las lagunas de la campiña reciben flamencos, cigüeñuelas, patos y otras aves. Muchas se detienen aquí durante sus migraciones. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-3.png` | ★★ | Carta. «Reserva natural». La reserva natural del Complejo Endorreico de la Lantejuela protege las lagunas de la Ballestera y Calderón Chica, situadas en el término de Osuna. Sus aguas someras y salinas atraen a numerosas aves. Usar el encuadre de la referencia oficial de la tabla. |
| `campina-13-4.png` | ★★ | Carta. «Olivar de la campiña» (Lantejuela). El olivar rodea el pueblo y marca el paisaje en hileras ordenadas. La aceituna se pesa en kilos con decimales cuando llega a la cooperativa. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. |
| `campina-13-5.png` | ★★★ | Carta. «Plaza e iglesia». La iglesia de la Purísima Concepción está en la plaza de España de Lantejuela. El templo actual, de una sola nave y pequeño campanario, se inauguró en 1964. Usar el encuadre de la referencia oficial de la tabla. |
| `campina-13-6.png` | ★★★★ | Carta. «El observatorio de aves» (Lantejuela). Desde los observatorios se cuentan las aves con prismáticos sin molestarlas. Los censos usan números decimales y porcentajes para seguir su evolución año a año. Muestra este lugar o tema como una escena bonita y reconocible, con el paisaje de Lantejuela alrededor. Versión legendaria: luz dorada, brillos y aire épico. |

---
Generado con `node herramientas/prompts-imagenes.js` a partir de `coleccion/datos.js`.
