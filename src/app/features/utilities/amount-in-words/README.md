# Amount in Words (Cheque Writer) (`amount-in-words`)

## Propósito
Amount in Words (Cheque Writer) Money amounts written out for cheques and invoices

## Ficha técnica
- **ID:** `amount-in-words`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/amount-in-words`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `amount-in-words.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `amount-in-words.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
