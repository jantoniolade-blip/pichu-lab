/* =====================================================================
   GALOIS LEGACY · ilustraciones opcionales (generadas fuera, p. ej. con ChatGPT)
   ---------------------------------------------------------------------
   Si una carta o un mundo aparece aquí, el juego usa esa imagen; si no,
   dibuja el pixel art por código como siempre. Así se pueden ir añadiendo
   poco a poco sin romper nada.
     cartas: 'id-de-la-carta': 'archivo'  → assets/galois/cartas/archivo
             (ilustración vertical 2:3 SIN marco ni textos: el marco, las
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
  "cartas": {
    "campina-1-1": "campina-1-1.webp",
    "campina-1-2": "campina-1-2.webp",
    "campina-1-3": "campina-1-3.webp",
    "campina-1-4": "campina-1-4.webp",
    "campina-1-5": "campina-1-5.webp",
    "campina-1-6": "campina-1-6.webp",
    "campina-2-1": "campina-2-1.webp",
    "campina-2-2": "campina-2-2.webp",
    "campina-2-3": "campina-2-3.webp",
    "campina-2-4": "campina-2-4.webp",
    "campina-2-5": "campina-2-5.webp",
    "campina-2-6": "campina-2-6.webp",
    "campina-3-1": "campina-3-1.webp",
    "campina-3-2": "campina-3-2.webp",
    "campina-3-3": "campina-3-3.webp",
    "campina-3-4": "campina-3-4.webp",
    "campina-3-5": "campina-3-5.webp",
    "campina-3-6": "campina-3-6.webp",
    "campina-4-1": "campina-4-1.webp",
    "campina-4-2": "campina-4-2.webp",
    "campina-4-3": "campina-4-3.webp",
    "campina-4-4": "campina-4-4.webp",
    "campina-4-5": "campina-4-5.webp",
    "campina-4-6": "campina-4-6.webp",
    "campina-5-1": "campina-5-1.webp",
    "campina-5-2": "campina-5-2.webp",
    "campina-5-3": "campina-5-3.webp",
    "campina-5-4": "campina-5-4.webp",
    "campina-5-5": "campina-5-5.webp",
    "campina-5-6": "campina-5-6.webp",
    "campina-6-1": "campina-6-1.webp",
    "campina-6-2": "campina-6-2.webp",
    "campina-6-3": "campina-6-3.webp",
    "campina-6-4": "campina-6-4.webp",
    "campina-6-5": "campina-6-5.webp",
    "campina-6-6": "campina-6-6.webp",
    "campina-7-1": "campina-7-1.webp",
    "campina-7-2": "campina-7-2.webp",
    "campina-7-3": "campina-7-3.webp",
    "campina-7-4": "campina-7-4.webp",
    "campina-7-5": "campina-7-5.webp",
    "campina-7-6": "campina-7-6.webp",
    "campina-8-1": "campina-8-1.webp",
    "campina-8-2": "campina-8-2.webp",
    "campina-8-3": "campina-8-3.webp",
    "campina-8-4": "campina-8-4.webp",
    "campina-8-5": "campina-8-5.webp",
    "campina-8-6": "campina-8-6.webp",
    "campina-9-1": "campina-9-1.webp",
    "campina-9-2": "campina-9-2.webp",
    "campina-9-3": "campina-9-3.webp",
    "campina-9-4": "campina-9-4.webp",
    "campina-9-5": "campina-9-5.webp",
    "campina-9-6": "campina-9-6.webp",
    "campina-10-1": "campina-10-1.webp",
    "campina-10-2": "campina-10-2.webp",
    "campina-10-3": "campina-10-3.webp",
    "campina-10-4": "campina-10-4.webp",
    "campina-10-5": "campina-10-5.webp",
    "campina-10-6": "campina-10-6.webp",
    "campina-11-1": "campina-11-1.webp",
    "campina-11-2": "campina-11-2.webp",
    "campina-11-3": "campina-11-3.webp",
    "campina-11-4": "campina-11-4.webp",
    "campina-11-5": "campina-11-5.webp",
    "campina-11-6": "campina-11-6.webp",
    "campina-12-1": "campina-12-1.webp",
    "campina-12-2": "campina-12-2.webp",
    "campina-12-3": "campina-12-3.webp",
    "campina-12-4": "campina-12-4.webp",
    "campina-12-5": "campina-12-5.webp",
    "campina-12-6": "campina-12-6.webp",
    "campina-13-1": "campina-13-1.webp",
    "campina-13-2": "campina-13-2.webp",
    "campina-13-3": "campina-13-3.webp",
    "campina-13-4": "campina-13-4.webp",
    "campina-13-5": "campina-13-5.webp",
    "campina-13-6": "campina-13-6.webp"
  },
  "fondos": {
    "1": "mundo-1.webp",
    "2": "mundo-2.webp",
    "3": "mundo-3.webp",
    "4": "mundo-4.webp",
    "5": "mundo-5.webp",
    "6": "mundo-6.webp",
    "7": "mundo-7.webp",
    "8": "mundo-8.webp",
    "9": "mundo-9.webp",
    "10": "mundo-10.webp",
    "11": "mundo-11.webp",
    "12": "mundo-12.webp",
    "13": "mundo-13.webp"
  }
};
