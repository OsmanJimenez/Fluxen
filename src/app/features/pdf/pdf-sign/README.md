# Sign PDF (`pdf-sign`)

## Propósito
PDF Sign PDF Draw or type a signature and place it

## Ficha técnica
- **ID:** `pdf-sign`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-sign`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-sign.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-sign.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
