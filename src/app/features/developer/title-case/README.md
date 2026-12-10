# Title Case (`title-case`)

Convierte texto a formato Title Case localmente.

## Arquitectura
- `title-case.logic.ts`: función pura `toTitleCase` 100% local.
- `title-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `title-case.spec.ts`: prueba semántica determinista.
