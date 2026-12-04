# Third-Party Notices & License Audit — Fluxen

## Licencia recomendada para Fluxen

**MIT License.** Todas las dependencias directas de tiempo de ejecución son compatibles con redistribución estática en GitHub Pages bajo licencia MIT:

- Dependencias permisivas (`MIT`, `Apache-2.0`, `BSD-3-Clause`): compatibles sin copyleft.
- `mediabunny` (`MPL-2.0`): licencia *weak copyleft* a nivel de archivo; permite su uso e integración en proyectos MIT siempre que cualquier modificación a los archivos propios de `mediabunny` permanezca bajo MPL-2.0 y se conserve el aviso de licencia. Fluxen consume `mediabunny` sin modificar su código fuente.

## Inventario de dependencias directas (Fase 1)

| Paquete | Versión | Licencia | Rol en Fluxen | Obligación de redistribución |
|---|---|---|---|---|
| `@angular/*` | `22.2.4` | MIT | Framework frontend SPA y PWA | Conservar aviso de copyright |
| `@osmanjimenez/atralume` | `^0.2.5` | MIT | Sistema de diseño oficial | Conservar aviso de copyright |
| `@taiga-ui/*` | `^5.31.0` | Apache-2.0 | Primitivas UI subyacentes de Atralume | Conservar aviso Apache-2.0 |
| `@cantoo/pdf-lib` | `^2.5.1` | MIT | Unir, dividir, rotar y crear PDFs | Conservar aviso MIT |
| `pdfjs-dist` | `^5.4.54` | Apache-2.0 | Renderizado local de páginas PDF a imágenes | Conservar aviso Apache-2.0 y worker autoalojado |
| `mediabunny` | `^1.66.5` | MPL-2.0 | Demux/mux/transcodificación multimedia con WebCodecs | Conservar aviso MPL-2.0; publicar cambios solo si se modifica la librería |
| `@zip.js/zip.js` | `^2.25.1` | BSD-3-Clause | Creación/extracción ZIP y lectura de contenedores OOXML | Conservar aviso BSD-3-Clause |
| `papaparse` | `^5.5.3` | MIT | Análisis y serialización CSV RFC 4180 | Conservar aviso MIT |
| `rxjs` | `7.8.2` | Apache-2.0 | Programación reactiva Angular | Conservar aviso Apache-2.0 |

## Dependencias descartadas por licencia, seguridad o compatibilidad

- **`xlsx` (SheetJS en npm público `0.18.5`):** Descartado en Fase 1 por vulnerabilidades conocidas sin parche en el registro npm público. Reemplazado por lector OOXML local basado en `@zip.js/zip.js` + `DOMParser` (0 CVEs).
- **LibreOffice WASM / ZetaOffice:** Evaluado y pospuesto por requerir `COOP`/`COEP` + `SharedArrayBuffer` (incompatibles nativamente con GitHub Pages y en conflicto con `ngsw-worker.js`) y un payload superior a 100 MB.
- **FFmpeg WASM multihilo (`@ffmpeg/core-mt`):** Pospuesto por dependencia de `SharedArrayBuffer`; en Fase 1 se prioriza `mediabunny` + WebCodecs sin `COOP`/`COEP`.

