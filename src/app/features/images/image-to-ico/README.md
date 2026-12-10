# Image to ICO (`image-to-ico`)

Conversor local de imágenes PNG, JPG o SVG a archivos binarios `.ico` multitamaño (`16×16` hasta `256×256`) compatibles con Windows y navegadores.

## Funcionalidad real

- **Codificador binario ICO real:** construye la cabecera `ICONDIR` + entradas `ICONDIRENTRY` + payloads PNG embebidos (con `256px` codificado como `0` según especificación oficial).
- **Resoluciones seleccionables:** activa o desactiva individualmente `16`, `32`, `48`, `64`, `128` y `256 px`.

## Estructura del Vertical Slice

- `image-to-ico.definition.ts` — Registro y carga diferida.
- `image-to-ico.logic.ts` — `STANDARD_ICO_SIZES`, `packIcoFrames` y `convertImageToIco`.
- `image-to-ico.component.ts` / `.html` / `.scss` — Selector visual de resoluciones ICO.
- `image-to-ico.spec.ts` — Verificación binaria de cabeceras `ICONDIR` y tamaños.

## Limitaciones reales

- Empaqueta cuadros en formato PNG embebido dentro del contenedor `.ico` (compatible con Windows Vista+, macOS y todos los navegadores modernos).
