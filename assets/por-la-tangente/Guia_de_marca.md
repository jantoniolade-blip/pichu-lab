# Por la tangente

Matemáticas en 20–30 segundos, contadas por un profesor de secundaria.  
Una animación y una voz siguen una sola idea hasta que encaja.  
La recta tangente comparte con la curva la dirección en el punto de contacto.  
Salir por la tangente es tomar un desvío inesperado.  
El canal toma ese desvío para volver a lo conocido con otra mirada.

## Logotipo y avatar

| Archivo | Uso |
|---|---|
| 01-logotipo.svg | Versión completa de 1080 × 280 px sobre negro. Símbolo a la izquierda y nombre en Latin Modern Roman Regular. |
| 02-simbolo.svg | Símbolo suelto de 640 × 640 px, listo para superponer sobre el negro de la pieza. |
| 03-avatar.svg | Avatar cuadrado de 1080 × 1080 px sobre negro, preparado para recorte circular. |

La recta tiene pendiente −3/4. La curva es una Bézier cuadrática cuya derivada en el punto medio es paralela a la recta. Ambas pasan por `(304,255)`, el centro del único punto amarillo. La tangencia permanece exacta al escalar las piezas.

A 48 × 48 px, el símbolo ocupa unos 30 px de ancho en el avatar. Los trazos quedan en torno a 1,7–1,9 px y el punto amarillo mide 4,4 px de diámetro. Usa el símbolo a ese tamaño. Reserva la versión completa para un ancho de al menos 240 px.

Los SVG con texto usan los OTF incluidos en `fuentes/`. Abre el SVG como documento junto a la carpeta de fuentes o registra los OTF en el motor que rasterice tus piezas. En un editor vectorial puedes instalar los OTF para editar el texto. Las fórmulas se componen con LaTeX y `lmodern`.

## Cierre de vídeo · 1080 × 1920

Origen en la esquina superior izquierda. Las posiciones de texto son líneas base. El símbolo usa su geometría de 640 × 640 px antes de aplicar la escala. Mantén el cierre 1,6 s.

| Elemento | Posición | Cuerpo o escala | Color |
|---|---|---|---|
| Fondo | Todo el lienzo | 1080 × 1920 px | `#000000` |
| Símbolo | `translate(290 445) scale(0.5)` | Caja de 320 × 320 px | Paleta del símbolo |
| Por la tangente | `x=450`, `y=856`, centrado | 86 px, Regular | `#9CDCEB` |
| @salirporlatangente | `x=450`, `y=933`, centrado | 42 px, Regular | `#9CDCEB` |

El bloque se centra sobre el área segura compartida de TikTok e Instagram. Su eje `x=450` deja sitio a la botonera derecha.

## Portadas y cuadrícula

La colección repite el fondo negro, el símbolo y un solo título. Cambia únicamente el contenido de `titular` y su salto de línea. Mantén los cuerpos fijos. Si una línea supera 816 px con la fuente real, reparte el título en dos líneas o acórtalo.

| Archivo | Lienzo | Origen de la caja del símbolo | Línea base única | Dos líneas base |
|---|---:|---|---:|---:|
| 05-portada-instagram.svg | 1080 × 1350 | `(390,260)` | 790 | 727 y 853 |
| 06-cuadricula-instagram.svg | 1080 × 1440 | `(390,305)` | 835 | 772 y 898 |
| 07-portada-reel.svg | 1080 × 1920 | `(390,545)` | 1075 | 1012 y 1138 |

En los tres formatos, la caja del símbolo es de 300 × 300 px. El título se centra en `x=540`, Latin Modern Roman Bold de 112 px en `#9CDCEB`. El centro óptico del conjunto queda en la mitad superior para dejar aire bajo el titular.

La ventana central 3:4 del original 9:16 corresponde a `y=240…1680` y coincide con el SVG de cuadrícula. Si Instagram aplica un recorte 3:4 a sangre al archivo 4:5, se conservan aproximadamente `x=34…1046`. El contenido importante queda entre `x=132…948`. Exporta la portada 9:16 como imagen de portada y comprueba la vista previa de la cuadrícula al publicar. [Medición del recorte de cuadrícula de Instagram](https://socihub.app/en/guides/instagram-reels-cover-size)

## Tokens

| Token | Valor | Uso |
|---|---|---|
| Fondo | `#000000` | Lienzo uniforme. |
| Trazo | `#58C4DD` | Recta del símbolo, ejes y construcción principal. |
| Texto | `#9CDCEB` | Nombre, handle, titulares, números, etiquetas y fórmulas. |
| Secundario | `#5CD0B3` | Curva del símbolo, construcción de apoyo y marcas de serie. |
| Acento | `#FFFF00` | Un único elemento por pieza. En las piezas de marca es el punto de tangencia. Si un vídeo usa el amarillo para una figura, sustituye en su cierre el relleno del punto por `#9CDCEB`. |
| Gancho | 96 px Bold, paso 106 px | Hasta dos líneas en vídeo. |
| Rótulo de escena | 42 px Regular, paso 52 px | Etiquetas y nombre de serie. |
| Fórmula | 84 px | Cuerpo base en LaTeX con `lmodern`. |
| Marca y handle del cierre | 86 px y 42 px Regular | Nombre y cuenta, respectivamente. |
| Título de portada | 112 px Bold, paso 126 px | Una o dos líneas, con 816 px de ancho máximo. |

### Márgenes seguros en vídeo

| Lienzo 1080 × 1920 | Arriba | Abajo | Izquierda | Derecha | Caja conservadora |
|---|---:|---:|---:|---:|---|
| TikTok | 240 | 660 | 120 | 300 | `x=120…780`, `y=240…1260` |
| Instagram Reels | 270 | 672 | 65 | 230 | `x=65…850`, `y=270…1248` |
| Máster compartido | 270 | 672 | 120 | 300 | `x=120…780`, `y=270…1248` |

Valores en px. Reservas de producción para texto y figuras imprescindibles, derivadas de referencias publicitarias y ampliadas en el lado de los botones. Con descripciones desplegadas u otras opciones de interfaz, revisa la vista previa en móvil. [TikTok Ads Manager](https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads?lang=es) · [Meta Ads Guide](https://business-auth.facebook.com/business/ads-guide/update/image/instagram-reels/outcome-sales)

## Biografías

1. Matemáticas en 30 segundos. Una idea visual y una historia que no te contaron así. (82 caracteres)
2. Soy profe de mates. Aquí dibujo las preguntas que se quedan en el margen. (73 caracteres)
3. Historias, pruebas y errores de matemáticas. En cada vídeo, una idea que puedes ver. (84 caracteres)

## Series recurrentes

En la primera escena, usa un icono de 56 × 56 px en `(144,302)` y etiqueta de 42 px con línea base en `(216,342)`. Las tres marcas usan solo verde menta con trazo redondeado y están disponibles en `08-marcas-de-serie.svg`.

| Serie | Tema | Marca |
|---|---|---|
| Nombres propios | Historias de matemáticos | Línea del tiempo de tres marcas y un punto sobre el hito central. |
| Se ve | Demostraciones visuales | Ojo de dos arcos y una pupila circular. |
| Dónde se tuerce | Errores típicos de clase | Trazo quebrado con una diagonal que señala el paso donde se desvía el razonamiento. |
