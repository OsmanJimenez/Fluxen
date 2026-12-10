# Instagram Post (1080×1080) (`instagram-post-image`)

Compón publicaciones cuadradas (1080×1080) o verticales 4:5 (1080×1350) listas para el feed de Instagram con margen seguro visual.

## Qué hace esta feature
- Preset principal `1080×1080` (1:1) y preset secundario `1080×1350` (4:5) con guía de recorte central para la cuadrícula del perfil.
- Ajuste de imagen `cover`, `contain` o `blur-fill`, zoom, paneo y titular superpuesto opcional.

## Archivos de la slice
- `instagram-post-image.definition.ts`: definición y manifiesto lazy.
- `instagram-post-image.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `instagram-post-image.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `instagram-post-image.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
