# Fluxen — Universal Local File Processing Suite

> **Transform. Optimize. Create.**
> A free, privacy-first file processing suite. Convert, edit, compress, inspect and optimize your files directly in your browser.

## Principios no negociables

- **100 % frontend y local:** todos los archivos se procesan exclusivamente en el dispositivo del usuario.
- **Cero backend y cero envíos remotos:** prohibido subir documentos, imágenes, audio o video a servidores.
- **Costo de infraestructura USD 0/mes:** sitio estático PWA desplegable en GitHub Pages (`fluxen.osmanjimenez.dev`).
- **Sin cuentas, sin anuncios, sin telemetría.**
- **Carga diferida de motores:** los motores de procesamiento se cargan únicamente bajo demanda cuando el usuario ejecuta la herramienta correspondiente.

## Capacidades disponibles (Fase 1)

| Categoría | Herramientas implementadas | Motor |
|---|---|---|
| **Imágenes** | PNG a JPG, JPG a PNG, JPG/PNG a WebP, Comprimir, Redimensionar | Browser Canvas API (nativo) |
| **PDF** | Unir PDF, Dividir PDF, Rotar páginas, PDF a imágenes, Imágenes a PDF | `@cantoo/pdf-lib` + `pdfjs-dist` (worker local) |
| **Office** | Word (DOCX) a PDF, PowerPoint (PPTX) a PDF, Excel (XLSX) a PDF *(conversión estructural declarada)* | `@zip.js/zip.js` + `@cantoo/pdf-lib` |
| **Video** | Convertir video (MP4/WebM), Comprimir video | `mediabunny` + WebCodecs |
| **Audio** | Extraer audio de video, Convertir audio (WAV/M4A/OGG) | `mediabunny` + WebCodecs / Web Audio API |
| **Comprimidos** | Crear ZIP, Extraer ZIP *(con protección Zip-Slip y contra bombas de descompresión)* | `@zip.js/zip.js` |
| **Datos** | CSV a JSON, JSON a CSV, XLSX a CSV | `papaparse` + lector OOXML local |
| **Utilidades** | Inspección de archivos (magic bytes / discrepancias), Cálculo SHA-256/512/384/1 | Binary Inspector + Web Crypto API |

## Inicio rápido

```bash
npm install
npm start            # Servidor local en http://localhost:4340
npm run verify       # Typecheck + Vitest + Production PWA build
npm run build:pages  # Build estático con --base-href=/Fluxen/
```

## Documentación

- [Arquitectura y arquetipos](docs/architecture/overview.md)
- [Investigación técnica, PoCs y motores](docs/research/engine-evaluation.md)
- [Matriz real de compatibilidad y roadmap](docs/tools/compatibility-matrix.md)
- [Seguridad y modelo de amenazas](docs/security/privacy.md)
- [Licencias de terceros](THIRD_PARTY_NOTICES.md)

