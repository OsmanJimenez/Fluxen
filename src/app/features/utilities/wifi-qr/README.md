# Wi-Fi QR Code (`wifi-qr`)

## Propósito
Wi-Fi QR Code Let guests join your Wi-Fi by scanning

## Ficha técnica
- **ID:** `wifi-qr`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/wifi-qr`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `wifi-qr.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `wifi-qr.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
