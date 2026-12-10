# X / Twitter Header (1500×500) (`x-header-image`)

Diseña encabezados de perfil para X / Twitter en 1500×500 (3:1) visualizando la zona cubierta por el avatar circular inferior izquierdo.

## Qué hace esta feature
- Lienzo `1500×500` (3:1) con guía de banda central segura (`y=70..430`) y guía circular inferior izquierda del avatar.
- Permite ajustar zoom, paneo y exportar en PNG, JPG o WebP.

## Archivos de la slice
- `x-header-image.definition.ts`: definición y manifiesto lazy.
- `x-header-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `x-header-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `x-header-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
