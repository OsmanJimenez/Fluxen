# QR Code Generator (`qr-generator`)

## Propósito
QR Code Generator 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `qr-generator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/qr-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `qr-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `qr-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
