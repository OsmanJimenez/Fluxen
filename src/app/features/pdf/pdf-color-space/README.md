# PDF Color Space Inspector (`pdf-color-space`)

Inspecciona espacios de color declarados en un PDF (`DeviceRGB`, `DeviceCMYK`, `DeviceGray`, `ICCBased`, `Separation`, `Indexed`) y cuenta anotaciones (`/Type /Annot`).

## Qué hace esta feature
- Analiza el binario del PDF localmente para ayudar en verificaciones de preimpresión (CMYK vs RGB).

## Archivos de la slice
- `pdf-color-space.definition.ts`, `pdf-color-space.logic.ts`, `pdf-color-space.component.{ts,html,scss}`, `pdf-color-space.spec.ts`.

## Limitaciones reales
- Escanea diccionarios visibles en el archivo PDF; perfiles ICC internos dentro de flujos comprimidos no se decodifican en detalle.
