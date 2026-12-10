# YouTube Banner (2560×1440) (`youtube-banner-image`)

Compón arte de canal de YouTube en 2560×1440 con guías concéntricas exactas para TV (2560×1440), Escritorio (2560×423) y Móvil/Seguro (1546×423).

## Qué hace esta feature
- Lienzo oficial `2560×1440` con doble guía: banda de escritorio (`2560×423`, `y=508`) y zona segura universal (`1546×423`, `x=507, y=508`).
- Las guías nunca se incrustan en el archivo exportado.

## Archivos de la slice
- `youtube-banner-image.definition.ts`: definición y manifiesto lazy.
- `youtube-banner-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `youtube-banner-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `youtube-banner-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
