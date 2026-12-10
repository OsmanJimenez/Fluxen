# Text ⇄ Octal (`octal-converter`)

## Propósito
Text Text ⇄ Octal Characters to octal byte values

## Ficha técnica
- **ID:** `octal-converter`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/octal-converter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `octal-converter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `octal-converter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
