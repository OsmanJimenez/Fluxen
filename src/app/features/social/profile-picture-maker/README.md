# Profile Picture Maker (`profile-picture-maker`)

Recorta y encuadra cualquier foto en un avatar circular (PNG transparente) o cuadrado con aro de borde personalizable.

## Qué hace esta feature
- Modo circular (`circularMask: true`) con recorte limpio en `800×800` y aro decorativo configurable (grosor 0–48 px y color).
- Modo cuadrado `800×800` con guía circular de cómo lo recortan X, LinkedIn, GitHub e Instagram.

## Archivos de la slice
- `profile-picture-maker.definition.ts`: definición y manifiesto lazy.
- `profile-picture-maker.logic.ts`: presets con dimensiones exactas, guías de áreas seguras y cálculo de encuadre.
- `profile-picture-maker.component.{ts,html,scss}`: estudio interactivo de lienzo Canvas conectado a `fx-social-canvas-studio`.
- `profile-picture-maker.spec.ts`: valida las dimensiones exactas de plataforma y las matemáticas de ajuste `cover`.

## Limitaciones reales
- La exportación se realiza localmente mediante `HTMLCanvasElement` en el navegador; las fuentes tipográficas dependen de las fuentes del sistema operativo.
