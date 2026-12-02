# Galois Legacy

Copia de la versión publicada del artefacto «Galois Legacy»
(https://claude.ai/artifact/T7TVBK8YewdyDFU8pYU4G9, versión 1796245154-a274, 02-12-2026).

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
- **Combates:** números de daño, retroceso y parpadeo del enemigo, vibración en el móvil. Crítico cada 3 aciertos seguidos (vale doble; en los jefes protege del próximo fallo para no acortar sus fases). Barra de carga en los jefes: acertar antes de que se llene es un contraataque (+3 monedas); si se llena, no pasa nada. Ambas cosas se pueden desactivar en Ajustes y no hay barra en el nivel Explorador.
- **Móvil:** respuestas en dos columnas (una si son largas), mazo en tres iconos y botones en una fila para que todo quepa sin desplazarse.
- **Ecos del olvido:** los retos fallados que ya toca repasar (cuaderno de errores) aparecen como fantasmas del enemigo en el pueblo donde se fallaron (hasta 3). Vencerlos cuenta como repaso y abre un sobre del pueblo. La Campiña avisa de cuántos ecos hay en cada pueblo.
- Tras responder, la explicación aparece un instante después (0,7 s en el móvil) para que se vea el golpe.
- **Busca el fragmento (aventura 1):** cada fragmento está escondido en uno de tres sitios del mapa, cada uno con un valor. La pista es un reto del pueblo: el fragmento está donde pone la respuesta. Fallar marca el sitio vacío y enseña la pista (💡 también la da). Cuenta en el cuaderno de errores como cualquier reto.
- **Espectáculo en combate:** presentación «VS» con el nombre del enemigo, el héroe carga y da un tajo con chispas al acertar, el enemigo embiste al fallar (borde rojo si quita vida), corte de «¡CRÍTICO!» con el héroe en grande y «¡VICTORIA!» con lluvia de monedas. Con «reducir movimiento» del sistema se quedan en lo mínimo.
