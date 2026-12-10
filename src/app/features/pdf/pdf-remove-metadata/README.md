# Remove PDF Metadata (`pdf-remove-metadata`)

## Propósito
PDF Remove PDF Metadata Strip author, software and XMP metadata

## Ficha técnica
- **ID:** `pdf-remove-metadata`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-remove-metadata`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-remove-metadata.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-remove-metadata.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
