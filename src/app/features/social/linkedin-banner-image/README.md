# LinkedIn Banner (1584×396) (`linkedin-banner-image`)

Crea portadas de perfil de LinkedIn en 1584×396 (4:1) con referencia del área que cubre la foto de perfil en escritorio y móvil.

## Qué hace esta feature
- Dimensiones exactas `1584×396` (4:1) recomendadas por LinkedIn.
- Guía circular inferior izquierda (`cx=210, cy=360`) que señala el solapamiento del avatar de perfil y zona segura derecha para texto o logotipo.

## Archivos de la slice
- `linkedin-banner-image.definition.ts`: definición y manifiesto lazy.
- `linkedin-banner-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `linkedin-banner-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `linkedin-banner-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
