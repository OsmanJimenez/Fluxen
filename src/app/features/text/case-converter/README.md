# Case Converter (`case-converter`)

Convierte texto entre 9 convenciones de mayúsculas/minúsculas y nombrado de código (`UPPER`, `lower`, `Title`, `Sentence`, `camelCase`, `PascalCase`, `snake_case`, `kebab-case`, `CONSTANT_CASE`).

## Archivos de la slice
- `case-converter.definition.ts`, `case-converter.logic.ts`, `case-converter.component.{ts,html,scss}`, `case-converter.spec.ts`.

## Limitaciones reales
- Los modos de identificador (`camelCase`, `snake_case`, etc.) colapsan espacios y guiones en separadores uniformes.
