# Galois Legacy

Aventura de Matemáticas de 1.º ESO por la Campiña sevillana. La Sombra del Olvido rompió el Compás de Galois y hay que recuperar sus 13 piezas.

Copiado del artefacto «Galois Legacy» (versión `1796246293-9b8c`, 2 de diciembre de 2026). Es la última versión; las anteriores siguen como artefactos en Claude pero no se han copiado aquí.

- **13 mundos**, uno por localidad (Fuentes de Andalucía, Carmona, Écija, Marchena, Estepa, Osuna, Triana, Alcalá de Guadaíra, Itálica, Sevilla, La Luisiana, La Campana, Lantejuela), cada uno con un tema: naturales y potencias, divisibilidad, enteros, fracciones, proporcionalidad, álgebra, ecuaciones, funciones, estadística, probabilidad, áreas, medida y decimales.
- **5 aventuras por mundo**: exploración, combate, construcción, minijefe y jefe en tres fases. Tres dificultades.
- **Repaso**: cuaderno de errores con repaso espaciado (1, 3, 7 y 14 días), reto diario con racha y dominio por mundo.
- **Álbum** de 78 cartas del patrimonio de Sevilla y su Campiña.
- El progreso se guarda en el navegador (`localStorage`, claves `galoisLegacy.*`) por alias, y se puede exportar e importar.

## Archivos

| Ruta | Contenido |
|---|---|
| `index.html` | Portada con el pase de fondos de los 13 mundos |
| `aventura/` | El juego: `motor.js` (mapa, combates, diálogos), `mundos.js` (mapas), `retos.js` (generadores de preguntas), `flujo.js` (repaso y estadísticas) |
| `coleccion/` | Álbum de cartas y datos de los mundos (`datos.js`) |
| `shared/` | Datos comunes, sprites, escenarios, caminos, música y tema |
| `assets/galois/` | Cartas (`cartas/`), fondos (`fondos/`), logo y mapa |

Es estático: no necesita servidor ni compilación. Las fuentes se cargan de Google Fonts.

Las preguntas se pueden comprobar en Node: `require('./aventura/retos.js').preguntas(mundo, etapa, dificultad)`.
