# IP Range to CIDR (`ip-range-to-cidr`)

## Propósito
IP Range to CIDR The smallest set of CIDR blocks covering a range

## Ficha técnica
- **ID:** `ip-range-to-cidr`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/ip-range-to-cidr`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `ip-range-to-cidr.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `ip-range-to-cidr.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
