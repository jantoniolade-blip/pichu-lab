/* =====================================================================
   GALOIS LEGACY · ilustraciones opcionales (generadas fuera, p. ej. con ChatGPT)
   ---------------------------------------------------------------------
   Si una carta o un mundo aparece aquí, el juego usa esa imagen; si no,
   dibuja el pixel art por código como siempre. Así se pueden ir añadiendo
   poco a poco sin romper nada.
     cartas: 'id-de-la-carta': 'archivo'  → assets/galois/cartas/archivo
             (ilustración vertical 3:4 SIN marco ni textos: el marco, las
              estrellas de rareza y el número los pone el juego)
     fondos: número de mundo: 'archivo'   → assets/galois/fondos/archivo
             (escenario horizontal 16:9 para los combates, con el suelo
              despejado en el tercio inferior)
   Ejemplo:
     cartas: { 'campina-1-1': 'campina-1-1.webp' },
     fondos: { 1: 'mundo-1.webp' }
   La lista de ids y los prompts están en assets/galois/PROMPTS-IMAGENES.md
   ===================================================================== */
window.GALOIS_IMAGENES = {
  // Solo ilustraciones revisadas contra su referencia (ver PROMPTS-IMAGENES.md,
  // «Estado de la revisión»). Las demás cartas usan el pixel art por código.
  cartas: {
    // Mundo 1 · Fuentes de Andalucía
    'campina-1-2': 'campina-1-2.webp', 'campina-1-3': 'campina-1-3.webp', 'campina-1-4': 'campina-1-4.webp',
    // Mundo 2 · Carmona
    'campina-2-2': 'campina-2-2.webp',
    // Mundo 3 · Écija (escenas temáticas; las torres usan el pixel art por código)
    'campina-3-4': 'campina-3-4.webp', 'campina-3-5': 'campina-3-5.webp',
    // Mundo 4 · Marchena (escenas temáticas e inventadas para el juego)
    'campina-4-3': 'campina-4-3.webp', 'campina-4-4': 'campina-4-4.webp', 'campina-4-5': 'campina-4-5.webp', 'campina-4-6': 'campina-4-6.webp',
    // Mundo 5 · Estepa (escenas temáticas e inventadas para el juego)
    'campina-5-3': 'campina-5-3.webp', 'campina-5-4': 'campina-5-4.webp', 'campina-5-5': 'campina-5-5.webp', 'campina-5-6': 'campina-5-6.webp',
    // Mundo 12 · La Campana
    'campina-12-4': 'campina-12-4.webp', 'campina-12-5': 'campina-12-5.webp', 'campina-12-6': 'campina-12-6.webp'
  },
  fondos: {}
};
