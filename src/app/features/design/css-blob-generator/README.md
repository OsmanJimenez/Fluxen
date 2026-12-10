# CSS Blob Generator (`css-blob-generator`)

Generador determinista de formas orgánicas (blobs) en CSS puro mediante `border-radius` de 8 valores complementarios.

## Funcionalidad real

- **Generador determinista por semilla:** la misma semilla + irregularidad reproduce exactamente la misma silueta (`h1+h2=100%`, `h3+h4=100%`, `v1+v4=100%`, `v2+v3=100%`).
- **Control visual:** irregularidad (`10–90%`), tamaño (`120–320px`), relleno sólido o gradiente lineal y botón "Nueva forma".
- **CSS puro sin SVG ni imágenes:** copia directamente la clase `.css-blob`.

## Estructura del Vertical Slice

- `css-blob-generator.definition.ts` — Registro y carga diferida.
- `css-blob-generator.logic.ts` — `generateBlobShape` y `buildBlobCss`.
- `css-blob-generator.component.ts` / `.html` / `.scss` — Estudio visual de blobs CSS.
- `css-blob-generator.spec.ts` — Pruebas de determinismo por semilla y suma complementaria de radios.

## Limitaciones reales

- Genera blobs convexos continuos mediante `border-radius` de 8 valores; para siluetas multipunto cóncavas se requiere un `<path>` SVG.
