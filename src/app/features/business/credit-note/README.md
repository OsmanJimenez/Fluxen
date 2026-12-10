# Credit Note (`credit-note`)

## Propósito
Credit Note Credit notes for refunds and invoice corrections

## Ficha técnica
- **ID:** `credit-note`
- **Dominio:** `business`
- **Ruta:** `/#/tool/credit-note`
- **Arquetipo:** `business-doc`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `credit-note.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `credit-note.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
