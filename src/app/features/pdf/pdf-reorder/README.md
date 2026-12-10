# Reorder Pages (`pdf-reorder`)

## Propósito
PDF Reorder Pages Drag pages into a new order

## Ficha técnica
- **ID:** `pdf-reorder`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-reorder`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-reorder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-reorder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
