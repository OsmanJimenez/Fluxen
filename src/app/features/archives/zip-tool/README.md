# ZIP Extractor (`zip-tool`)

Extractor interactivo de archivos `.zip` que opera 100 % en el navegador mediante `@zip.js/zip.js`.

## Qué hace esta feature
- Abre un archivo `.zip` local y lista sus archivos (excluyendo directorios vacíos) junto con su tamaño descomprimido y ahorro de compresión.
- Permite filtrar entradas por nombre o ruta en tiempo real.
- Permite extraer y descargar cualquier archivo individual preservando su nombre base.
- Permite seleccionar un subconjunto de entradas y empaquetarlas en un nuevo `.zip` filtrado (`*-selected.zip`).

## Archivos de la slice
- `zip-tool.definition.ts`: metadatos y manifiesto lazy de la herramienta.
- `zip-tool.logic.ts`: lectura de entradas, filtrado, resumen de compresión, extracción individual y reempaquetado selectivo.
- `zip-tool.component.{ts,html,scss}`: interfaz con búsqueda, selección múltiple y descarga directa.
- `zip-tool.spec.ts`: pruebas semánticas con un ZIP construido en memoria que verifican listado, filtrado, extracción binaria exacta y reempaquetado.

## Limitaciones reales
- Los archivos ZIP cifrados con contraseña no se descifran en esta versión.
- El tamaño máximo procesable depende de la memoria disponible en el navegador.
