# snake_case (`snake-case`)

Convierte texto a formato snake_case localmente.

## Arquitectura
- `snake-case.logic.ts`: función pura `toSnakeCase` 100% local.
- `snake-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `snake-case.spec.ts`: prueba semántica determinista.
