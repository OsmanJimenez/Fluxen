# SVG Inspector (`svg-inspector`)

Analizador estructural y de seguridad para documentos `.svg` que reporta `viewBox`, conteo de nodos, paleta de colores y riesgos potenciales de XSS o fugas de privacidad.

## Funcionalidad real

- **Análisis estructural:** extrae `viewBox`, `width`, `height`, presencia de `xmlns`, tamaño en bytes, conteo por etiqueta (`<path>`, `<circle>`, `<rect>`, etc.) y colores únicos de `fill`/`stroke`/`stop-color`.
- **Auditoría de seguridad XSS/privacidad:** detecta `<script>`, atributos `on*=`, URLs `javascript:`, `<foreignObject>`, referencias externas `http(s)://` y ausencia de `viewBox`.
- **Reporte exportable:** copia el informe completo en formato JSON estructurado.

## Estructura del Vertical Slice

- `svg-inspector.definition.ts` — Registro y carga diferida.
- `svg-inspector.logic.ts` — `SAMPLE_INSPECT_SVG` e `inspectSvg`.
- `svg-inspector.component.ts` / `.html` / `.scss` — Inspector visual con insignias de severidad.
- `svg-inspector.spec.ts` — Pruebas de conteo estructural, detección de XSS (`danger`) y advertencias (`warning`).

## Limitaciones reales

- El análisis de seguridad es estático sobre el texto XML y no sustituye un sanitizador DOM completo (como DOMPurify) si decides inyectar SVG inline en otra aplicación.
