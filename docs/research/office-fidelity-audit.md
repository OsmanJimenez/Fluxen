# Auditoría de Fidelidad Office y Evaluación de Motores WASM (Fase 2)

## 1. Auditoría del motor actual (`OoxmlPdfEngine`)

El motor actual descomprime contenedores OpenXML (`.docx`, `.pptx`, `.xlsx`) mediante `@zip.js/zip.js`, analiza sus nodos XML con `DOMParser` y genera un PDF paginado mediante `@cantoo/pdf-lib`.

| Aspecto | Word (DOCX) | PowerPoint (PPTX) | Excel (XLSX) |
|---|---|---|---|
| **Conserva** | Párrafos, texto plano, orden de lectura, múltiples páginas | Orden de diapositivas, títulos y textos en formato 16:9 | Múltiples hojas, nombres de hoja, valores de celdas y `sharedStrings` |
| **Pierde** | Encabezados/pies complejos, imágenes incrustadas, estilos visuales, fuentes propietarias, tablas complejas | Fondos, imágenes, formas vectoriales, posicionamiento libre, gráficos y animaciones | Anchos exactos de columna, celdas combinadas, estilos condicionales, áreas de impresión y gráficos |
| **Clasificación honesta** | **Reconstrucción estructural** | **Reconstrucción estructural** | **Reconstrucción estructural** |

## 2. Evaluación de motores WASM candidatos

Se investigaron los 4 repositorios de referencia basados en LibreOffice WASM:

- `eze-paz/libreoffice-wasm`
- `Skitionek/serverless-office-converter`
- `matbeedotcom/libreoffice-document-converter`
- `unestgroup/office-wasm-viewer`

### Hallazgos técnicos verificados

1. **Aislamiento de origen cruzado obligatorio (`COOP`/`COEP`):** Todos los ports de LibreOffice WASM compilados con Emscripten requieren `SharedArrayBuffer`, lo que exige las cabeceras HTTP `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Embedder-Policy: require-corp`.
2. **Incompatibilidad con GitHub Pages + Angular PWA:** GitHub Pages no permite cabeceras HTTP personalizadas. Inyectarlas con `coi-serviceworker` compite por el mismo alcance de Service Worker que `ngsw-worker.js` de Angular PWA.
3. **Tamaño de descarga masivo:** El payload inicial en navegador es de **~150–240 MB** para el núcleo LibreOffice WASM + VFS (y hasta ~250 MB adicionales para fuentes CJK), incompatible con una experiencia ágil en dispositivos móviles y límites suaves de hosting estático.
4. **Licencia:** MPL-2.0 (compatible a nivel de archivo con MIT si no se modifica el binario/fuente).

## 3. Decisión arquitectónica Fase 2

- **No afirmar conversión visual fiel de Office en GitHub Pages** mientras no exista un motor sin `COOP`/`COEP` y con tamaño razonable.
- Conservar `OoxmlPdfEngine` etiquetado explícitamente como **Reconstrucción estructural** con advertencia visible en la interfaz.
- **Mejora real entregada en Fase 2:** Al generar el PDF estructural desde Word, PowerPoint o Excel, Fluxen ahora **previsualiza inmediatamente las páginas del PDF generado** reutilizando el mismo `Blob` en memoria (sin re-ejecutar el motor) y permite **Continuar con...** directamente hacia `Unir y organizar PDF`, `Dividir PDF`, `Rotar PDF` o `PDF a imágenes` sin descargar ni volver a subir.
