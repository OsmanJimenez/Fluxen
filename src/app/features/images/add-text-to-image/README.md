# Add Text to Image (`add-text-to-image`)

Superpone texto multilínea directamente sobre cualquier fotografía con control de coordenadas X/Y, familia tipográfica, tamaño, color de relleno, contorno y opacidad.

## Funcionalidad real

- **Renderizado directo en Canvas:** dibuja texto multilínea con contorno (`strokeText`) y relleno (`fillText`) a resolución real de la imagen.
- **Controles completos:** posición X/Y (`5–95%`), 4 familias tipográficas, tamaño (`16–160px`), grosor de contorno, colores y opacidad.

## Estructura del Vertical Slice

- `add-text-to-image.definition.ts` — Registro y carga diferida.
- `add-text-to-image.logic.ts` — `resolveTextCoords` y `renderTextOverlay`.
- `add-text-to-image.component.ts` / `.html` / `.scss` — Editor visual de texto sobre foto.
- `add-text-to-image.spec.ts` — Pruebas de mapeo de coordenadas porcentuales y límites.

## Limitaciones reales

- Soporta un bloque de texto multilínea a la vez (para texto superior e inferior clásico de memes utiliza `meme-generator`).
