# Add Caption to Image (`add-caption`)

Añade una barra superior o inferior de pie de foto fuera del área de la imagen original, con colores, alineación y tipografía configurables.

## Funcionalidad real

- **Sin tapar píxeles:** expande el alto del lienzo Canvas sumando la altura de la banda (`36–200px`) arriba o abajo.
- **Personalización:** texto editable, alineación (`left`/`center`/`right`), tamaño de fuente, color de fondo y color de texto.

## Estructura del Vertical Slice

- `add-caption.definition.ts` — Registro y carga diferida.
- `add-caption.logic.ts` — `computeCaptionedHeight` y `renderCaptionedImage`.
- `add-caption.component.ts` / `.html` / `.scss` — Editor visual con previsualización en vivo.
- `add-caption.spec.ts` — Pruebas de cálculo de altura expandida.

## Limitaciones reales

- Dibuja una sola línea ajustada al ancho disponible (`maxWidth` de Canvas); para texto superpuesto directamente sobre la foto usa `add-text-to-image`.
