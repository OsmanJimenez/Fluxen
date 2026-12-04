# Investigación técnica, evaluación de motores y pruebas de concepto

## 1. Referencias funcionales estudiadas

| Referencia | Aprendizaje aplicado en Fluxen | Limitación evitada |
|---|---|---|
| **VERT / OpenFile / OmniTools** | Núcleo agnóstico del formato con registros desacoplados (`FormatRegistry`, `ToolRegistry`, `EngineRegistry`) | No acoplar la interfaz a un único dominio |
| **BentoPDF / iLovePDF** | Flujos directos con configuración clara y descargas inmediatas | Sin servidores ni límites comerciales artificiales |
| **Squoosh** | Comparación transparente de peso original vs resultado | No simular porcentajes de compresión |
| **CloudConvert / Convertio** | Flujo orientado a archivos: arrastrar cualquier archivo y ofrecer solo conversiones verificadas | No inferir conversiones indirectas silenciosas con pérdida |
| **Ritvena (ecosistema local)** | Uso probado de `mediabunny` + WebCodecs + `@osmanjimenez/atralume` + Angular 22 PWA en GitHub Pages | Mantener compatibilidad total sin COOP/COEP |

## 2. Matriz de evaluación de motores (Fase 1)

| Motor | Licencia | Tamaño est. | WASM | Worker | COOP/COEP | Offline | Decisión |
|---|---|---|---|---|---|---|---|
| **Browser Canvas API** | Web Standard | 0 KB | No | Opcional | No | Sí | **Adoptado** (imágenes Fase 1) |
| **`@cantoo/pdf-lib`** | MIT | ~380 KB | No | No | No | Sí | **Adoptado** (fork activo de `pdf-lib`) |
| **`pdfjs-dist`** | Apache-2.0 | ~640 KB | No | Sí (local) | No | Sí | **Adoptado** (`assets/pdfjs/pdf.worker.min.mjs` autoalojado) |
| **Fluxen OOXML Structural PDF** | MIT + BSD-3 | ~420 KB | No | No | No | Sí | **Adoptado** con declaración explícita de fidelidad estructural |
| **`mediabunny` + WebCodecs** | MPL-2.0 | ~160 KB | No | No | No | Sí | **Adoptado** (hardware-accelerated, 0 COOP/COEP) |
| **`@zip.js/zip.js`** | BSD-3-Clause | ~95 KB | No | Sí | No | Sí | **Adoptado** (streaming + validaciones Zip-Slip) |
| **`papaparse`** | MIT | ~20 KB | No | Opcional | No | Sí | **Adoptado** (CSV RFC 4180) |
| **Web Crypto API** | Web Standard | 0 KB | No | No | No | Sí | **Adoptado** (SHA-1/256/384/512) |
| **LibreOffice WASM / ZetaOffice** | MPL-2.0 / Comercial | >100 MB | Sí | Sí | **Sí** | Parcial | **Bloqueado para GitHub Pages Fase 1** |
| **FFmpeg WASM (`core-mt`)** | LGPL/GPL | ~32 MB | Sí | Sí | **Sí** | Parcial | **Evaluar variante single-thread en Fase 2** |

## 3. Análisis GitHub Pages y Cross-Origin Isolation (COOP/COEP)

GitHub Pages no permite definir cabeceras HTTP personalizadas (`Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Embedder-Policy: require-corp`).

Aunque existen workarounds como `coi-serviceworker`, estos interceptan el mismo ámbito de Service Worker que `ngsw-worker.js` de Angular PWA, introduciendo recargas dobles y riesgos de desincronización de caché offline.

**Decisión arquitectónica (ADR-001):** En Fase 1, todos los motores integrados operan con `requiresCrossOriginIsolation: false`, garantizando compatibilidad nativa con GitHub Pages, dominio personalizado (`fluxen.osmanjimenez.dev`), subruta (`/Fluxen/`) y Angular Service Worker sin hacks de cabeceras.

## 4. Resultados de pruebas de concepto (PoC)

Verificados automáticamente en `src/app/engines/engines-integration.spec.ts`:
- **PDF (`@cantoo/pdf-lib`):** Unión de 2 PDFs (2 + 1 páginas → 3 páginas válidas), división por rango (`1, 3` → 2 páginas), rotación 90° verificada en metadatos de página.
- **ZIP (`@zip.js/zip.js`):** Creación y extracción round-trip + bloqueo efectivo de ruta maliciosa `../escape.txt` (Zip-Slip).
- **Datos (`papaparse` + OOXML):** Conversión bidireccional CSV ↔ JSON y extracción real de libro sintético `.xlsx` con `sharedStrings.xml`.
- **Office estructural (DOCX/PPTX/XLSX → PDF):** Generación de PDFs válidos legibles por `@cantoo/pdf-lib` con advertencia explícita de fidelidad estructural.
- **Privacidad:** Spy sobre `globalThis.fetch` confirma **0 solicitudes de red** durante el procesamiento de todos los motores.

