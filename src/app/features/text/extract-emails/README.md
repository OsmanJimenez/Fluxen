# Extract Emails (`extract-emails`)

## Propósito
Text Extract Emails Find every email address

## Ficha técnica
- **ID:** `extract-emails`
- **Dominio:** `text`
- **Ruta:** `/#/tool/extract-emails`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `extract-emails.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `extract-emails.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
