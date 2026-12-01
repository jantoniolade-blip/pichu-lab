# Galois Legacy · Prompts para ChatGPT

Faltan **61 ilustraciones de cartas** y los **13 fondos de combate**. El juego ya tiene 17 cartas ilustradas; las demás se dibujan con pixel art por código hasta que tengan imagen.

## Cómo usarlo

1. Abre una conversación nueva en ChatGPT y pega primero el **bloque de estilo** (el de cartas o el de fondos).
2. Después pide **una imagen por mensaje** con su prompt. Si la carta indica una referencia, adjunta ese PNG de `assets/galois-legacy/patrimonio/`; si no hay, busca una foto real del monumento y adjúntala.
3. Compara el resultado con la foto real antes de aceptarlo: tiene que reconocerse el monumento, aunque sea una versión artística.
4. Guarda cada imagen con el nombre indicado (por ejemplo `campina-2-5.webp`) y pásamelas. Yo las convierto al tamaño del juego y las añado a `assets/galois/imagenes.js`.

---

## Bloque de estilo · CARTAS (pégalo una vez al principio)

```
Vas a crear ilustraciones para las cartas coleccionables de un videojuego educativo
para alumnos de 12 años, ambientado en la Campiña de Sevilla.

Estilo (igual para todas):
- Pixel art detallado de 16 bits con acabado pictórico, como una ilustración de
  RPG moderno. Píxeles visibles pero con mucho detalle.
- Luz cálida de tarde andaluza: cielo azul con nubes doradas y rosadas, paredes
  encaladas, tejas rojas, macetas con geranios, olivos y naranjos.
- Colores ricos y saturados, sombras suaves, sensación de lugar real y acogedor.

Formato (obligatorio):
- Vertical, proporción 2:3 (1024 × 1536).
- SIN marco, SIN bordes, SIN texto, SIN letras, SIN números, SIN logotipos ni escudos.
  El juego añade el marco, el nombre y la rareza encima.
- El motivo principal centrado y entero, ocupando dos tercios de la imagen.
- Deja algo de aire en la franja inferior (ahí el juego pone el nombre).

Fidelidad:
- Si te adjunto una referencia (imagen o foto), respeta la forma real del
  monumento: sus torres, arcos y proporciones deben reconocerse.
- Nada fotorrealista ni retratos de personas reales vivas.

Confírmame que lo has entendido y espera a que te pida la primera carta.
```

**Si hay figuras religiosas** (cartas de devociones), añade al prompt de esa carta:
`La imagen sagrada se ve de espaldas o a lo lejos, sobre su paso de palio con velas y flores, SIN rostro visible. Presentada como patrimonio artístico, con respeto.`

---

## Cartas

> Formato de cada línea: **archivo** · nombre (pueblo) · rareza — prompt para pegar. «Ref.» es la imagen que debes adjuntar.

### 1 · Fuentes de Andalucía
- **campina-1-1.webp** · Castillo de la Monclova · común — `Carta: el Castillo de la Monclova en la campiña de Fuentes de Andalucía. Torre del homenaje cuadrangular y almenada junto a una galería de arcos en dos plantas, rodeado de trigales dorados al atardecer.` Ref.: `fuentes-de-andalucia/castillo-de-la-monclova.png`
- **campina-1-5.webp** · Iglesia de San José · épica — `Carta: fachada barroca de la Iglesia de San José de Fuentes de Andalucía (antiguo convento mercedario, 1737), con portada de ladrillo y piedra muy decorada, vista desde la calle con vecinos pequeños al fondo.` Ref.: `fuentes-de-andalucia/iglesia-san-jose.png`
- **campina-1-6.webp** · Casa Fernández Peñaranda · legendaria — `Carta: casa señorial andaluza de Fuentes de Andalucía con portada barroca, rejas de forja y un patio interior con columnas y macetas que se ve a través del zaguán. Luz dorada mágica, ambiente de tesoro.` Ref.: `fuentes-de-andalucia/calle-carrera.png`

