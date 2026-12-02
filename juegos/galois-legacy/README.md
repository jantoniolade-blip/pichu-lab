# Galois Legacy

Copia de la versión publicada del artefacto «Galois Legacy»
(https://claude.ai/artifact/T7TVBK8YewdyDFU8pYU4G9, versión 1796241952-83b9, 02-12-2026).

- `index.html`: portada · `aventura/`: la aventura por los 13 mundos · `coleccion/`: el álbum de cartas.
- `assets/galois/imagenes.js` indica qué ilustraciones usa el juego: las 78 cartas
  (`assets/galois/cartas/`) y un fondo de combate por mundo (`assets/galois/fondos/`).
  Si se borra una línea, esa carta o ese fondo vuelve al pixel art dibujado por código.
- Las ilustraciones salen de la rama `codex/galois-ilustraciones` (en WebP; los PNG originales siguen allí).
- Sin ilustración por ahora (usan el pixel art): 2-5, 3-5, 7-5, 7-6 y 10-5 (la imagen era de fútbol) y 1-6 y 9-5 (repetían otra carta).
- `focoFondos` en `imagenes.js` ajusta qué altura del fondo se ve en los combates (Marchena muestra la muralla entera).
- Con el modo docente (código ALARIFES en los ajustes de la aventura) el álbum enseña todas las cartas para revisarlas.
- **Sobres:** cada aventura superada (también al repetirla) abre un sobre con 1 carta del pueblo, o 2 con tres estrellas. Repetida: sube de nivel (1 copia, Nv 2; 3 copias, Nv 3); en Nv 3 se cambia por monedas. Las legendarias solo salen en sobres si ya se tienen.
- **Mazo:** hasta 3 cartas equipadas (menú → 🃏 Mazo). Poder por familia: Monumentos 🛡 escudo, Historia 📜 pista, Tradiciones ❤ +1 corazón, Devociones ✦ descarta una incorrecta, La Campiña 🌾 acierto doble. Usos por combate = nivel de la carta.
