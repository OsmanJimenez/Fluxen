# SVG to PNG (`svg-to-png`)

Rasterizador local de archivos o fragmentos SVG a PNG de alta resolución (`1×` a `4×`) con soporte para fondo transparente o sólido.

## Funcionalidad real

- **Detección automática de dimensiones:** lee `width`/`height` o `viewBox` del SVG e inyecta `xmlns` si falta.
- **Escalado nítido (`1×`–`4×`):** dibuja el vector sobre Canvas al tamaño escalado y exporta un PNG binario real.
- **Fondo configurable:** preserva el canal alfa transparente o rellena con un color sólido.

## Estructura del Vertical Slice

- `svg-to-png.definition.ts` — Registro y carga diferida.
- `svg-to-png.logic.ts` — `DEFAULT_RASTER_SVG`, `parseSvgIntrinsicSize`, `ensureSvgXmlns` y `rasterizeSvgToPng`.
- `svg-to-png.component.ts` / `.html` / `.scss` — Editor SVG + vista previa rasterizada.
- `svg-to-png.spec.ts` — Pruebas de lectura de dimensiones, `viewBox` e inyección de `xmlns`.

## Limitaciones reales

- El renderizado se realiza con el motor SVG nativo del navegador; fuentes externas no embebidas en el SVG usarán fuentes del sistema.