### 2 · Carmona
- **campina-2-1.webp** · Puerta de Sevilla · común — `Carta: la Puerta de Sevilla de Carmona, gran puerta fortificada con arco de herradura, muro en talud y torre alta, con el camino de tierra que llega hasta ella.` Ref.: `carmona/puerta-de-sevilla.png`
- **campina-2-3.webp** · Puerta de Córdoba · rara — `Carta: la Puerta de Córdoba de Carmona, fachada neoclásica con un gran arco central entre dos torreones, al borde del alcor con la vega verde al fondo.` Ref.: `carmona/puerta-de-cordoba.png`
- **campina-2-4.webp** · Necrópolis romana · rara — `Carta: la necrópolis romana de Carmona, tumbas excavadas en la roca con escaleras que bajan a cámaras, cipreses y luz de atardecer. Misteriosa pero no terrorífica.`
- **campina-2-5.webp** · Vía Augusta · épica — `Carta: una calzada romana de grandes losas de piedra que llega a la ciudad amurallada de Carmo (Carmona) sobre su colina; un carro tirado por bueyes, un mercader y un soldado romano caminan por ella. Miliario de piedra sin letras legibles.`
- **campina-2-6.webp** · Alcázar de la Puerta de Sevilla · legendaria — `Carta: el Alcázar de la Puerta de Sevilla de Carmona visto desde abajo, torre imponente sobre la puerta, con la vega inmensa y los caminos al fondo. Cielo dorado épico, ambiente de tesoro.` Ref.: `carmona/puerta-de-sevilla.png`

### 3 · Écija
- **campina-3-1.webp** · Torre de San Juan · común — `Carta: la Torre de San Juan de Écija, campanario barroco esbelto decorado con azulejos de colores, recortado contra el cielo azul.` Ref.: `ecija/torre-san-juan.png`
- **campina-3-2.webp** · Torre de Santa Cruz · común — `Carta: la torre barroca de la iglesia de Santa Cruz de Écija con sus campanas y remates, vista desde una calle estrecha encalada.`
- **campina-3-3.webp** · Plaza de España de Écija · rara — `Carta: la Plaza de España de Écija, «el Salón», amplia plaza con palmeras y fachadas porticadas, vecinos paseando y torres barrocas asomando al fondo.`
- **campina-3-6.webp** · Ruta de las once torres · legendaria — `Carta: el horizonte de Écija lleno de campanarios barrocos de colores (varias torres a distintas alturas) al atardecer, visto desde un mirador. Cielo dorado épico.`

### 4 · Marchena
- **campina-4-1.webp** · Puerta de Sevilla de Marchena (Arco de la Rosa) · común — `Carta: el Arco de la Rosa de Marchena, puerta de la antigua muralla con arco y torreones, dando paso a una calle del casco histórico.` Ref.: `marchena/arco-de-la-rosa.png`
- **campina-4-2.webp** · Murallas de Marchena · común — `Carta: tramos de muralla medieval de tapial y torres de Marchena entre olivos, con la torre de una iglesia al fondo.`

### 5 · Estepa
- **campina-5-1.webp** · Torre del Homenaje · común — `Carta: la Torre del Homenaje del castillo de Estepa en lo alto del cerro, con la campiña y la sierra extendiéndose debajo.` Ref.: `estepa/torre-del-homenaje.png`
- **campina-5-2.webp** · Cerro de San Cristóbal · común — `Carta: el Cerro de San Cristóbal de Estepa visto de lejos, con el castillo y la iglesia en la cima y el pueblo blanco en la ladera: «el Balcón de Andalucía».`

### 6 · Osuna
- **campina-6-1.webp** · Antigua Universidad · común — `Carta: la Antigua Universidad de Osuna en lo alto del cerro, edificio con torres en las esquinas y patio central, dominando el pueblo.` Ref.: `osuna/antigua-universidad.png`
- **campina-6-2.webp** · Colegiata de Osuna · común — `Carta: la Colegiata de Osuna, gran templo renacentista de piedra junto a la universidad, con su portada y escalinata al atardecer.` Ref.: `osuna/colegiata.png`
- **campina-6-3.webp** · Calle San Pedro · rara — `Carta: la calle San Pedro de Osuna con palacios de portadas barrocas de piedra, balcones de forja y una perspectiva larga de calle empedrada.`
- **campina-6-4.webp** · Canteras de Osuna · rara — `Carta: las canteras de Osuna, enormes paredes de piedra tallada en bloques que forman pasillos y salas al aire libre, con luz dorada entrando desde arriba.` Ref.: `osuna/coto-de-las-canteras.png`
- **campina-6-5.webp** · Villa ducal · épica — `Carta: vista de Osuna como villa ducal del siglo XVII: palacios, iglesias y la colegiata en el cerro, con un carruaje y banderolas de colores lisos sin escudos.`
- **campina-6-6.webp** · Pergamino de la incógnita · legendaria — `Carta (objeto inventado): un pergamino antiguo enrollado a medias sobre una mesa de alarife, que brilla con luz dorada mágica; sobre él flotan una gran letra x luminosa y símbolos matemáticos sencillos (+, =, paréntesis). Compás y velas al lado.`

