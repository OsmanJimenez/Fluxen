# Secret Key Generator (`secret-generator`)

## Propósito
Secret Key Generator 256-bit keys as hex, Base64 or Base64URL

## Ficha técnica
- **ID:** `secret-generator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/secret-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `secret-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `secret-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
