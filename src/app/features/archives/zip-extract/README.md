# Explorar y extraer ZIP (`zip-extract`)

Extractor selectivo de archivos `.zip` que lista cada archivo contenido y permite descomprimir y descargar individualmente solo los elementos necesarios.

## Funcionalidad real

- **Descompresión selectiva real:** usa `ZipReader` (`@zip.js/zip.js`) para extraer el flujo binario exacto del archivo elegido.
- **Privacidad total:** la lectura y descompresión ocurren exclusivamente en la memoria del navegador.

## Estructura del Vertical Slice

- `zip-extract.definition.ts` — Registro y carga diferida.
- `zip-extract.logic.ts` — `extractBaseName`, `inspectZipForExtraction` y `extractSingleFileFromZip`.
- `zip-extract.component.ts` / `.html` / `.scss` — Listado extraíble por archivo.
- `zip-extract.spec.ts` — Pruebas de extracción de nombre base en rutas anidadas.

## Limitaciones reales

- Soporta archivos `.zip` estándar no protegidos con contraseña.
