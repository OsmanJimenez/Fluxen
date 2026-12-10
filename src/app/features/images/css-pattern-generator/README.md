# CSS Pattern Generator (`css-pattern-generator`)

Generador de fondos de patrones geométricos en CSS puro (`linear-gradient`, `radial-gradient`, `conic-gradient`) sin imágenes ni SVG.

## Funcionalidad real

- **5 patrones en CSS puro:** Cuadrícula, Puntos, Rayas diagonales, Ajedrez y Trama cruzada.
- **Copia directa:** genera la clase `.css-pattern` con `background-color`, `background-image` y `background-size`.

## Estructura del Vertical Slice

- `css-pattern-generator.definition.ts` — Registro y carga diferida.
- `css-pattern-generator.logic.ts` — `buildCssPattern`.
- `css-pattern-generator.component.ts` / `.html` / `.scss` — Vista previa + bloque CSS copiable.
- `css-pattern-generator.spec.ts` — Pruebas de generación de gradientes CSS puros.

## Limitaciones reales

- Los patrones usan exclusivamente funciones de gradiente CSS estándar; para exportar como PNG o SVG usa `pattern-generator`.
