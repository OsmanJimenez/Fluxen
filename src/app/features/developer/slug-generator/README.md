# Slug Generator (`slug-generator`)

Convierte texto a formato Slug Generator localmente.

## Arquitectura
- `slug-generator.logic.ts`: función pura `generateUrlSlug` 100% local.
- `slug-generator.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `slug-generator.spec.ts`: prueba semántica determinista.
