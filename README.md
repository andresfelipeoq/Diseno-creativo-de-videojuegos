# Diseño Creativo de Videojuegos

https://andresfelipeoq.github.io/Diseno-creativo-de-videojuegos/

Sitio web interactivo y responsive para el curso de Diseño creativo de videojuegos.

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero
Canal: https://www.youtube.com/@TecnicosUdeCaldas

## Descripción

Página dinámica con seis módulos desplegables. Cada módulo contiene tres temas con explicaciones amplias y un ejemplo interactivo. Incluye un sistema de experiencia (XP) que sube al abrir módulos e interactuar con los ejemplos.

## Módulos

1. Introducción al Diseño Creativo de Videojuegos
2. Generación de Conceptos de Juego
3. Prototipado y Desarrollo de Conceptos
4. Diseño Narrativo y Estético
5. Presentación de Propuestas de Diseño
6. Evaluación y Retroalimentación

## Tecnologías

Creada con HTML5, CSS3 y JavaScript puro, sin frameworks. Solo se usan Google Fonts (Orbitron y Nunito) con tipografías de respaldo.

### HTML

- Etiquetas semánticas: header, main, section, article, footer
- Etiquetas principales: canvas, h1, h2, h3, h4, p, button, a, div, span, select, input, script, link, meta
- Atributos: aria-expanded, aria-label, aria-hidden, target, rel, lang, viewport

### CSS

- Variables personalizadas en :root (--sky, --sky2, --deep, --pale, --ink)
- Selectores de clase, elemento, atributo ([data-t]), pseudoelementos (::after) y pseudoclases (:hover)
- Flexbox y CSS Grid, con la técnica grid-template-rows de 0fr a 1fr para desplegables animados
- Animaciones con @keyframes (pop, blink, bob, shake) y transiciones
- Diseño responsive con media queries y clamp()
- Respeto a prefers-reduced-motion
- position fixed y backdrop-filter

### JavaScript

- Modo estricto, const y let
- Funciones flecha, spread, objetos y arreglos de datos
- Función auxiliar h() para crear elementos con createElement, append y setAttribute
- Manipulación del DOM: querySelector, classList, replaceChildren
- Eventos: click, input, change, resize
- Temporizadores: setInterval, setTimeout, requestAnimationFrame
- Métodos de arreglos: map, filter, reduce, forEach, slice, includes y Array.from
- Set para guardar selecciones
- IntersectionObserver para animar la aparición de módulos
- Canvas 2D con transformaciones (translate, rotate) para el fondo animado

## Ejemplos interactivos incluidos

Pilares de la creatividad, combinación forzada de ideas, referentes, constructor de premisas, laboratorio de géneros híbridos, matriz de evaluación, tipos de prototipo, herramientas, mini juego para iterar, taller de universos, probador de estilos visuales, narrativa ramificada, contenido de la propuesta, recursos visuales, cronómetro de pitch, criterios de evaluación, clasificador de retroalimentación y refinamiento por versiones.

## Estructura

```
index.html
styles.css
script.js
README.md
```

## Ejecución

1. Clonar o descargar el repositorio.
2. Abrir index.html en un navegador moderno.

## Licencia

Uso educativo.
