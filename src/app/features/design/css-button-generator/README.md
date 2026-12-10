# CSS Button Generator (`css-button-generator`)

Generador visual de botones CSS con variantes Sólido, Contorno, Suave y Neo-brutal, control de dimensiones y estados `:hover`.

## Funcionalidad real

- **4 estilos distintos:** `solid`, `outline`, `soft` (fondo RGBA translúcido) y `neo-brutal` (borde 3px + sombra dura).
- **Personalización completa:** etiqueta, color acento, color de texto, padding horizontal/vertical, radio de esquina, tamaño de fuente y efecto `:hover` (`lift`, `glow`, `press`).
- **CSS listo para usar:** exporta `.btn-custom` y `.btn-custom:hover` con transiciones suaves.

## Estructura del Vertical Slice

- `css-button-generator.definition.ts` — Registro y carga diferida.
- `css-button-generator.logic.ts` — `buildCssButton`.
- `css-button-generator.component.ts` / `.html` / `.scss` — Estudio interactivo de botones CSS.
- `css-button-generator.spec.ts` — Pruebas de cada variante y estado `:hover`.

## Limitaciones reales

- Genera CSS puro sin estados `:focus-visible` personalizados avanzados ni variantes de iconos.
