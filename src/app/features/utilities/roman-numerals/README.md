# Roman Numeral Converter (`roman-numerals`)

Convierte bidireccionalmente números arábigos (1–3999) a números romanos y valida la notación romana.

## Arquitectura
- `roman-numerals.logic.ts`: Conversión canónica con tabla sustractiva estándar (M, CM, D, CD, C, XC, L, XL, X, IX, V, IV, I).
- `roman-numerals.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `roman-numerals.spec.ts`: pruebas unitarias verificando resultados y casos límite.
