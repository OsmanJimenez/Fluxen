# Time Zone Converter (`timezone-converter`)

Compara un instante específico en múltiples zonas horarias IANA simultáneamente usando Intl.DateTimeFormat.

## Arquitectura
- `timezone-converter.logic.ts`: Formateo nativo IANA TZDB con soporte automático de horarios de verano (DST).
- `timezone-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `timezone-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
