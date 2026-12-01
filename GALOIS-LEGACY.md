# GALOIS LEGACY · inspección y plan de transformación

Documento de trabajo que sigue el «Orden de trabajo» del documento de diseño
*GALOIS LEGACY · Diseño y prompt para Claude* (referencia visual en
`assets/galois/identidad/concepto-referencia.jpg`).

## 1. Estado del proyecto

**Tecnología:** sitio estático en HTML, CSS y JavaScript sin dependencias ni compilación,
publicado con GitHub Pages. Fuente Jersey 10 (Google Fonts). Cada juego es un módulo
independiente en `juegos/<id>/`.

| Pieza | Archivo | Qué hace |
|---|---|---|
| Integer Ninja | `juegos/integer-ninja/` | Números enteros: cortar frutas, niveles, jefes (Rey de los Signos), logros, retos por código. Ranking en vivo solo en Vercel. |
| Divisibilidad | `juegos/divisibilidad/index.html` y `facil.html` | Duelo de cartas y modo fácil de 10 preguntas. Motor compartido en `motor.js`. |
| Fracciones | `juegos/fracciones/` | Laboratorio: colorear, probeta, simplificar, problemas de Biología y Geología. |
| Capa visual de cada juego | `pixel-skin.css` y `pixel-skin.js` | Solo aspecto: no toca la lógica. |
| Tema anterior | `shared/pichu-theme.css`, `shared/pixel-sprites.js` | Paleta y componentes de πCHU ROYALE. |
| Banco de recursos | `assets/pichu-royale/` | 8 héroes, 20 enemigos (2 por tema), 26 iconos (corazón, cofre, pociones, llave…), 4 escenarios. |

## 2. Qué se reutiliza y qué hay que adaptar

**Se reutiliza tal cual:** los tres juegos, con sus preguntas, correcciones, niveles y
puntuaciones; los enemigos del banco (se convierten en los enemigos de cada reino); los iconos
(corazones, cofres, pociones, llaves, gemas) para la interfaz RPG; los héroes del banco que coinciden
con el documento (Gauss, Noether, Hipatia, Ada Lovelace y Fibonacci).

**Hay que crear:** Galois, Euler y Fermat (no estaban en el banco), el logotipo, el mapa,
la pantalla de selección, los jefes de los reinos que aún no tienen uno, y animaciones de movimiento y combate.

**Hay que adaptar:** la marca πCHU dentro de los juegos (textos y estilos de cada `pixel-skin`),
el tema común (de violeta nocturno a verde, azul, dorado y violeta) y la conexión entre los juegos
y el progreso del jugador (corazones, experiencia, símbolos recuperados).

**Diferencias con el documento que necesitan decisión:**

1. El documento propone 5 reinos de ejemplo; el proyecto tiene juego para 3 unidades
   (Enteros, Divisibilidad y Fracciones). Divisibilidad no aparece en el documento: se ha
   llamado provisionalmente **Minas de los Primos**. Álgebra, Geometría y Costa de π se muestran
   bloqueados («Por descubrir») hasta que haya juego.
2. Sophie Germain, Ramanujan y Al-Juarismi estaban en el banco y no figuran en el documento.
   No se han eliminado: aparecen como «Más aliados» en la selección.
3. Bosque de las Fracciones y Minas de los Primos no tienen todavía jefe final.

## 3. Plan incremental y reversible

Cada fase va en commits propios en la rama `dev` y solo pasa a `main` tras probarla.
Ninguna fase modifica la lógica matemática de los juegos.

| Fase | Contenido | Estado |
|---|---|---|
| A | Identidad: logotipo, tema `galois-theme.css`, pantalla de inicio, selección de matemático, mapa de Gaussoria con enlaces a los juegos | **Hecha (primera versión)** |
| B | Marca GALOIS LEGACY dentro de los juegos: nueva paleta en sus `pixel-skin`, matemático elegido visible en el juego | Pendiente |
| C | Progreso común (`localStorage` del navegador): corazones, experiencia y símbolo recuperado al terminar un juego, mostrado en el mapa | Pendiente: requiere un pequeño gancho al final de cada juego |
| D | Habilidades de los matemáticos actuando dentro de los juegos (pistas, segundo intento, más tiempo…) | Pendiente: hay que decidir cuáles se aplican a cada juego |
| E | Animaciones: paseo por el mapa, ataques y golpes en combate | Pendiente |
| F | Jefes que faltan y nuevos reinos cuando se añadan juegos | Pendiente |

