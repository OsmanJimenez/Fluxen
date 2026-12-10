# ISO 8601 Formatter (`iso-8601-formatter`)

Convierte cualquier fecha/hora a ISO 8601 UTC, RFC 2822, Unix timestamp (segundos y milisegundos) y fecha SQL.

## Arquitectura
- `iso-8601-formatter.logic.ts`: Formateo estándar de objetos Date a múltiples formatos interoperables.
- `iso-8601-formatter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `iso-8601-formatter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