### 7 · Triana (Sevilla)
- **campina-7-1.webp** · Puente de Isabel II · común — `Carta: el Puente de Isabel II (puente de Triana), de hierro con sus arcos y anillos característicos sobre el Guadalquivir, con barcas en el río.` Ref.: `triana/puente-isabel-ii.png`
- **campina-7-2.webp** · Esperanza de Triana · común — `Carta: paso de palio con manto verde de la Esperanza de Triana cruzando el puente de Triana de madrugada, con cirios encendidos y público a los lados.` + texto de devociones
- **campina-7-3.webp** · Virgen de la Estrella · rara — `Carta: paso de palio con manto azul oscuro bordado de estrellas doradas por una calle de Triana el Domingo de Ramos, con palmas y ramos de olivo.` + texto de devociones
- **campina-7-4.webp** · Cerámica de Triana · rara — `Carta: interior de un taller de cerámica de Triana con azulejos pintados a mano en azul y amarillo, platos, un horno de alfarero y pinceles.` Ref.: `triana/taller-de-ceramica.png`
- **campina-7-5.webp** · Calle Betis · épica — `Carta: la calle Betis de Triana, fila de casas de colores (amarillo, albero, rosa, blanco) asomadas al Guadalquivir, con la Torre del Oro y la Giralda al otro lado del río.`
- **campina-7-6.webp** · Castillo de San Jorge · legendaria — `Carta: reconstrucción imaginada del Castillo de San Jorge, fortaleza medieval de muros y torres junto al puente de barcas de Triana sobre el Guadalquivir, al atardecer. Cielo dorado épico.`

### 8 · Alcalá de Guadaíra
- **campina-8-1.webp** · Castillo de Alcalá · común — `Carta: el castillo almohade de Alcalá de Guadaíra, gran recinto de murallas y torres sobre una colina con pinos, junto al río.` Ref.: `alcala-de-guadaira/castillo.png`
- **campina-8-2.webp** · Molinos del Guadaíra · común — `Carta: un molino harinero de piedra sobre el río Guadaíra, con el agua pasando bajo sus arcos y pinos en la orilla.` Ref.: `alcala-de-guadaira/molino-san-juan.png`
- **campina-8-3.webp** · Río Guadaíra · rara — `Carta: paisaje del río Guadaíra con pinares, cañaverales y un molino al fondo, agua tranquila reflejando el cielo de tarde.`
- **campina-8-4.webp** · Puente del Dragón · rara — `Carta: el Puente del Dragón de Alcalá de Guadaíra, puente moderno cuya estructura cubierta de cerámica de colores tiene forma de dragón, cruzando el río.`
- **campina-8-5.webp** · Pan de Alcalá · épica — `Carta: un horno de panadería tradicional con hogazas de pan de Alcalá recién hechas, sacos de harina y un panadero de espaldas con la pala; luz del fuego cálida.`
- **campina-8-6.webp** · Rueda del molino · legendaria — `Carta (objeto inventado): una gran rueda hidráulica de madera girando con el agua, conectada con engranajes a una piedra de moler que brilla con luz dorada mágica.`

### 9 · Itálica (Santiponce)
- **campina-9-1.webp** · Anfiteatro de Itálica · común — `Carta: el anfiteatro romano de Itálica visto desde las gradas, gran óvalo de piedra con la arena en el centro y cipreses alrededor.` Ref.: `italica/anfiteatro.png`
- **campina-9-2.webp** · Mosaico romano · común — `Carta: suelo de mosaico romano de teselas con aves y figuras geométricas, visto de cerca entre ruinas de muros de una casa romana.` Ref.: `italica/casa-de-los-pajaros.png`
- **campina-9-3.webp** · Teatro de Itálica · rara — `Carta: el teatro romano de Itálica en Santiponce, gradas semicirculares de piedra frente al escenario con columnas, al atardecer.`
- **campina-9-4.webp** · Trajano · rara — `Carta: busto de mármol del emperador romano Trajano (pelo corto con flequillo recto) sobre un pedestal entre las ruinas de Itálica, con una corona de laurel a sus pies.`
- **campina-9-5.webp** · Adriano · épica — `Carta: busto de mármol del emperador romano Adriano (pelo rizado y barba corta) sobre un pedestal, con la nueva Itálica de calles anchas y edificios al fondo.`
- **campina-9-6.webp** · Santiponce histórico · legendaria — `Carta: el monasterio de San Isidoro del Campo en Santiponce con las ruinas de Itálica en primer plano, columnas romanas y luz dorada épica.` Ref.: `italica/termas.png`

