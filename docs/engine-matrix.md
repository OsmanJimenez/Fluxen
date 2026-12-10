# Matriz de Motores, Dependencias y Pruebas de Concepto

## Matriz de Motores de Fluxen

| Motor (`EngineId`) | Runtime | Licencia | Responsabilidad | Carga |
|---|---|---|---|---|
| `dev-text` | TS nativo | MIT | 160+ herramientas de desarrollo, JSON, YAML, XML, SQL, Regex, Diff, Encoders, Markdown, Texto y Social texto | Lazy |
| `calculator` | TS nativo + BigInt | MIT | 95+ calculadoras científicas, financieras, unidades, fechas, red/IP, CSS/diseño y estadística | Lazy |
| `barcode` | TS nativo + Canvas/SVG | MIT | QR Code, Wi-Fi QR, vCard QR, Code128, EAN-13, UPC-A | Lazy |
| `business-doc` | `@cantoo/pdf-lib` | MIT | Facturas, recibos, cotizaciones, órdenes de compra, proformas, notas crédito, reportes de gastos | Lazy |
| `design-social` | TS nativo + Canvas + SVG | MIT | Color/WCAG/daltonismo, gradientes/mesh/CSS, SVG optimizer/PNG, mockups y redimensionado social | Lazy |
| `data-studio` | `papaparse` + TS nativo | MIT | CSV Studio, limpieza, duplicados, análisis estadístico, gráficos SVG, SQL, datos sintéticos | Lazy |
| `web-crypto` | Web Crypto API nativa | N/A | AES-GCM texto/archivo, hashes, HMAC, JWT, TOTP, RSA/ECDSA/Ed25519/SSH, generadores CSPRNG | Lazy |
| `native-canvas` | Canvas / OffscreenCanvas | N/A | 99 operaciones de imagen: filtros, efectos, recorte, marcos, EXIF, ICO/BMP/WebP/PNG/JPG/AVIF, ASCII, GIF | Lazy |
| `pdf-lib` | `@cantoo/pdf-lib` | MIT | Edición PDF: unir, dividir, rotar, reordenar, marca de agua, numeración, Bates, N-up, márgenes, texto/MD/HTML a PDF | Lazy |
| `pdfjs` | `pdfjs-dist` (Worker) | Apache-2.0 | Renderizado PDF, miniaturas, PDF a PNG/JPG/WebP, extracción de texto/HTML, análisis de páginas y fuentes | Lazy |
| `ooxml-pdf` | `@zip.js/zip.js` + `pdf-lib` | BSD/MIT | Reconstrucción estructural DOCX, PPTX, XLSX a PDF | Lazy |
| `ooxml-csv` | `@zip.js/zip.js` | BSD-3 | Extracción XLSX a CSV con selector de hojas | Lazy |
| `zip-js` | `@zip.js/zip.js` | BSD-3 | Compresión, exploración selectiva y extracción segura contra Zip Slip | Lazy |
| `file-inspector` | TS nativo + Web Crypto | MIT | Magic bytes, visor hexadecimal, comparador binario, duplicados, analizador de tamaño y renombrado | Lazy |
| `mediabunny` | `mediabunny` + WebCodecs | MIT | Conversión, compresión, recorte y extracción de video/audio acelerada por hardware | Lazy |
| `web-audio` | Web Audio API nativa | N/A | Forma de onda, espectrograma, recorte, volumen, fade, velocidad, pitch, normalización, silencios, sintetizadores | Lazy |
| `media-capture` | MediaDevices / MediaRecorder | N/A | Grabación de pantalla, cámara, voz, foto webcam y escáner QR (permisos bajo demanda) | Lazy |
| `http-client` | Fetch API nativa | N/A | Cliente HTTP explícitamente externo con generador cURL/Fetch/Axios y respeto estricto de CORS | Lazy |

## Evaluación de Dependencias
Se prioriza **cero dependencias redundantes**: las 18 familias de motores se resuelven combinando las dependencias ya auditadas de Fluxen (`@osmanjimenez/atralume`, `@cantoo/pdf-lib`, `pdfjs-dist`, `@zip.js/zip.js`, `papaparse`, `mediabunny`) con APIs nativas modernas del navegador (Web Crypto, Canvas, Web Audio, WebCodecs, MediaRecorder, Intl, Streams). Esto mantiene el bundle inicial bajo y la licencia 100% MIT/Apache-2.0/BSD-3-Clause compatible con GitHub Pages offline.

## Pruebas de Concepto (POC-01 a POC-16)
- **POC-01 (AVIF/BMP/GIF/ICO):** BMP e ICO codificados nativamente en binario desde ImageData; AVIF/WebP/PNG/JPG vía Canvas con detección real de soporte del navegador.
- **POC-02 (EXIF sin recodificar):** Lectura binaria de segmentos APP1/EXIF en JPEG y eliminación de segmentos APP1/COM directamente sobre el stream JPEG sin recodificar píxeles.
- **POC-03 (Cifrado/Desbloqueo PDF):** `@cantoo/pdf-lib` no implementa cifrado estándar AES-256 PDF nativo; las herramientas `pdf-protect`/`pdf-unlock` declaran honestamente esta limitación o utilizan cifrado AES-GCM a nivel de archivo (`.fxenc`) sin simular protección PDF falsa.
- **POC-04 (Censura PDF irreversible):** Rasterización de páginas censuradas mediante PDF.js + Canvas pintando regiones opacas irreversibles antes de reconstruir el PDF, eliminando texto subyacente recuperable.
- **POC-07 (LaTeX local):** Sin motor TeX WASM de 100+ MB precargado, `latex-editor` provee edición, previsualización estructurada matemática/documental y exportación `.tex`/PDF documental declarando explícitamente el alcance local ligero.
- **POC-09 (GitHub Pages sin COOP/COEP):** Todos los motores funcionan en hilo principal o Web Workers estándar **sin requerir `SharedArrayBuffer`**, garantizando compatibilidad total con GitHub Pages.
- **POC-13 (Aislamiento de Playgrounds):** Ejecución en `<iframe sandbox="allow-scripts" srcdoc="...">` sin `allow-same-origin`, aislando cookies, localStorage y DOM principal.
