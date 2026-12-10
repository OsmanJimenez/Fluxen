# Image Viewer (`image-viewer`)

Visor interactivo local de una o múltiples imágenes con zoom (`25–400%`), rotación de vista previa, fondos alternables y navegación por teclado.

## Funcionalidad real

- **Galería multi-imagen:** abre múltiples fotos con tira de miniaturas inferior.
- **Atajos de teclado:** `←` / `→` para cambiar de imagen, `+` / `-` para zoom y `0` para restablecer al `100%`.
- **Fondos intercambiables:** oscuro, claro y ajedrez para inspeccionar transparencias alfa.

## Estructura del Vertical Slice

- `image-viewer.definition.ts` — Registro y carga diferida.
- `image-viewer.logic.ts` — `clampViewerZoom`, `nextSlideIndex` y `nextRotation`.
- `image-viewer.component.ts` / `.html` / `.scss` — Visor de galería con gestión de `ObjectURL` y limpieza en `ngOnDestroy`.
- `image-viewer.spec.ts` — Pruebas de navegación cíclica, zoom y rotación.

## Limitaciones reales

- La rotación en el visor es únicamente de previsualización; para guardar una imagen rotada usa `image-rotate`.