**Cómo deshacer la fase A:** la portada anterior se conserva en `pichu-royale.html`. Basta con
volver a llamarla `index.html` y restaurar el enlace «◀ πCHU ROYALE» de los cuatro juegos
(solo cambió esa línea en cada uno).

## Recursos nuevos (fase A)

- `assets/galois/identidad/logo-galois-legacy.svg`: logotipo pixel art original (SVG nítido a cualquier tamaño).
- `assets/galois/heroes/galois.png`, `euler.png`, `fermat.png`: sprites originales de 64×64 ampliados a 256 px.
  Galois con levita de la década de 1830 y capa; Euler con el gorro de tela de su retrato más conocido; Fermat con toga de magistrado y cuello blanco.
- `assets/galois/mapa/gaussoria.png`: mapa de 192×120 px generado por código, sin recursos de terceros.
- `shared/galois-data.js`: fuente única de matemáticos, habilidades y reinos.
- `shared/galois-theme.css`: paleta y componentes (marco dorado, cinta, botones de 48 px como mínimo).

No se usan nombres, personajes, símbolos, música ni diseños de ninguna saga comercial.


## Campiña sevillana y álbum de cartas (expansión)

La nueva capa de mundo `shared/galois-campina.js` transforma Gaussoria en 10 reinos de la Campiña sevillana; el mapa se encuentra en `assets/galois/mapa/campina-sevillana.svg`. Los tres juegos activos se conservan y los siete mundos sin minijuego siguen bloqueados.

[🃏 Abrir el álbum de 60 cartas](coleccion/index.html) · [Ver el catálogo y las 50 aventuras](coleccion/CATALOGO_60_CARTAS.md) · [Guía de integración para Claude](coleccion/GUIA_PARA_CLAUDE.md).

El progreso es cosmético, separado de la evaluación y asociado a un alias local del navegador; se puede importar/exportar en JSON. Los iconos de las cartas son SVG originales generados desde `coleccion/album.js` (no se han importado retratos, insignias ni imágenes oficiales).


## Revisión de noviembre de 2026 · RPG jugable de la Campiña

Trabajo hecho en la rama `claude/galois-legacy-rpg-9nanbv` (creada desde `dev`; `main` sin tocar).

### Qué hay implementado

| Fase | Contenido | Archivos |
|---|---|---|
| A · Auditoría | Se conservan los tres juegos (sin tocar preguntas, motores ni correcciones), el banco de recursos, la colección de 60 cartas y su puente. | — |
| B · Recursos gráficos | Motor de sprites 16-bit: 11 matemáticos × 9 animaciones (reposo 4, caminar 8, correr 8, saltar 6, atacar 7, habilidad 8, daño 3, victoria 6, derrota 5 fotogramas) × 4 direcciones. 20 enemigos con reposo, movimiento, ataque propio de su concepto, daño y derrota; jefes en 3 fases (tinte, cuernos, aura). Tiles animados y 23 monumentos y edificios. Hojas PNG exportadas. | `shared/galois-sprites.js`, `shared/galois-escenarios.js`, `assets/galois/sprites/` (PNG + `atlas.json`), `herramientas/sprites.html`, `herramientas/exportar-sprites.js` |
| C · Álbum | Ilustración pixel art original para las 60 cartas, reverso común, marcos por rareza, brillo legendario, volteo al descubrir, ficha con anverso/reverso, filtro por rareza, panel de nivel, monedas, insignias y logros. Exportar/importar incluye el progreso. | `coleccion/arte.js`, `coleccion/album.js`, `coleccion/estilo.css`, `coleccion/bridge.js` |
| D · Mundos jugables | Las **50 aventuras de los 10 mundos son jugables**: mapa explorable por mundo (Fuentes de Andalucía con mapa propio y el IES Alarifes Ruiz Florindo como punto de partida), vecinos, fragmentos, cofres del saber, tienda de pociones, combates, construcción de monumentos y jefes en tres fases (descubrir, resolver, explicar/transferir). Retos generados según la biblia, con 3 dificultades, pistas y explicación tras cada error. | `aventura/` (`index.html`, `aventura.css`, `motor.js`, `mundos.js`, `retos.js`) |
| E · Integración | Botón «⚔ Aventura» en portada y en cada mundo; mapa general de la Campiña dentro de la aventura con desbloqueo progresivo; habilidades de los matemáticos activas en combate; recompensas (XP, niveles, monedas, insignias, logros, cartas aleatorias) en el mismo guardado por alias. Los minijuegos siguen concediendo cartas con la regla de siempre. | `index.html`, `shared/galois-campina.js`, `shared/galois-data.js` |
| F · Pruebas | `node pruebas/retos.test.js` (81 000 preguntas: respuesta correcta, distractores distintos y recálculo independiente de 15 tipos de reto) y `node pruebas/e2e.js` (sin errores JS en 7 páginas, todos los objetivos alcanzables en los 10 mapas, partida completa de los 10 mundos, reglas de recompensa). Capturas revisadas en escritorio 1280×800, tableta 1024×768 y móvil 390×844. | `pruebas/` |

