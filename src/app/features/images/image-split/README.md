# Image Splitter (`image-split`)

Corta cualquier imagen en una cuadrícula configurable de `filas × columnas` (`1×1` hasta `8×8`) con guías visuales en vivo y descarga de todas las piezas en un archivo `.zip`.

## Funcionalidad real

- **Guías de corte en vivo:** dibuja líneas divisorias sobre la imagen antes de exportar.
- **Corte exacto sin pérdida de píxeles:** la última fila y columna absorben los píxeles remanentes para cubrir el 100 % del ancho y alto originales.
- **Exportación ZIP:** nombra cada pieza `tile-r<fila>-c<col>.<ext>` dentro de un `.zip` local.

## Estructura del Vertical Slice

- `image-split.definition.ts` — Registro y carga diferida.
- `image-split.logic.ts` — `computeSplitGrid` y `splitImageToZip`.
- `image-split.component.ts` / `.html` / `.scss` — Vista previa con grilla de corte.
- `image-split.spec.ts` — Pruebas de partición exacta con anchos no divisibles.

## Limitaciones reales

- Divide en celdas uniformes de igual proporción; para recortes asimétricos utiliza `image-crop`.
