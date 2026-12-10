# camelCase (`camel-case`)

Convierte texto a formato camelCase localmente.

## Arquitectura
- `camel-case.logic.ts`: función pura `toCamelCase` 100% local.
- `camel-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `camel-case.spec.ts`: prueba semántica determinista.
