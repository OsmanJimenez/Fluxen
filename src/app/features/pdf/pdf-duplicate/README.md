# Duplicate Pages (`pdf-duplicate`)

## Propósito
PDF Duplicate Pages Copy pages within a document

## Ficha técnica
- **ID:** `pdf-duplicate`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-duplicate`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-duplicate.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-duplicate.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
