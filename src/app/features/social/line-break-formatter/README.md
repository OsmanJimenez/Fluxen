# Line Break Formatter (`line-break-formatter`)

Protege los saltos de línea y párrafos en blanco al copiar y pegar publicaciones en Instagram y LinkedIn.

## Qué hace esta feature
- Elimina espacios sobrantes al final de cada línea (causa habitual de colapso de saltos en Instagram).
- Sustituye líneas en blanco por `U+2800` (Braille Blank), `U+2063` (Invisible Separator) o un punto medio visible (`·`).
- Reporta cuántas líneas vacías se protegieron y cuántos espacios finales se limpiaron antes de copiar.

## Archivos de la slice
- `line-break-formatter.definition.ts`: definición y manifiesto lazy.
- `line-break-formatter.logic.ts`: limpieza de espacios finales y reemplazo de líneas vacías.
- `line-break-formatter.component.{ts,html,scss}`: selector de carácter invisible, métricas y copia directa.
- `line-break-formatter.spec.ts`: verifica conteo exacto de líneas protegidas y espacios eliminados.

## Limitaciones reales
- Algunos clientes antiguos pueden mostrar el carácter `U+2800` como un espacio ligeramente ancho.
