# Estado de la implementación — La medida del silencio

Rama de trabajo: `claude/quirky-mccarthy-o6dooy`, creada a partir de `codex/la-medida-del-silencio`. Queda pendiente de revisión antes de llevarla a producción.

## Qué se puede jugar ya

**Capítulo 1 · Fuentes de Andalucía: «La silla, la cesta y el ladrillo».** El capítulo está completo y se puede jugar con teclado, ratón o pantalla táctil, en móvil y en escritorio. Cada una de las cinco aventuras es una escena interactiva distinta (`aventura/escenas.js`) que sustituye a la serie de preguntas:

| Aventura | Qué hace el jugador | Qué responde el mundo |
|---|---|---|
| 1-1 · El nombre entre dos renglones | Puede examinar la silla vacía y el cuaderno de asistencia antes del primer diálogo. Reúne las tres etiquetas del material y las coloca en los cajones del armario (472 053 < 472 305 < 472 350). Si falla, se resalta la primera cifra distinta y se conserva lo que había colocado. | Se abre el armario y aparece el Compás. La silla deja de moverse. |
| 1-2 · La Máscara de la Carrera | Predice la potencia, abre una cesta y una bandeja y cuenta 4³ = 64. Si elige 4², se abre una cesta para mostrar que 16 es el contenido de una sola cesta y se marca el nivel que falta. | Aparece un entornao en el alféizar con la L grabada (objeto examinable en la plaza). |
| 1-3 · El tejado que repite el dibujo | Coloca un lote de 2⁴ tejas y duplica el dibujo hasta llegar a 2³ lotes. Si se pasa, las tejas sobrantes quedan fuera del tejado y puede deshacer el paso. Después elige 2⁷ = 128. | El cobertizo pierde los andamios y el Compás señala la Fuente de la Reina. |
| 1-4 · La Sombra del Aljibe | Ajusta el lado de dos pasarelas cuadradas (144 y 81 losas). Cada intento se apunta en un tablero de comparación (11², 12², 13²…) que se conserva entre intentos. | Las pasarelas se alinean. En el borde de la Fuente de la Reina se ve el reflejo de alguien con un hilo rojo en la muñeca. |
| 1-5 · Alonso Ruiz Florindo | La mecánica cambia en cada fase: (1) clasificar huellas cuadradas y cúbicas, (2) montar la traza 3³ + √81 = 36 con piezas, (3) elegir la marca del muro que coincide con la traza y justificar el orden de las operaciones. En Maestro hay además una transferencia: 2⁴ + √25. | Encaja la dovela, cae el ladrillo con la L y suenan los dos golpes tras la rejilla, también con subtítulo. La rejilla de la Monclova queda como objeto examinable y la salida hacia Carmona se mantiene. |

**Dificultad.** Los tres niveles tienen el mismo objetivo y cambian la ayuda:

- **Explorador** manipula con apoyos visibles: columnas de valor posicional, la escalera de agrupaciones completa, el contorno de la plataforma y menos opciones.
- **Aventurero** anticipa y comprueba. Por ejemplo, predice cuántas veces hay que duplicar antes de hacerlo y ve el recuento al tender la pasarela.
- **Maestro** escribe las respuestas numéricas y justifica eligiendo el razonamiento en todas las escenas.

**Error y reintento.** Todo error dice qué objeto, cifra o medida contradice la hipótesis. Solo cuestan vida los combates (1-2, 1-4 y 1-5). Si el jugador se queda sin vida, «Reintentar» conserva lo que ya había construido en la escena.

**Repeticiones.** La primera partida usa los valores fijos del guion y las repeticiones usan otros con el mismo efecto narrativo. Una repetición no vuelve a dar premios ni repite el diálogo de victoria.

**Narrativa.**

- La Máscara de la Carrera, la Sombra del Aljibe, Alonso Ruiz Florindo y el reflejo de Leonor tienen sprites propios a escala de juego (`shared/galois-personajes.js`), sin usar la lámina como atlas.
- La lámina de reparto se usa como ilustración de escena: retratos recortados en `assets/galois/la-medida-del-silencio/retratos/`, que se ven en el panel del encuentro, en la ficha de la Campiña y en el cuaderno.
- Las líneas previas a cada encuentro no adelantan pistas. Las revelaciones llegan en el diálogo de victoria, que solo se muestra la primera vez y se puede releer en el **cuaderno 📓** (`aventura/silencio.js`).

**Cuaderno.** Tiene tres partes:

- La relectura de las escenas de Fuentes.
- La pista troncal de cada capítulo completado. También se recupera de los guardados anteriores, a partir de los jefes vencidos.
- El **registro para clase**: resolución, pistas usadas, si la escena pidió y obtuvo una justificación, errores, nivel y número de veces. Se guarda por alias en `rpg.registro` (`coleccion/bridge.js`), separado de premios y calificaciones.

**Compatibilidad.**

- No cambian los IDs de los 13 mundos, las 65 aventuras ni las cartas.
- Los guardados anteriores se leen sin pérdidas.
- Las recompensas siguen pasando por `completarAventura`, una vez por aventura.
- El modo docente abre mundos pero no da progreso.
- Las rutas no cambian. La portada y la aventura muestran el título nuevo.

## Qué queda pendiente

- **Mapas 2 a 13.** Funcionan con el motor anterior: preguntas de opción múltiple y rivales originales. El diseño de cada uno está en [RETOS_Y_COMBATES.md](RETOS_Y_COMBATES.md). Para añadir un mapa basta con definir `ESCENAS['m-e']` en `aventura/escenas.js`, rivales y diálogos en `aventura/silencio.js` y, si hace falta, un sprite en `shared/galois-personajes.js`. La Dama de Blanco, la Octava Sombra y Mateo ya tienen ficha y retrato, y Mateo también sprite.
- **El Aforador.** Encuentro final separado de `1-5`, con tres fases: calibrar, operar las compuertas y restituir el censo. No está implementado. Tiene que comprobar el progreso real del alias (los 13 jefes) y no la apertura del modo docente.
- **Arte específico.** Faltan las animaciones dedicadas que pide la biblia, como la fuga de la Máscara o la caída de la plomada, y una ilustración de fondo propia para la Fuente de la Reina y para la Monclova. Por ahora se usa la ilustración del pueblo con un tinte de ambiente.
- **Leonor completa.** `leonor-en-el-aula.webp` se reserva para el desenlace: según la biblia, Leonor solo se ve entera al final.

## Comprobaciones

```
node pruebas/retos.test.js      # banco de preguntas de los 13 mapas
node pruebas/escenas.test.js    # casos de aceptación de Fuentes y variantes de repetición
node pruebas/e2e.js             # navegador: partida completa, guardado anterior, Carrera con premio real, teclado y móvil
```
