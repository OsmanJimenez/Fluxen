# SVG Optimizer (`svg-optimizer`)

Optimizador y minificador local de archivos SVG con pasadas configurables para eliminar metadatos de editores, comentarios, prólogo XML y decimales excesivos.

## Funcionalidad real

- **6 pasadas configurables:** eliminación de comentarios `<!-- -->`, prólogo `<?xml?>`/`<!DOCTYPE>`, etiquetas `<metadata>`/`<desc>`, namespaces/atributos de editor (`inkscape:*`, `sodipodi:*`, `data-name`), redondeo de decimales y minificación de espacios.
- **Métricas exactas en bytes:** calcula tamaño original, tamaño optimizado, bytes ahorrados y porcentaje de reducción usando `TextEncoder`.
- **Vista previa segura y exportación:** renderiza el SVG optimizado en `<img>` aislado y permite copiar o descargar el `.svg`.

## Estructura del Vertical Slice

- `svg-optimizer.definition.ts` — Registro y carga diferida.
- `svg-optimizer.logic.ts` — `SAMPLE_DIRTY_SVG` y `optimizeSvg`.
- `svg-optimizer.component.ts` / `.html` / `.scss` — Interfaz comparativa entrada/salida.
- `svg-optimizer.spec.ts` — Pruebas de limpieza de metadatos, redondeo y reducción real de bytes.

## Limitaciones reales

- Realiza optimización léxica/estructural ligera sin simplificación geométrica de curvas Bézier (`path` merging como SVGO completo).
