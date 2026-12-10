# LinkedIn Post (1200×627) (`linkedin-post-image`)

Prepara imágenes para publicaciones del feed y portadas de artículos en LinkedIn con relación 1.91:1 (1200×627).

## Qué hace esta feature
- Preset principal `1200×627` (1.91:1) para enlaces/artículos y preset cuadrado `1200×1200` para publicaciones nativas.
- Exportación directa a PNG, JPG o WebP sin marcas de agua.

## Archivos de la slice
- `linkedin-post-image.definition.ts`: definición y manifiesto lazy.
- `linkedin-post-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `linkedin-post-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `linkedin-post-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
