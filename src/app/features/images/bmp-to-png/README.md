# BMP to PNG (`bmp-to-png`)

Conversor dedicado de mapas de bits `.bmp` sin comprimir a `.png` sin pérdida, individual o por lotes en ZIP.

## Funcionalidad real

- **Conversión exacta a PNG:** decodifica archivos `.bmp` nativamente y los recodifica con compresión PNG sin pérdida.
- **Soporte individual y masivo:** procesa uno o múltiples `.bmp` y permite descarga individual o empaquetado `.zip`.

## Estructura del Vertical Slice

- `bmp-to-png.definition.ts` — Registro y carga diferida.
- `bmp-to-png.logic.ts` — `buildBmpPngName` y `convertBmpToPng`.
- `bmp-to-png.component.ts` / `.html` / `.scss` — Interfaz dedicada con `ImageBatchRunnerComponent`.
- `bmp-to-png.spec.ts` — Pruebas de extensión y contrato PNG.

## Limitaciones reales

- Soporta variantes BMP estándar reconocidas por el navegador (RGB 24-bit, RGBA 32-bit, paletas indexadas).
