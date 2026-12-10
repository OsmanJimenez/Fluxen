# Type Scale (`type-scale`)

Generador de escalas tipográficas modulares basadas en razones geométricas clásicas, con vista previa en vivo y exportación de variables CSS.

## Funcionalidad real

- **8 razones modulares:** Minor Second (`1.067`) hasta Golden Ratio (`1.618`).
- **Cálculo geométrico exacto:** `px = basePx * ratio^exponent` y `rem = px / rootPx`, con `line-height` adaptado automáticamente a encabezados vs. cuerpo.
- **Vista previa editable:** muestra cada nivel (`display`, `h1`–`h5`, `body`, `sm`, `xs`) renderizado al tamaño real en píxeles.
- **Exportación CSS:** genera el bloque `:root { --text-*: ...rem; }` copiable en un clic.

## Estructura del Vertical Slice

- `type-scale.definition.ts` — Registro y carga diferida.
- `type-scale.logic.ts` — `TYPE_SCALE_RATIOS`, `generateTypeScale` y `formatTypeScaleCss`.
- `type-scale.component.ts` / `.html` / `.scss` — Interfaz interactiva con `FeaturePageShellComponent`.
- `type-scale.spec.ts` — Pruebas semánticas de progresión geométrica, validación y formato CSS.

## Limitaciones reales

- Exporta únicamente variables CSS estáticas (sin generación automática de `clamp()` fluido; para eso existe `responsive-font-calculator`).
