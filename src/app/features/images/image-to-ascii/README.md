# Image to ASCII Art (`image-to-ascii`)

Convierte cualquier imagen en arte ASCII o bloques Unicode calculando la luminancia real de cada píxel en Canvas.

## Funcionalidad real

- **3 rampas de caracteres:** ASCII estándar (10 niveles), ASCII detallado (70 niveles) y bloques Unicode (`█▓▒░ `).
- **Compensación de relación de aspecto:** ajusta la altura (`0.5×`) para compensar la proporción vertical de fuentes monoespaciadas.
- **Exportación:** copia directa al portapapeles o descarga como `.txt`.

## Estructura del Vertical Slice

- `image-to-ascii.definition.ts` — Registro y carga diferida.
- `image-to-ascii.logic.ts` — `rgbaToAsciiArt` y `convertImageFileToAscii`.
- `image-to-ascii.component.ts` / `.html` / `.scss` — Vista monoespaciada en vivo.
- `image-to-ascii.spec.ts` — Pruebas de mapeo oscuro/claro e inversión de polaridad.

## Limitaciones reales

- Genera texto plano monoespaciado (sin exportación HTML con colores ANSI por carácter).
