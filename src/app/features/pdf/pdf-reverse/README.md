# Reverse Pages (`pdf-reverse`)

## Propósito
PDF Reverse Pages Flip the page order

## Ficha técnica
- **ID:** `pdf-reverse`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-reverse`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-reverse.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-reverse.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
