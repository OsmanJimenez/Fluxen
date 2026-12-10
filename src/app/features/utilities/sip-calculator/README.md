# SIP Calculator (`sip-calculator`)

## Propósito
SIP Calculator Future value of a monthly investment plan

## Ficha técnica
- **ID:** `sip-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/sip-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `sip-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `sip-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
