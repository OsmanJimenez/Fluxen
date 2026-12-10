# Unicode Character Inspector (`unicode-inspector`)

## Propósito
Text Unicode Character Inspector Code point, UTF-8/16 bytes and type of every character

## Ficha técnica
- **ID:** `unicode-inspector`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/unicode-inspector`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `unicode-inspector.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `unicode-inspector.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
