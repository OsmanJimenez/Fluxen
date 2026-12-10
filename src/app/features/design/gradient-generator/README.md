# Gradient Generator (`gradient-generator`)

Editor visual de gradientes CSS `linear-gradient`, `radial-gradient` y `conic-gradient` con soporte multiparada, inversión de stops y presets listos para copiar.

## Funcionalidad real

- **Tres modos CSS:** Linear, Radial y Cónico con control de ángulo (`0°–360°`).
- **Gestión de paradas:** añade hasta 8 paradas de color, edita color HEX/picker y porcentaje (`0–100%`), ordena automáticamente al generar el CSS e invierte posiciones en un clic.
- **Vista previa en vivo:** lienzo grande actualizado en tiempo real con regla `background: ...;` copiable.

## Estructura del Vertical Slice

- `gradient-generator.definition.ts` — Registro y carga diferida.
- `gradient-generator.logic.ts` — `GRADIENT_PRESETS`, `clampStopPosition`, `buildGradientValue` y `buildGradientCss`.
- `gradient-generator.component.ts` / `.html` / `.scss` — Estudio visual multiparada.
- `gradient-generator.spec.ts` — Pruebas de generación lineal, radial, cónica, ordenamiento de paradas y normalización de ángulos.

## Limitaciones reales

- Genera gradientes en espacio sRGB estándar (sin interpolación `in oklch` avanzada todavía).
