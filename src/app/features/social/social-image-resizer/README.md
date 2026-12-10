# Social Image Resizer (`social-image-resizer`)

Adapta una misma foto a los tamaños exactos de Instagram, LinkedIn, X/Twitter y YouTube con modos Cover, Contain o Blur Fill.

## Qué hace esta feature
- Reúne los 9 formatos estándar de redes sociales en un único selector con recorte inteligente (`cover`), encuadre completo (`contain`) o relleno desenfocado (`blur-fill`).
- Exporta el archivo con las dimensiones exactas del preset elegido.

## Archivos de la slice
- `social-image-resizer.definition.ts`: definición y manifiesto lazy.
- `social-image-resizer.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `social-image-resizer.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `social-image-resizer.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
