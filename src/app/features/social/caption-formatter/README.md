# Caption Formatter (`caption-formatter`)

Formateador local de captions para Instagram, LinkedIn y redes sociales con preservación de párrafos, viñetas estilizadas y bloque CTA.

## Qué hace esta feature
- Limpia espacios finales en cada línea (que suelen colapsar los saltos en Instagram).
- Inserta el separador invisible Unicode (`U+2800`) en líneas en blanco para mantener el espaciado entre párrafos.
- Convierte viñetas Markdown (`-`, `*`, `•`) al símbolo elegido (`✦`, `•`, `→`, `✓`, `▪`).
- Permite añadir una línea CTA final con espaciado configurable y calcula el límite de 2 200 caracteres de Instagram en tiempo real.

## Archivos de la slice
- `caption-formatter.definition.ts`: definición y manifiesto lazy.
- `caption-formatter.logic.ts`: normalización de saltos, viñetas, CTA y conteo.
- `caption-formatter.component.{ts,html,scss}`: editor lado a lado borrador/resultado con `atrCopyButton`.
- `caption-formatter.spec.ts`: valida preservación de líneas vacías, transformación de viñetas y cálculo de caracteres restantes.

## Limitaciones reales
- El carácter invisible `U+2800` ocupa 1 carácter dentro del límite de la plataforma.
