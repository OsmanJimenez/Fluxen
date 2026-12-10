# Trim Whitespace (`trim-whitespace`)

## Propósito
Text Trim Whitespace Remove spaces at the start and end of every line

## Ficha técnica
- **ID:** `trim-whitespace`
- **Dominio:** `text`
- **Ruta:** `/#/tool/trim-whitespace`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `trim-whitespace.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `trim-whitespace.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