### Reglas de recompensa

- Nada se concede por abrir una página ni por parámetros de URL: el motor solo llama a `completarAventura` cuando se han respondido bien todas las preguntas. Con `?prueba=1` (pruebas automáticas) no se guarda ninguna recompensa.
- Cada aventura superada por primera vez: XP, monedas y una carta al azar del mundo. Jefe con ≤ 1 error: carta legendaria. Repetir: poca XP y ninguna carta.
- Fallar nunca quita monedas ni cartas; en Explorador cada fallo cuesta medio corazón. La pregunta fallada se sustituye por otra parecida.
- Las recompensas no cambian notas. Modo docente (código `ALARIFES` en Ajustes): abre todos los mundos para revisarlos, sin conceder recompensas.

### Pendiente (honestamente)

- Los sprites son pixel art generado por código: coherentes y animados, pero sencillos. Los retratos del banco πCHU se mantienen en menús.
- Textos culturales: revisados y ampliados (noviembre de 2026, `herramientas/textos-cartas.js`), pero conviene que el profesorado los contraste, sobre todo los detalles de Fuentes de Andalucía (Iglesia de San José, Casa Fernández Peñaranda), que se han dejado en términos generales.
- Ranking de Integer Ninja: igual que antes.

### Música (`shared/galois-musica.js`)

Chiptune original sintetizado con Web Audio, sin archivos de audio ni melodías de terceros. Las melodías se componen por reglas (motivo de dos compases en forma A A′ B A″ sobre progresiones de acordes) con una semilla fija, así que cada pista suena siempre igual:

- **Campiña** (mapa general y portada), **un tema propio para cada mundo** (escala, tempo y carácter distintos; Écija, Triana y Sevilla con modo frigio andaluz, cadencia andaluza y palmas), **reto** (versión tranquila del tema del mundo), **combate**, **jefe** (se acelera y se intensifica en cada fase), **victoria** y **derrota**.
- Botón 🎵 en el HUD, en el mapa de la Campiña y en la portada; en Ajustes, música y volumen por separado de los efectos. Se recuerda en el navegador.
- Empieza con el primer toque o tecla (los navegadores no permiten sonar antes) y se pausa si se cambia de pestaña.

### Mapas propios, salto y ataque (noviembre de 2026)

- **Los diez mundos tienen mapa propio** (`aventura/mundos.js`, vista completa en `herramientas/mapas.html`): Carmona amurallada con la necrópolis fuera de la muralla y se entra por el arco de la Puerta de Sevilla; Écija con sus torres y el Genil; Marchena entre hileras de olivos con el Arco de la Rosa; Estepa con el camino entre rocas hasta el Cerro de San Cristóbal; Osuna con la Universidad, la Colegiata y la calle San Pedro; Triana con el río y el Puente de Isabel II; Alcalá con el Guadaíra, sus molinos y el castillo; Itálica con su cuadrícula romana, el anfiteatro y Santiponce; Sevilla con el Guadalquivir, la Torre del Oro, la Giralda, la Catedral y un **laberinto de setos** en los jardines del Alcázar donde espera el jefe final.
- **Atacar con el compás** (X/J o botón B): corta matorrales y aturde enemigos; si tocas uno aturdido, empiezas el combate con escudo (no salta preguntas). **Saltar** (C/K o botón ⤴): salta vallas, rocas y macetas. Hay cofres escondidos tras matorrales y vallas.
- Las puertas monumentales (Carmona, Marchena, Universidad de Osuna) se pueden atravesar por su arco.


