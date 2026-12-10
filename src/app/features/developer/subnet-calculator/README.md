# Subnet / CIDR Calculator (`subnet-calculator`)

## Propósito
Subnet / CIDR Calculator Network, broadcast, host range and mask for any IPv4 CIDR

## Ficha técnica
- **ID:** `subnet-calculator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/subnet-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `subnet-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `subnet-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
