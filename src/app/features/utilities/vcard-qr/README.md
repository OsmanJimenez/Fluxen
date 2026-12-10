# Contact QR Code (vCard) (`vcard-qr`)

## Propósito
Contact QR Code (vCard) A scannable business card

## Ficha técnica
- **ID:** `vcard-qr`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/vcard-qr`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `vcard-qr.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `vcard-qr.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
