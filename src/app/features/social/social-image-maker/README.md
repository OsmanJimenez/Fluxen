# Social Image Maker (`social-image-maker`)

Crea tarjetas promocionales y Open Graph (OG) con degradado, foto de fondo y tipografía de alto contraste en múltiples formatos.

## Qué hace esta feature
- Incluye plantillas `1200×630` (Open Graph), `1080×1080` y `1600×900` con titular y subtítulo editables con sombra de legibilidad.
- Permite combinar degradados de fondo con una imagen opcional.

## Archivos de la slice
- `social-image-maker.definition.ts`: definición y manifiesto lazy.
- `social-image-maker.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `social-image-maker.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `social-image-maker.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
