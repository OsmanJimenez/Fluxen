# Image Metadata (`image-metadata`)

Inspector binario local de metadatos EXIF en fotografías JPEG (cámara, modelo, software, fecha, orientación y detección de bloque GPS) y chunks `tEXt` en archivos PNG.

## Funcionalidad real

- **Detección de firma binaria real:** identifica JPEG, PNG, WebP, GIF y BMP por sus *magic bytes*.
- **Parser binario EXIF APP1 (IFD0):** lee etiquetas reales (`Make`, `Model`, `Software`, `DateTime`, `Orientation`, `Artist`, `Copyright`) y alerta si existe puntero de bloque GPS (`0x8825`).
- **Lector de chunks `tEXt` en PNG:** extrae pares clave/valor textuales incrustados en PNG.
- **Exportación JSON:** copia el informe estructurado en un clic.

## Estructura del Vertical Slice

- `image-metadata.definition.ts` — Registro y carga diferida.
- `image-metadata.logic.ts` — `detectImageSignature` e `inspectImageMetadataBytes`.
- `image-metadata.component.ts` / `.html` / `.scss` — Tabla de metadatos con alertas de privacidad.
- `image-metadata.spec.ts` — Pruebas binarias con fixture JPEG EXIF determinista.

## Limitaciones reales

- Extrae etiquetas principales del directorio IFD0 y detecta presencia de GPS; no decodifica MakerNotes propietarios de fabricantes ni bloques XMP XML extendidos.
