# lowercase (`lowercase`)

Convierte texto a formato lowercase localmente.

## Arquitectura
- `lowercase.logic.ts`: función pura `toLowercaseText` 100% local.
- `lowercase.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `lowercase.spec.ts`: prueba semántica determinista.
