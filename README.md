# pichu-lab

**GALOIS LEGACY — El legado de los matemáticos.** Aventura RPG de Matemáticas de 1.º ESO en pixel art 16-bit (antes πCHU ROYALE).

Plan de transformación y estado de cada fase: [`GALOIS-LEGACY.md`](GALOIS-LEGACY.md).

Los juegos se copian desde `Aula-de-Matematicas` (que no se modifica) y aquí solo cambia su aspecto: preguntas, mecánicas, niveles y puntuaciones se conservan.

## Estructura

```
index.html                 Inicio, selección de matemático y mapa de la Campiña
aventura/                  RPG jugable: 10 mundos, 50 aventuras, combates y jefes
coleccion/                 Álbum de 60 cartas, ilustraciones (arte.js) y recompensas (bridge.js)
pruebas/                   node pruebas/retos.test.js · node pruebas/e2e.js
herramientas/              Revisión y exportación de hojas de sprites
pichu-royale.html          Portada anterior (πCHU ROYALE), conservada
shared/galois-theme.css    Tema GALOIS LEGACY
shared/galois-data.js      Matemáticos, habilidades y reinos (fuente única)
assets/galois/             Logotipo, retratos, mapa y hojas de sprites animados (sprites/)
shared/galois-sprites.js   Motor de sprites pixel art (héroes y enemigos animados)
shared/galois-escenarios.js Tiles y monumentos sevillanos
shared/pichu-theme.css     Tema común (paleta, fuentes Jersey 10 y Press Start 2P, botones)
assets/pichu-royale/       Banco de recursos (héroes, enemigos, iconos, escenarios, logo, manifest.json)
juegos/<juego>/            Cada juego es un módulo independiente
  integer-ninja/            Números enteros (cortar frutas)
  divisibilidad/            Duelo de cartas + modo fácil sin cartas (facil.html)
  fracciones/               Laboratorio πCHU (fracciones con Biología y Geología)
shared/pixel-sprites.js     Sprites pixelados reutilizables

Cada juego tiene su README con lo que se ha cambiado respecto al original.
```

## Añadir un juego

1. Copiar su carpeta del repositorio original a `juegos/<id>/` en un commit sin cambios.
2. Añadir la capa visual en archivos aparte (`pixel-skin.css`/`.js`) y enlazarla.
3. Añadir o completar su reino en `reinos` de `shared/galois-data.js`.

## Habilidades para desarrollar Galois Legacy

El catálogo [Awesome Gamedev Agent Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) está incluido como submódulo en `herramientas/awesome-gamedev-agent-skills/`. Reúne guías para tareas como preparar sprites y escenarios, diseñar sistemas RPG y revisar la accesibilidad de los juegos.

Para descargar la revisión fijada en el proyecto desde una copia local de Pichu Lab:

```bash
git submodule update --init -- herramientas/awesome-gamedev-agent-skills
```

En Claude Code o Codex, indica la tarea y pide que consulte `herramientas/awesome-gamedev-agent-skills/`. Para Galois Legacy, parte del HTML, CSS y JavaScript del proyecto al aplicar las guías.

## Probar en local

```
python -m http.server 8765
```

y abrir `http://localhost:8765/`.

## Publicación

- **GitHub Pages**: todo funciona salvo el **ranking en vivo** de Integer Ninja, porque `api/ranking.js` es una función de servidor (Vercel) y GitHub Pages solo sirve archivos estáticos. Partidas, niveles, logros, retos por código y justificantes funcionan.
- **Vercel**: el ranking podría funcionar importando este repositorio, pero el juego llama a `/api/ranking` en la raíz del dominio, así que habría que colocar una copia de `api/ranking.js` en la raíz del repositorio. Pendiente de decidir.

El desarrollo se hace en la rama `dev`; `main` se actualiza solo tras comprobarlo.