## Noviembre de 2026 · tres pueblos nuevos y caminos no lineales

### Mundos 11-13

| Mundo | Pueblo | Tema | Enemigos (jefe en segundo lugar) | Obra que se reconstruye |
|---|---|---|---|---|
| 11 · Las Suertes de los Colonos | La Luisiana | Perímetros y áreas | Cuadradón, Perímetrax | Casa de postas del Camino Real |
| 12 · El Campanario de las Medidas | La Campana | Medida: sistema métrico decimal | Centimetrín, Unidad Perdida | Espadaña de la gran campana |
| 13 · Las Lagunas Escondidas | Lantejuela | Números decimales | Decimalín, Coma Flotante | Observatorio de aves |

Cada uno tiene mapa propio, vecinos, cofres, tienda, 5 aventuras con retos generados (`aventura/retos.js`, comprobados en `pruebas/retos.test.js`), música propia y 6 cartas culturales (el álbum pasa de 60 a 78). Los datos se generan con `node herramientas/mundos-nuevos.js` (idempotente). Textos culturales generales: conviene que el profesorado los revise, sobre todo los nombres de las iglesias parroquiales, que se han dejado sin advocación.

### Caminos (`shared/galois-caminos.js`)

La aventura ya no es lineal. Los pueblos se unen por caminos con distancias aproximadas por carretera (`caminos` en `coleccion/datos.js`) y el mapa de la Campiña (`assets/galois/mapa/campina-caminos.svg`, vista cenital con el Guadalquivir, el Genil y el Guadaíra) los dibuja con sus kilómetros. Al empezar solo está abierto Fuentes de Andalucía; al vencer al jefe de un pueblo se abren **todos sus vecinos**. Desde Fuentes: La Campana (13 km), La Luisiana (16 km), Marchena (19 km) y Lantejuela (22 km). El Compás se restaura al completar los 13 pueblos.

### Ilustraciones opcionales para cartas y combates

`assets/galois/imagenes.js` lista las ilustraciones externas (por ejemplo, creadas con ChatGPT). Si una carta está en la lista, el juego compone su marco pixel art con la ilustración en alta resolución; si un mundo tiene fondo, se usa en los combates. Lo que no está en la lista se sigue dibujando por código. Prompts y nombres de archivo: `assets/galois/PROMPTS-IMAGENES.md` (se regenera con `node herramientas/prompts-imagenes.js`).


## Noviembre de 2026 · Aprendizaje en flujo: más adictivo, más jugable, más educativo

Rediseño guiado por la teoría del flujo de Csikszentmihalyi (equilibrio reto-habilidad, metas claras,
retroalimentación inmediata, concentración y control) y por el repaso espaciado.

### Diagnóstico de partida

| Condición de flujo | Antes | Qué faltaba |
|---|---|---|
| Metas claras | Parcial | Marca de misión, pero ninguna meta de maestría: repetir no tenía objetivo |
| Retroalimentación inmediata | Cumplida | No se veía la respuesta propia frente a la correcta |
| Equilibrio reto-habilidad | No cumplida | Dificultad fija elegida a mano: aburrimiento o angustia |
| Concentración | Parcial | Había que pulsar «Continuar» tras cada acierto; sin atajos de teclado |
| Control y vuelta al juego | Parcial | Sin práctica libre, sin repaso de lo fallado, nada que invitara a volver |

### Qué se ha añadido

