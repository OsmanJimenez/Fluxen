# Instagram Story (1080×1920) (`instagram-story-image`)

Diseña Stories y portadas de Reels en 1080×1920 (9:16) respetando la zona segura libre del encabezado de usuario y la barra inferior de respuesta.

## Qué hace esta feature
- Lienzo exacto `1080×1920` (9:16) con guía de zona segura (`y=250` a `y=1580`) para evitar solapamientos con el avatar superior y el campo de respuesta inferior.
- Las guías solo se muestran en previsualización y nunca se exportan al archivo final.

## Archivos de la slice
- `instagram-story-image.definition.ts`: definición y manifiesto lazy.
- `instagram-story-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `instagram-story-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `instagram-story-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
