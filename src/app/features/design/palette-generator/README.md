# Palette Generator (`palette-generator`)

Generador de armonías cromáticas, escalas completas de tintes/sombras (50–950) y tokens CSS con cálculo real de contraste WCAG 2.1.

## Funcionalidad real

- **6 armonías matemáticas en espacio HSL:** Análoga, Complementaria, Triádica, Complementaria dividida, Tetrádica y Monocromática.
- **Escala completa 50–950:** genera 11 pasos luminosos sobre el tono y saturación del color base.
- **Contraste WCAG:** calcula la luminancia relativa y la relación de contraste (`1:1` a `21:1`) para seleccionar automáticamente texto claro u oscuro sobre cada muestra.
- **Exportación CSS:** genera `:root { --color-<nombre>-50: #...; }` con copia directa.

## Estructura del Vertical Slice

- `palette-generator.definition.ts` — Definición y carga diferida.
- `palette-generator.logic.ts` — Conversores `hexToRgb`, `rgbToHsl`, `hslToRgb`, `contrastRatio`, `generateHarmony`, `generateTintShadeScale` y `formatPaletteCss`.
- `palette-generator.component.ts` / `.html` / `.scss` — Interfaz interactiva de paletas.
- `palette-generator.spec.ts` — Pruebas de conversión de color, WCAG 21:1 y armonías.

## Limitaciones reales

- Opera en espacio sRGB/HSL; no genera todavía tokens en espacio perceptualmente uniforme OKLCH.