### 10 · Sevilla
- **campina-10-1.webp** · Esperanza Macarena · común — `Carta: paso de palio con manto verde de la Macarena saliendo junto a las murallas de la Macarena de madrugada, con cirios y público.` + texto de devociones
- **campina-10-2.webp** · Virgen de los Reyes · común — `Carta: procesión al amanecer de un 15 de agosto alrededor de la Catedral de Sevilla, con el paso de plata a lo lejos, la Giralda detrás y calles alfombradas.` + texto de devociones
- **campina-10-3.webp** · La Giralda · rara — `Carta: la Giralda de Sevilla, torre almohade de ladrillo con su campanario renacentista y el Giraldillo arriba, vista desde una calle con naranjos.` Ref.: `sevilla/giralda.png`
- **campina-10-4.webp** · Real Alcázar · rara — `Carta: el Patio de las Doncellas del Real Alcázar de Sevilla, arcos mudéjares de yesería y el estanque central con jardines hundidos.` Ref.: `sevilla/patio-de-las-doncellas.png`
- **campina-10-5.webp** · Torre del Oro · épica — `Carta: la Torre del Oro de Sevilla, torre almohade dodecagonal a orillas del Guadalquivir, con barcos de vela antiguos en el río al atardecer.`
- **campina-10-6.webp** · Plaza de España · legendaria — `Carta: la Plaza de España de Sevilla de Aníbal González, semicírculo de ladrillo con torres, canal con barcas, puentes y bancos de azulejos. Cielo dorado épico.`

### 11 · La Luisiana
- **campina-11-1.webp** · Traza en cuadrícula · común — `Carta: vista aérea de un pueblo blanco de calles rectas que se cruzan en ángulo recto como un tablero, rodeado de campos de cultivo: La Luisiana en el siglo XVIII.`
- **campina-11-2.webp** · Colonos de Centroeuropa · común — `Carta: una familia de colonos del siglo XVIII con ropa centroeuropea llegando a su parcela de tierra en Andalucía, con un carro, aperos y una casa blanca nueva.`
- **campina-11-3.webp** · El Camino Real · rara — `Carta: el Camino Real del siglo XVIII con una diligencia de caballos pasando junto a una casa de postas blanca y la nueva colonia al fondo.`
- **campina-11-4.webp** · Pablo de Olavide · rara — `Carta: retrato pictórico de un ilustrado del siglo XVIII con peluca blanca y casaca, de pie ante una mesa con planos de las Nuevas Poblaciones, compás y escuadra.`
- **campina-11-5.webp** · Purísima Concepción · épica — `Carta: la parroquia de la Purísima Concepción de La Luisiana, iglesia blanca sencilla del siglo XVIII con su torre, en la plaza de calles rectas.`
- **campina-11-6.webp** · El Campillo · legendaria — `Carta: la aldea de El Campillo vista desde el campo, casas blancas en calles ordenadas y parcelas de cultivo repartidas como un mosaico. Luz dorada épica.`

### 12 · La Campana
- **campina-12-1.webp** · La gran campana · común — `Carta: una gran campana de bronce colgada en una espadaña blanca, recortada contra el cielo azul con campos de trigo al fondo.`
- **campina-12-2.webp** · Santa María la Blanca · común — `Carta: la iglesia de Santa María la Blanca de La Campana con sus dos torres desiguales, en la plaza de Andalucía.` Ref.: `fuentes-de-andalucia/santa-maria-la-blanca.png` *(es de Fuentes: úsala solo como guía de estilo, no de forma)*
- **campina-12-3.webp** · Campanas y relojes · rara — `Carta: interior de un campanario con varias campanas de distintos tamaños y un gran reloj mecánico de engranajes, luz entrando por los vanos.`

