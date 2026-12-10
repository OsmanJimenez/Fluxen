# Pattern Generator (`pattern-generator`)

Generador de patrones geométricos repetibles (puntos, cuadrícula, rayas, ajedrez, ondas y rombos) exportables en alta resolución como PNG o SVG vectorial.

## Funcionalidad real

- **6 motivos geométricos SVG `<pattern>`:** Puntos, Cuadrícula, Rayas diagonales, Ajedrez, Ondas y Rombos.
- **Personalización inmediata:** espaciado (`16–96px`), grosor/radio y colores de trazo y fondo.
- **Exportación dual:** descarga el patrón en SVG escalable o rasterizado en PNG `1280×720`.

## Estructura del Vertical Slice

- `pattern-generator.definition.ts` — Registro y carga diferida.
- `pattern-generator.logic.ts` — `buildPatternSvg` y `renderPatternPng`.
- `pattern-generator.component.ts` / `.html` / `.scss` — Estudio visual de patrones.
- `pattern-generator.spec.ts` — Pruebas de generación `<pattern>` SVG.

## Limitaciones reales

- Para copiar el patrón directamente como propiedades CSS `background-image` sin SVG utiliza `css-pattern-generator`.
