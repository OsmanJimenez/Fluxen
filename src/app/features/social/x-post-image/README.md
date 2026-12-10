# X / Twitter Post Image (1600×900) (`x-post-image`)

Genera imágenes panorámicas 16:9 (1600×900) optimizadas para mostrarse completas en el timeline de X / Twitter sin recortes inesperados.

## Qué hace esta feature
- Relación 16:9 exacta (`1600×900`) recomendada por X para evitar recortes en el timeline.
- Incluye ajuste `cover`/`contain`/`blur-fill`, titular opcional y descarga directa.

## Archivos de la slice
- `x-post-image.definition.ts`: definición y manifiesto lazy.
- `x-post-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `x-post-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `x-post-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
