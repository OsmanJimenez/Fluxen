# Redimensionar imágenes (`image-resize`)

Herramienta local de redimensionamiento de imágenes por píxeles exactos o porcentaje con bloqueo de relación de aspecto y presets estándar.

## Funcionalidad real

- **Dos modos de escalado:** dimensiones exactas en píxeles (con bloqueo proporcional opcional) o porcentaje (`10%–300%`).
- **5 presets rápidos:** Full HD, HD, Cuadrado 1080, Web 800×600 e Icono 512×512.
- **Reescalado de alta calidad:** usa `imageSmoothingQuality = 'high'` en Canvas y exporta a PNG, WebP o JPG.

## Estructura del Vertical Slice

- `image-resize.definition.ts` — Registro y carga diferida.
- `image-resize.logic.ts` — `RESIZE_PRESETS`, `computeLockedHeight`, `computeLockedWidth`, `scaleByPercent` y `resizeImageFile`.
- `image-resize.component.ts` / `.html` / `.scss` — Interfaz interactiva de redimensionado.
- `image-resize.spec.ts` — Pruebas de proporción bloqueada y escalado porcentual.

## Limitaciones reales

- El reescalado utiliza interpolación bicúbica/nativa del navegador (Canvas 2D) con un límite máximo seguro de `16384px` por lado.
