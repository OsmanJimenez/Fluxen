# Text Redactor (`text-redactor`)

## Propósito
Text Text Redactor Black out emails, phone numbers, cards and names

## Ficha técnica
- **ID:** `text-redactor`
- **Dominio:** `text`
- **Ruta:** `/#/tool/text-redactor`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `text-redactor.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `text-redactor.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
