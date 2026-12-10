# Text ⇄ Unicode Code Points (`code-point-converter`)

## Propósito
Text Text ⇄ Unicode Code Points U+0041 notation for every character

## Ficha técnica
- **ID:** `code-point-converter`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/code-point-converter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `code-point-converter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `code-point-converter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
