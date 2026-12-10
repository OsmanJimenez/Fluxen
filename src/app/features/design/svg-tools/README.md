# SVG Viewer (`svg-tools`)

Visor seguro y editor rápido de archivos y fragmentos `.svg` con zoom interactivo, conmutador de fondos y copia de Data URL.

## Funcionalidad real

- **Renderizado aislado y seguro:** muestra el SVG dentro de un `<img>` con `data:image/svg+xml;charset=utf-8,...`, impidiendo la ejecución de scripts embebidos en el DOM principal.
- **Inspección rápida:** inyecta `xmlns` automáticamente si falta y muestra tamaño en bytes, `viewBox` y dimensiones.
- **Controles de visor:** zoom del `25%` al `300%`, fondo transparente (ajedrez), claro u oscuro, carga de `.svg` local y descarga.

## Estructura del Vertical Slice

- `svg-tools.definition.ts` — Registro y carga diferida.
- `svg-tools.logic.ts` — `SAMPLE_SVG`, `validateSvgMarkup` y `extractSvgMeta`.
- `svg-tools.component.ts` / `.html` / `.scss` — Visor interactivo + editor de código.
- `svg-tools.spec.ts` — Pruebas de extracción de metadatos, inyección de `xmlns` y rechazo de markup no SVG.

## Limitaciones reales

- El renderizado dentro de `<img>` desactiva deliberadamente animaciones por script y referencias externas por seguridad del navegador.
