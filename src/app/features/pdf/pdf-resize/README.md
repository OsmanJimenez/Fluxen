# Resize PDF Pages (`pdf-resize`)

## Propósito
PDF Resize PDF Pages Scale pages to A4, Letter, A3, A5 or Legal

## Ficha técnica
- **ID:** `pdf-resize`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-resize`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Escala de página** (`scale`, tipo `range`, valor por defecto: `0.85`)

## Estructura de la feature
- `pdf-resize.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-resize.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
