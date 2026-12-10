# kebab-case (`kebab-case`)

Convierte texto a formato kebab-case localmente.

## Arquitectura
- `kebab-case.logic.ts`: función pura `toKebabCase` 100% local.
- `kebab-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `kebab-case.spec.ts`: prueba semántica determinista.
