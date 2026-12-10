# YouTube Thumbnail (1280×720) (`youtube-thumbnail-image`)

Diseña miniaturas de YouTube en 1280×720 (HD 16:9) con texto grande legible y guía de exclusión para la etiqueta de duración inferior derecha.

## Qué hace esta feature
- Dimensiones HD `1280×720` (16:9) con titular de alto impacto por defecto y guía en la esquina inferior derecha (`x=1070, y=615`) donde YouTube superpone la duración del video.
- Exporta a JPG, PNG o WebP optimizado.

## Archivos de la slice
- `youtube-thumbnail-image.definition.ts`: definición y manifiesto lazy.
- `youtube-thumbnail-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `youtube-thumbnail-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `youtube-thumbnail-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
