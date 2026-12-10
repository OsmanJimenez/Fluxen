# Proforma Invoice (`proforma-invoice`)

## Propósito
Proforma Invoice A preliminary invoice for quotes and customs

## Ficha técnica
- **ID:** `proforma-invoice`
- **Dominio:** `business`
- **Ruta:** `/#/tool/proforma-invoice`
- **Arquetipo:** `business-doc`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `proforma-invoice.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `proforma-invoice.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