| Mejora | Condición | Cómo funciona |
|---|---|---|
| **Reto adaptativo** | Equilibrio reto-habilidad | Cada 3 aciertos seguidos el combate sube un nivel (hasta uno por encima de la dificultad elegida); tras 2 fallos seguidos baja uno y aparece una **pista de apoyo**. Las preguntas se regeneran al nuevo nivel. Indicador «Reto suave/medio/intenso». Se puede desactivar en Ajustes. |
| **Rachas y combos** | Retroalimentación, autotélico | 🔥×n en el panel, «COMBO ×n» en la escena, destello y chispas; +2 monedas por cada 3 de la mejor racha. Logros *En racha* (5) e *Imparable* (10). |
| **Estrellas ★★★** | Metas claras | 3 estrellas sin fallos, 2 con uno o dos, 1 al superarla. Se ven en el premio, en la ficha del mundo (x/15) y en Progreso. Logro *Perfeccionista*. |
| **«Tu respuesta» frente a la correcta** | Retroalimentación | Tras un fallo se muestra lo que respondiste tachado junto a la correcta y la explicación. |
| **Avance automático** | Concentración | Tras acertar, la explicación se queda unos segundos (más si es larga) con una barra y el juego continúa solo. Pulsar el recuadro lo detiene. |
| **Atajos de teclado** | Control, concentración | 1-4 eligen respuesta e Intro continúa; en Maestro se escriben las respuestas con el teclado. |
| **📓 Cuaderno de errores** | Repaso espaciado | Cada fallo se anota (enunciado, tu respuesta, correcta, explicación). Sale del cuaderno al acertarlo en 3 repasos separados (cajas de Leitner: 1, 3, 7 días). El repaso genera preguntas nuevas del mismo tipo, no las mismas. |
| **🔥 Reto diario** | Vuelta al juego, práctica intercalada | 5 preguntas: hasta 3 errores pendientes y el resto mezcladas de aventuras ya superadas de mundos distintos. Racha de días; monedas extra por racha (una vez al día). Logros *Constancia* (3 días) y *Semana del Compás* (7). |
| **📈 Progreso** | Metacognición | Dominio de cada tema con las últimas 20 respuestas (Aprendiz, Competente, Experto, Maestría), estrellas, racha y errores corregidos. También en la ficha de cada mundo. |

Archivos: `aventura/flujo.js` (nuevo), `aventura/motor.js`, `aventura/index.html`, `aventura/aventura.css`,
`coleccion/bridge.js` (`rpg.flujo`, `rpg.premioPractica`, seis logros nuevos). Los datos se guardan en el
perfil del alias, así que exportar e importar desde el álbum los incluye.

**Reglas que se mantienen:** las recompensas solo llegan tras respuestas correctas; fallar nunca quita monedas
ni cartas; con `?prueba=1` no se guarda nada; nada de esto cambia notas; no hay clasificaciones públicas
(la motivación es la mejora propia, no la comparación).

**Pruebas:** `node pruebas/flujo.js` (17 comprobaciones), además de `pruebas/retos.test.js` y `pruebas/e2e.js`,
que siguen pasando.


## Noviembre de 2026 · Mapa de cartógrafo y jefe final

### Mapa de la Campiña rediseñado

Antes había cuadrados con número, candados y una etiqueta de km en cada camino: costaba distinguir nada.
Ahora es un mapa antiguo de cartógrafo:

- **Medallones** en lugar de cuadrados numerados, con el **glifo del tema** de cada pueblo (√ potencias, ÷ divisibilidad, ± enteros, ½ fracciones, % proporcionalidad…). Estados: dorado y con estrellas si está completado; con un pulso si está abierto; gris y en cursiva si es vecino de uno abierto; un punto si aún no se ha descubierto.
- **Niebla**: la Campiña se va descubriendo según avanzas.
- **Caminos** de tinta fina, dorados si están abiertos y punteados si están cerrados. Los **km solo aparecen en los caminos del pueblo seleccionado**.
- Papel envejecido, viñeta y marco doble. Rotulación con IM Fell English SC y cifras con Libre Baskerville (Google Fonts).

### El gancho: la Sombra del Olvido y el Archivo de Galois

Las ideas de diseño se inspiran en lo que hace enganchar a los buenos RPG narrativos: un antagonista que te habla y con el que acabas empatizando, revelaciones escalonadas, un jefe final con diálogo entre fases y varios finales. Los personajes, textos, arte y nombres son **originales**: no se copia ningún juego comercial.

