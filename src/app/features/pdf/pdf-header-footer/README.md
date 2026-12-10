# PDF Header & Footer (`pdf-header-footer`)

## Propósito
PDF PDF Header & Footer Add file name, dates and page numbers to the top and bottom

## Ficha técnica
- **ID:** `pdf-header-footer`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-header-footer`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-header-footer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-header-footer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
