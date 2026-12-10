# URL Encoder (`url-encoder`)

Codifica texto o parámetros en percent-encoding con encodeURIComponent.

## Arquitectura
- `url-encoder.logic.ts`: función pura `encodeUrlText` 100% local.
- `url-encoder.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `url-encoder.spec.ts`: prueba semántica determinista.
