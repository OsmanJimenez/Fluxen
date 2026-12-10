# Archive Browser (`zip-browser`)

Explorador de solo lectura para inspeccionar el contenido, carpetas, tamaños y ratio de compresión de archivos `.zip` sin necesidad de extraerlos.

## Funcionalidad real

- **Lectura directa del directorio central ZIP:** usa `@zip.js/zip.js` (`ZipReader`) para listar todas las entradas sin descomprimir los datos.
- **Búsqueda instantánea:** filtra rutas y nombres de archivo en tiempo real.
- **Métricas reales:** calcula conteo de archivos, carpetas y porcentaje de compresión global.

## Estructura del Vertical Slice

- `zip-browser.definition.ts` — Registro y carga diferida.
- `zip-browser.logic.ts` — `summarizeZipEntries`, `filterZipEntries` y `browseZipFile`.
- `zip-browser.component.ts` / `.html` / `.scss` — Explorador interactivo con buscador.
- `zip-browser.spec.ts` — Pruebas de resumen de compresión y filtrado de rutas.

## Limitaciones reales

- Inspecciona archivos `.zip` estándar no cifrados; para extraer archivos concretos utiliza `zip-extract` o `zip-tool`.
