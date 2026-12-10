# PowerPoint (PPTX) a PDF (`pptx-to-pdf`)

## Propósito
Extrae el contenido textual de cada diapositiva de un archivo .pptx en un PDF apaisado 16:9.

## Ficha técnica
- **ID:** `pptx-to-pdf`
- **Dominio:** `office`
- **Ruta:** `/#/tool/pptx-to-pdf`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `structural`
- **Formatos de entrada:** `pptx`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pptx-to-pdf.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pptx-to-pdf.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Solo admite formato .pptx (OpenXML).
