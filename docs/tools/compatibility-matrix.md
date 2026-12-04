# Matriz Real de Compatibilidad y Roadmap — Fluxen

Esta matriz refleja exclusivamente herramientas implementadas y presentes en `ToolRegistryService`.

## 1. Herramientas disponibles (Fase 1)

| ID | Herramienta | Entrada | Salida | Motor | Fidelidad | Offline |
|---|---|---|---|---|---|---|
| `png-to-jpg` | PNG a JPG | PNG | JPG | `native-canvas` | Con pérdida | Sí |
| `jpg-to-png` | JPG a PNG | JPG | PNG | `native-canvas` | Sin pérdida | Sí |
| `image-to-webp` | JPG y PNG a WebP | JPG, PNG | WebP | `native-canvas` | Con pérdida | Sí |
| `image-compress` | Comprimir imágenes | JPG, PNG, WebP | WebP, JPG, PNG | `native-canvas` | Con pérdida | Sí |
| `image-resize` | Redimensionar imágenes | JPG, PNG, WebP | PNG, JPG, WebP | `native-canvas` | Con pérdida | Sí |
| `pdf-merge` | Unir PDF | PDF (2+) | PDF | `pdf-lib` | Sin pérdida | Sí |
| `pdf-split` | Dividir PDF | PDF | PDF | `pdf-lib` | Sin pérdida | Sí |
| `pdf-rotate` | Rotar páginas PDF | PDF | PDF | `pdf-lib` | Sin pérdida | Sí |
| `pdf-to-images` | PDF a imágenes | PDF | PNG, JPG, WebP | `pdfjs` | Con pérdida | Sí |
| `images-to-pdf` | Imágenes a PDF | PNG, JPG, WebP | PDF | `pdf-lib` | Sin pérdida | Sí |
| `word-to-pdf` | Word (DOCX) a PDF | DOCX | PDF | `ooxml-pdf` | Estructural | Sí |
| `pptx-to-pdf` | PowerPoint (PPTX) a PDF | PPTX | PDF | `ooxml-pdf` | Estructural | Sí |
| `excel-to-pdf` | Excel (XLSX) a PDF | XLSX | PDF | `ooxml-pdf` | Estructural | Sí |
| `video-convert` | Convertir video | MP4, WebM, MOV, MKV | MP4, WebM | `mediabunny` | Con pérdida | Sí (WebCodecs) |
| `video-compress` | Comprimir video | MP4, WebM, MOV, MKV | MP4 | `mediabunny` | Con pérdida | Sí (WebCodecs) |
| `video-extract-audio` | Extraer audio de video | MP4, WebM, MOV, MKV | WAV, M4A, OGG | `mediabunny` | Sin pérdida (WAV) | Sí |
| `audio-convert` | Convertir audio | WAV, MP3, OGG, M4A, FLAC | WAV, M4A, OGG | `mediabunny` | Con pérdida / WAV | Sí |
| `zip-create` | Crear ZIP | Cualquiera | ZIP | `zip-js` | Sin pérdida | Sí |
| `zip-extract` | Extraer ZIP | ZIP | Cualquiera | `zip-js` | Sin pérdida | Sí |
| `csv-to-json` | CSV a JSON | CSV | JSON | `papaparse` | Sin pérdida | Sí |
| `json-to-csv` | JSON a CSV | JSON | CSV | `papaparse` | Estructural | Sí |
| `xlsx-to-csv` | XLSX a CSV | XLSX | CSV | `ooxml-csv` | Estructural | Sí |
| `file-inspect` | Inspección de archivos | Cualquiera | JSON + Tabla | `file-inspector` | Sin pérdida | Sí |
| `hash-sha256` | Cálculo SHA-256 | Cualquiera | JSON + Tabla | `web-crypto` | Sin pérdida | Sí |

## 2. Roadmap posterior

- **Fase 2:** Formatos avanzados (AVIF/HEIC vía jSquash, 7Z/TAR/GZIP, compresión PDF avanzada, XML/YAML).
- **Fase 3:** Edición visual (recorte visual de imágenes/video, reordenado visual de páginas PDF, comparación antes/después).
- **Fase 4:** Datos especializados (DuckDB WASM / Parquet, EPUB, fuentes TTF/WOFF2, SVGO).
- **Fase 5:** Seguridad avanzada (cifrado/descifrado PDF, eliminación EXIF/GPS, censura irreversible).
- **Fase 6:** IA local bajo demanda (OCR Tesseract/Scribe, eliminación de fondo, transcripción Whisper).
- **Fase 7:** Pipelines encadenados multi-operación sin descargas intermedias.

