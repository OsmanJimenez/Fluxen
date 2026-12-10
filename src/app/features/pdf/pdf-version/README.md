# PDF Version Checker (`pdf-version`)

Analiza el encabezado binario `%PDF-x.y` y detecta cifrado (`/Encrypt`), linealización Fast Web View (`/Linearized`), accesibilidad (`/StructTreeRoot`) y formularios (`/AcroForm`).

## Qué hace esta feature
- Inspecciona directamente los bytes del PDF sin necesidad de descifrar ni renderizar el archivo.

## Archivos de la slice
- `pdf-version.definition.ts`, `pdf-version.logic.ts`, `pdf-version.component.{ts,html,scss}`, `pdf-version.spec.ts`.

## Limitaciones reales
- La detección de etiquetas `/StructTreeRoot` verifica la presencia del árbol de estructura, no una auditoría completa PDF/UA.
