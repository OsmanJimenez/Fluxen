# Image to Base64 (`image-to-base64`)

Codificador local de imágenes a Data URI, Base64 puro, etiqueta HTML `<img>` y regla CSS `background-image: url(...)`.

## Funcionalidad real

- **4 formatos listos para copiar:** Data URI completo, Base64 sin prefijo, etiqueta `<img src="...">` y `background-image: url("...")`.
- **Métricas reales:** muestra peso binario original y longitud total en caracteres Base64.
- **100 % local:** usa `FileReader.readAsDataURL()` directamente en memoria del navegador.

## Estructura del Vertical Slice

- `image-to-base64.definition.ts` — Registro y carga diferida.
- `image-to-base64.logic.ts` — `buildBase64Output` y `encodeFileToBase64`.
- `image-to-base64.component.ts` / `.html` / `.scss` — Vista previa + selector de formato de salida.
- `image-to-base64.spec.ts` — Pruebas de extracción de Base64 puro, HTML y CSS.

## Limitaciones reales

- Base64 incrementa el tamaño en aproximadamente un 33 % respecto al binario; recomendable solo para iconos o activos pequeños.
