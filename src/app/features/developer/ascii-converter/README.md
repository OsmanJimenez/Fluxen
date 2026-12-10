# Text ⇄ ASCII Codes (`ascii-converter`)

## Propósito
Text Text ⇄ ASCII Codes Characters to decimal byte values and back

## Ficha técnica
- **ID:** `ascii-converter`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/ascii-converter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `ascii-converter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `ascii-converter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
