# Encargo para Claude — La medida del silencio

Trabaja en la rama `codex/la-medida-del-silencio` de `jantoniolade-blip/pichu-lab`, derivada de `claude/vigilant-heisenberg-ci74ti`. Este paquete entrega requisitos narrativos y arte conceptual. El código de la aventura es el de la rama base.

## Fuentes del encargo

- [Biblia narrativa y guion](BIBLIA_NARRATIVA.md). Incluye los siete personajes principales, las pistas de los trece mapas, las cinco escenas de Fuentes y el desenlace.
- [Diseño de retos](RETOS_Y_COMBATES.md). Define qué hace el jugador en cada mapa, ejemplos comprobables y criterios de aceptación.
- [Reparto conceptual](../../assets/galois/la-medida-del-silencio/reparto-concepto.webp) y [Leonor en el aula](../../assets/galois/la-medida-del-silencio/leonor-en-el-aula.webp). La primera lámina muestra, de izquierda a derecha, a la Máscara de la Carrera, Alonso Ruiz Florindo, la Sombra del Aljibe, la Dama de Blanco, la Octava Sombra y Mateo Rojas. La segunda muestra a Leonor. Usar como referencia visual o ilustración de escena. Los sprites de juego y sus animaciones requieren arte específico.

## Prompt para copiar

> Implementa **Galois Legacy: La medida del silencio** a partir de `docs/la-medida-del-silencio/` en la rama `codex/la-medida-del-silencio`. Empieza por una versión completa y comprobable de Fuentes de Andalucía. Después desarrolla los doce mapas restantes y el duelo final de Mateo Rojas en la Monclova. Haz commits pequeños en esta rama y documenta al cierre qué queda jugable.
>
> En Fuentes, el jugador debe recorrer el instituto, enfrentarse a la Máscara de la Carrera, reparar el tejado, explorar la Fuente de la Reina y superar la prueba de Alonso. Usa el arco de Leonor y el hilo rojo, y acaba con los dos golpes tras la rejilla. Cada reto debe tener una interacción propia y provocar algo visible en el mundo. Si la Biblia y el diseño de retos difieren en una cifra o en cómo se juega, aplica el diseño de retos y conserva el hecho narrativo de la Biblia.
>
> Conserva el RPG 16-bit, los matemáticos seleccionables, las actividades originales de práctica, los IDs persistentes y el progreso por alias. Reutiliza el motor y los controles actuales. Cambia la presentación de los enemigos conforme al guion. Mantén las rutas existentes y adapta la interfaz pública al título nuevo cuando el capítulo de Fuentes esté integrado. Usa el arte conceptual en las escenas adecuadas y crea sprites legibles a escala de juego sin reutilizar directamente la lámina como atlas.
>
> Varía la interacción real. Alterna manipular objetos, construir, repartir, desplazarse, comparar registros, medir y tomar decisiones sobre el entorno. En los jefes con varias fases, cambia el tipo de razonamiento o la acción entre fases. Una secuencia de preguntas con otro fondo sigue siendo la misma mecánica.
>
> Ofrece Explorador, Aventurero y Maestro con distinta ayuda sobre el mismo objetivo. Da una respuesta visible al error, conserva el contexto al reintentar y registra por separado resolución, pista y justificación cuando el entorno lo permita. Asegura equivalencia entre teclado, táctil y ratón. Comprueba los guardados existentes, las recompensas, la accesibilidad de los controles y la ruta jugable en móvil y escritorio. Publica el trabajo en la rama de desarrollo indicada y deja la integración en producción para revisión.

## Puntos de integración

| Parte | Dónde mirar primero |
|---|---|
| Flujo de aventura, diálogos, fases, HUD y premios | `aventura/motor.js`, `aventura/index.html`, `aventura/aventura.css` |
| Posiciones, personajes y escenarios | `aventura/mundos.js`, `shared/galois-escenarios.js`, `shared/galois-sprites.js` |
| Retos y dificultad | `aventura/retos.js`, `pruebas/retos.test.js` |
| Identificadores, colección y guardado | `coleccion/datos.js`, `coleccion/bridge.js` y la lógica de guardado de la colección |
| Portada e identidad | `index.html`, `shared/galois-data.js` |

Los nombres visibles de los rivales y de las escenas pueden cambiar. Mantén los identificadores de los trece mundos y las 65 aventuras para que el guardado anterior siga siendo legible. Registra el duelo final como encuentro separado de `1-5`. El cuaderno recupera la pista troncal correspondiente a cada capítulo ya completado en el guardado anterior. La obtención de cartas aleatorias y el modo docente nunca abren por sí solos el final.
