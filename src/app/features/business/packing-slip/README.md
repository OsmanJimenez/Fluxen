# Packing Slip (`packing-slip`)

## Propósito
Packing Slip Shipment contents without prices

## Ficha técnica
- **ID:** `packing-slip`
- **Dominio:** `business`
- **Ruta:** `/#/tool/packing-slip`
- **Arquetipo:** `business-doc`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `packing-slip.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `packing-slip.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
