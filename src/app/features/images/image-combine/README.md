# Image Combiner (`image-combine`)

Combina 2 o más imágenes en un único lienzo horizontal (lado a lado) o vertical (apilado) con separación, alineación y color de fondo configurables.

## Funcionalidad real

- **Unión real en Canvas:** decodifica todas las imágenes seleccionadas y las dibuja en orden secuencial sin recorte destructivo.
- **Control visual:** dirección horizontal/vertical, separación (`0–80px`), alineación (`start`/`center`/`end`), color de fondo y formato de salida.

## Estructura del Vertical Slice

- `image-combine.definition.ts` — Registro y carga diferida.
- `image-combine.logic.ts` — `previewCombinedSize` y `combineImages`.
- `image-combine.component.ts` / `.html` / `.scss` — Gestor de cola + vista previa combinada.
- `image-combine.spec.ts` — Pruebas de cálculo de ancho/alto acumulado con separación.

## Limitaciones reales

- El tamaño máximo final está sujeto al límite de área de Canvas del navegador (típicamente `16384px` por eje).