- **El Archivo de Galois** está en el mapa desde el principio, con un **anillo de 13 piezas** que se encienden al vencer al jefe de cada pueblo.
- **Mensajes de la Sombra** al abrir el mapa con 0, 1, 4, 7, 10 y 13 piezas (una sola vez cada uno; se pueden releer en la ficha del Archivo). Cuentan poco a poco quién es la Sombra.
- **Jefe final** (se abre con las 13 piezas; en modo docente, siempre): 12 retos en 4 fases que mezclan todos los temas:
  1. *Lo que se cuenta*: naturales, divisibilidad, enteros, decimales.
  2. *Lo que se reparte*: fracciones, proporcionalidad, áreas, medida.
  3. *Lo que se busca*: álgebra, ecuaciones, funciones, estadística, probabilidad.
  4. *Lo que olvidaste*: la Sombra te lanza **tus propios errores del cuaderno** (si no hay, retos de transferencia de los jefes).
  
  Hay dos vidas extra, la Sombra habla en cada fase y el fondo es un vacío de números que cambia en la fase final.
- **Dos finales.** *Final del Archivo* al vencer. *Final verdadero* si llegas con **130 ★ o más (de 195) y 3 errores o menos en el cuaderno**: la Sombra recuerda que era Mnemósine, la memoria de los alarifes. La ficha del Archivo muestra siempre las estrellas y los errores que llevas, así que la meta está clara.
- Premios: 300 XP y 100 monedas la primera vez, 150 XP y 50 monedas más al conseguir el final verdadero y poco al repetir. Logros *Alarife Mayor* y *Memoria de la Campiña*.

También se corrige un fallo que ya existía: pulsar dos veces «Continuar» al terminar un combate ejecutaba la victoria dos veces.

Pruebas: `node pruebas/flujo.js` (28 comprobaciones).


## Noviembre de 2026 · Música que reacciona y menos texto

**Música:** la música del pueblo no se corta cuando aparece un enemigo. Se le añaden capas de tensión según la distancia: latido, bajo inquieto con semitono, pinchazo agudo disonante y charles. Cuando un enemigo entra en pantalla suena un acorde corto; con el jefe, un zumbido grave. Si el jefe todavía no se puede desafiar, solo inquieta. Cada pueblo tiene ahora su propia música de combate (su escala y su tónica, con palmas en los de modo andaluz). API nueva: `GaloisMusica.peligro(n, jefe)` y `GaloisMusica.aviso(jefe)`.

**Menos texto:** cabecera del mapa solo con iconos; la ficha de cada pueblo es glifo, nombre, tema, cinco casillas de aventura con sus estrellas, los enemigos y un botón. La ficha del Archivo muestra las piezas y tres contadores (★ / 130, 📓 / 3, finales / 2). Mensajes de la Sombra, voces del jefe final, epílogos, premios y avisos reducidos a una línea. Portada más corta.


## Diciembre de 2026 · Álbum nuevo y cartas que enseñan

**Álbum como libro** (`coleccion/index.html`, `album.js`, `estilo.css`): una página por pueblo con las 6 cartas, casi sin texto.
Arriba, una fila de medallones con el glifo de cada tema (un punto rojo avisa de cartas nuevas) y el contador 🃏 /78 y ★ doradas.
Las cartas que faltan se ven como siluetas numeradas. Se pasa de página con ‹ ›, flechas del teclado o deslizando en el móvil.
Logros (🏆) y perfil con exportar/importar (⚙) quedan en diálogos aparte. Exportar ahora incluye los datos de aprendizaje
(cuaderno de errores, reto diario, dominio por tema), las cartas doradas y el jefe final; importar admite los mundos 11-13.

**Cartas que enseñan** (`coleccion/saber.js`): cada carta conseguida tiene un botón ✦ «¿Sabías que…?» en el álbum y en la
pantalla de premio. Sale una pregunta rápida de tres opciones:
- *¿Qué carta es?*: se lee su descripción con las palabras del nombre tapadas (▢▢▢).
- *¿Dónde está?*: se elige el pueblo (solo monumentos, campiña, tradiciones y devociones; Triana, Itálica y Sevilla no se usan como distractores entre sí).

Acertar vuelve la carta **dorada** (+5 monedas, +10 XP). Fallar enseña la respuesta y se puede reintentar al día siguiente,
para que no se gane probando al azar. Logros *Ojo de alarife* (1 dorada), *Guía de la Campiña* (13) y *Sabio de la Campiña* (todas).
Guardado: `rpg.doradas` y `rpg.saberFallos` en el perfil del alias. Con `?prueba=1` no aparece el botón.

Pruebas: `node pruebas/saber.js` (todas las cartas: tres opciones distintas, la correcta una sola vez y el nombre nunca a la vista).
