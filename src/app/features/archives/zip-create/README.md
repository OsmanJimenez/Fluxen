# Crear ZIP (`zip-create`)

Empaquetador local que comprime múltiples archivos en un único archivo `.zip` con nombre personalizable y carpeta interna opcional mediante `@zip.js/zip.js`.

## Funcionalidad real

- **Compresión ZIP real:** genera archivos `.zip` estándar compatibles con Windows, macOS y Linux sin subir ningún dato.
- **Organización interna:** permite definir un prefijo de carpeta raíz opcional dentro del paquete.

## Estructura del Vertical Slice

- `zip-create.definition.ts` — Registro y carga diferida.
- `zip-create.logic.ts` — `normalizeZipFileName`, `buildArchiveEntries` y `createArchiveFromFiles`.
- `zip-create.component.ts` / `.html` / `.scss` — Cola de archivos con descarga directa.
- `zip-create.spec.ts` — Pruebas de normalización de nombre y prefijos internos.

## Limitaciones reales

- Crea archivos `.zip` sin contraseña; el cifrado ZIP tradicional/AES-256 no está habilitado en esta herramienta.
