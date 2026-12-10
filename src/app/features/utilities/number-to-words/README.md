# Number to Words (`number-to-words`)

Convierte cualquier número entero o decimal a palabras en inglés con soporte para negativos y escalas hasta cuatrillones.

## Arquitectura
- `number-to-words.logic.ts`: Delegación a `numberToEnglishWords` en infraestructura de utilidades.
- `number-to-words.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `number-to-words.spec.ts`: pruebas unitarias verificando resultados y casos límite.