### 13 · Lantejuela
- **campina-13-1.webp** · Lagunas endorreicas · común — `Carta: laguna somera en la campiña rodeada de tierra con costra blanca de sal en los bordes, cielo reflejado en el agua y olivares lejanos.`
- **campina-13-2.webp** · Aves acuáticas · común — `Carta: flamencos rosados, cigüeñuelas y patos en una laguna de agua poco profunda al amanecer.`
- **campina-13-3.webp** · Reserva natural · rara — `Carta: el Complejo Endorreico de La Lantejuela, lagunas salinas entre campos con juncos y aves volando en bandada.`
- **campina-13-4.webp** · Olivar de la campiña · rara — `Carta: hileras ordenadas de olivos alrededor de un pueblo blanco, con un remolque de aceitunas camino de la cooperativa.`
- **campina-13-5.webp** · Plaza e iglesia · épica — `Carta: la plaza de España de Lantejuela con la iglesia de la Purísima Concepción, templo de una sola nave y pequeño campanario (años 60), vecinos en los bancos.`
- **campina-13-6.webp** · El observatorio de aves · legendaria — `Carta: un observatorio de aves de madera junto a la laguna, con unos prismáticos y un cuaderno de censo en primer plano y una bandada de flamencos al fondo. Luz dorada épica.`

---

## Bloque de estilo · FONDOS DE COMBATE (en otra conversación)

```
Vas a crear los escenarios de combate de un videojuego educativo para alumnos de
12 años, ambientado en la Campiña de Sevilla. Encima del fondo el juego dibuja al
héroe a la izquierda y al enemigo a la derecha.

Estilo: el mismo pixel art detallado de 16 bits con acabado pictórico de las cartas,
pero un poco más oscuro y misterioso: luz de última hora de la tarde, sombras
largas y un ligero velo violeta en el cielo, porque ahí aparece una criatura de la
Sombra del Olvido. Nada terrorífico.

Formato (obligatorio):
- Horizontal, proporción 16:9 (1536 × 864).
- SIN personajes, SIN texto, SIN marco.
- El tercio inferior debe ser suelo despejado y plano (plaza, camino, arena...),
  sin objetos, porque ahí se colocan los personajes.
- El monumento del pueblo al fondo, en el tercio central-superior.

Confírmame que lo has entendido y espera a que te pida el primer escenario.
```

## Fondos (guárdalos como `mundo-N.webp`)

- **mundo-1.webp** · Fuentes de Andalucía — `Escenario: plaza de Fuentes de Andalucía con su fuente, casas encaladas y la torre de una iglesia barroca al fondo; trigales al horizonte.`
- **mundo-2.webp** · Carmona — `Escenario: explanada de tierra ante la Puerta de Sevilla de Carmona y su alcázar, con la muralla a los lados.`
- **mundo-3.webp** · Écija — `Escenario: plaza empedrada de Écija con varias torres barrocas de colores en el horizonte.`
- **mundo-4.webp** · Marchena — `Escenario: calle ancha ante el Arco de la Rosa de Marchena, con muralla y olivos detrás.`
- **mundo-5.webp** · Estepa — `Escenario: explanada en lo alto del Cerro de San Cristóbal con la Torre del Homenaje al fondo y la campiña abajo.`
- **mundo-6.webp** · Osuna — `Escenario: suelo de piedra de las canteras de Osuna con la Colegiata y la Universidad en lo alto del cerro al fondo.`
- **mundo-7.webp** · Triana — `Escenario: orilla del Guadalquivir en Triana con el Puente de Isabel II al fondo y casas de colores de la calle Betis.`
- **mundo-8.webp** · Alcalá de Guadaíra — `Escenario: claro junto al río Guadaíra con un molino de piedra y el castillo en la colina al fondo.`
- **mundo-9.webp** · Itálica — `Escenario: la arena del anfiteatro de Itálica con las gradas de piedra al fondo.`
- **mundo-10.webp** · Sevilla — `Escenario: plaza junto a la Catedral con la Giralda al fondo y naranjos a los lados.`
- **mundo-11.webp** · La Luisiana — `Escenario: plaza de calles rectas de La Luisiana con la iglesia blanca al fondo y el Camino Real.`
- **mundo-12.webp** · La Campana — `Escenario: plaza de La Campana con Santa María la Blanca y sus dos torres desiguales al fondo.`
- **mundo-13.webp** · Lantejuela — `Escenario: orilla de una laguna salada con costra blanca, observatorio de aves de madera y olivares al horizonte.`
