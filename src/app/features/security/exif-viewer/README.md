# EXIF Viewer (`exif-viewer`)

Inspector binario de metadatos EXIF y bloques de texto PNG orientado a privacidad, ejecutado 100 % en el navegador.

## Qué hace esta feature
- Detecta la firma binaria real de la imagen (`JPEG`, `PNG`, `WebP`, `GIF`).
- Analiza el segmento JPEG `APP1` (`Exif\0\0`) en formato TIFF little/big-endian para extraer etiquetas `IFD0` (fabricante, modelo de cámara, software, fecha, autor, copyright) y detectar punteros `GPSInfoIFD` (`0x8825`).
- En imágenes PNG, inspecciona chunks `tEXt` embebidos.
- Clasifica el nivel de privacidad (`Limpio`, `Metadatos detectados`, `Alerta GPS`) y permite copiar o descargar el reporte completo en JSON.

## Archivos de la slice
- `exif-viewer.definition.ts`: definición y manifiesto lazy.
- `exif-viewer.logic.ts`: evaluación de nivel de privacidad y serialización JSON sobre `parseBinaryExifReport`.
- `exif-viewer.component.{ts,html,scss}`: tabla de metadatos con badges de sensibilidad y acciones de exportación.
- `exif-viewer.spec.ts`: pruebas binarias con un JPEG EXIF sintetizado con etiqueta `Make` y puntero `GPSInfoIFD`.

## Limitaciones reales
- Lee etiquetas `IFD0` y puntero GPS en JPEG y chunks `tEXt` en PNG; no decodifica bloques propietarios MakerNote específicos de cada fabricante.
