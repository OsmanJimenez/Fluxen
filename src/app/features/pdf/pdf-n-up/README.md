# N-up PDF (Pages per Sheet) (`pdf-n-up`)

## Propósito
Put 2, 4, 6, 9 or 16 pages on each sheet to save paper

## Ficha técnica
- **ID:** `pdf-n-up`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-n-up`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-n-up.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-n-up.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
